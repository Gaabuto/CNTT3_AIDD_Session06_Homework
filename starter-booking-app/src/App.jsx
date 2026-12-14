import {useEffect, useState} from 'react';
import BookingForm from './BookingForm.jsx';

const formatDate = (value) => {
  const [year, month, day] = value.split('-');
  return `${day}/${month}/${year}`;
};

export default function App() {
  const [page, setPage] = useState('Đặt phòng');
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [message, setMessage] = useState('');
  const [date, setDate] = useState('2026-12-14');

  const loadRooms = () => fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  const loadBookings = () => fetch('/api/bookings').then((response) => response.json()).then(setBookings);

  useEffect(() => {
    loadRooms();
    loadBookings();
  }, []);

  const cancel = async (id) => {
    if (!window.confirm('Bạn có chắc muốn hủy lịch này không?')) return;
    const response = await fetch(`/api/bookings/${id}`, {method: 'PATCH'});
    const result = await response.json();
    if (!response.ok) {
      setMessage(result.error);
      return;
    }
    setMessage('Đã hủy lịch');
    loadBookings();
  };

  return (
    <main>
      <nav>
        <button className="brand" onClick={() => setPage('Đặt phòng')}>Đặt phòng họp</button>
        <div>
          {['Đặt phòng', 'Phòng họp', 'Lịch của tôi'].map((item) => (
            <button key={item} className={page === item ? 'nav-link active' : 'nav-link'} onClick={() => setPage(item)}>{item}</button>
          ))}
        </div>
      </nav>
      {page === 'Đặt phòng' && (
        <section>
          <h1>Đặt phòng họp</h1>
          <BookingForm rooms={rooms} onBooked={() => {loadBookings(); setMessage('Đã đặt phòng');}} />
          {message && <p className="notice">{message}</p>}
        </section>
      )}
      {page === 'Phòng họp' && (
        <section>
          <h1>Phòng họp</h1>
          <label className="date-filter">Ngày: <input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
          <div className="card-grid">
            {rooms.map((room) => {
              const dayBookings = bookings.filter((booking) => booking.room_id === room.id && booking.date === date && booking.status !== 'cancelled');
              return (
                <article className="card" key={room.id}>
                  <h2>{room.name}</h2>
                  <p>Sức chứa: {room.capacity} người</p>
                  {dayBookings.length === 0 ? <p>Còn trống cả ngày</p> : dayBookings.map((booking) => (
                    <p key={booking.id}>{booking.start_time}–{booking.end_time} đã đặt</p>
                  ))}
                  <button onClick={() => {setPage('Đặt phòng');}}>Đặt phòng này</button>
                </article>
              );
            })}
          </div>
        </section>
      )}
      {page === 'Lịch của tôi' && (
        <section>
          <h1>Lịch của tôi</h1>
          {message && <p className="notice">{message}</p>}
          <div className="card-grid">
            {bookings.map((booking) => (
              <article className="card" key={booking.id}>
                <h2>{booking.title}</h2>
                <p>{booking.room_name}</p>
                <p>{formatDate(booking.date)} · {booking.start_time}–{booking.end_time}</p>
                <span className={booking.status === 'cancelled' ? 'status cancelled' : 'status'}>{booking.status === 'cancelled' ? 'Đã hủy' : 'Đã đặt'}</span>
                {booking.status !== 'cancelled' && <button className="outline" onClick={() => cancel(booking.id)}>Hủy lịch</button>}
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
