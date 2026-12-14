import {createServer} from 'node:http';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');
  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    return send(response, 200, db.prepare('SELECT * FROM rooms').all());
  }
  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    return send(response, 200, db.prepare(`
      SELECT b.*, r.name AS room_name
      FROM bookings b
      JOIN rooms r ON r.id = b.room_id
      WHERE b.owner = 'Nam'
      ORDER BY b.date, b.start_time
    `).all());
  }
  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    let raw = '';
    for await (const chunk of request) raw += chunk;
    const {roomId, owner, title, date, startTime, endTime} = JSON.parse(raw);
    if (!roomId || !owner || !title || !date || !startTime || !endTime || endTime <= startTime) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }
    const clash = db
      .prepare("SELECT id FROM bookings WHERE room_id = ? AND date = ? AND status = 'active' AND start_time < ? AND end_time > ?")
      .get(roomId, date, endTime, startTime);
    if (clash) return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});
    db.prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)').run(
      roomId, owner, title, date, startTime, endTime,
    );
    return send(response, 201, {ok: true});
  }
  if (request.method === 'PATCH' && /^\/api\/bookings\/\d+$/.test(url.pathname)) {
    const id = Number(url.pathname.split('/').pop());
    const booking = db.prepare("SELECT id FROM bookings WHERE id = ? AND owner = 'Nam'").get(id);
    if (!booking) return send(response, 404, {error: 'Không tìm thấy lịch'});
    db.prepare("UPDATE bookings SET status = 'cancelled' WHERE id = ?").run(id);
    return send(response, 200, {ok: true});
  }
  return send(response, 404, {error: 'Không tìm thấy'});
}).listen(5191, () => console.log('API: http://localhost:5191'));
