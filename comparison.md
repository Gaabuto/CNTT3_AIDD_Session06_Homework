# So sánh lượt A và lượt B

| # | Quyết định (chép từ AGENTS.md) | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Màu thương hiệu `#b3121b` dùng cho nút chính, mục đang chọn. | Tải trang, quan sát thanh điều hướng và nút đặt/hủy. | Đạt | Đạt | Cả hai lượt dùng đỏ cho nút chính; lượt B có mục điều hướng đang chọn đỏ. |
| 2 | Ngày hiển thị dạng `dd/mm/yyyy`; dữ liệu/API giữ ISO `yyyy-mm-dd`. | Mở Lịch của tôi và kiểm chuỗi ngày; gọi API kiểm trường `date`. | Đạt | Đạt | `14/12/2026` được hiển thị; API trả `2026-12-14`. |
| 3 | Danh sách phòng/lịch dùng thẻ, không dùng bảng; mobile chuyển một cột. | Thu nhỏ cửa sổ, xem màn Phòng họp và Lịch của tôi. | Đạt | Đạt | Hai màn dùng `.card-grid`; CSS chuyển thành một cột ở `max-width: 760px`. |
| 4 | Hủy lịch đổi trạng thái `cancelled`, không xóa dòng. | Gọi `PATCH /api/bookings/1`, sau đó gọi `GET /api/bookings`. | Đạt | Đạt | API giữ dòng id 1 và trả `status: "cancelled"`. |
| 5 | Trước hủy phải hỏi xác nhận. | Nhấn Hủy lịch ở Lịch của tôi. | Đạt | Đạt | Cả hai dùng `window.confirm` trước `PATCH`. |
| 6 | Thông báo và nhãn giao diện bằng tiếng Việt. | Tải trang và bấm đặt/hủy. | Đạt | Đạt | Nhãn, thông báo và trạng thái hiển thị tiếng Việt. |
| 7 | Không thêm/sửa/xóa phòng. | Tìm nút quản lý phòng và thử luồng đặt phòng. | Đạt | Đạt | Không có nút thêm/sửa/xóa phòng; danh sách lấy từ API rooms. |
| 8 | Chỉ người dùng thử Nam; không đăng nhập. | Kiểm API danh sách lịch và giao diện. | Đạt | Đạt | API lọc lịch của `Nam` và không có form đăng nhập. |
| 9 | Không chép tên, ảnh hoặc dữ liệu giả từ mockup. | So sánh dữ liệu hiển thị với mockup. | Đạt | Đạt | Dùng dữ liệu seed hiện có của app; không chép tên/ảnh mockup khác. |
| 10 | Giữ trang có sẵn và điều hướng hoạt động khi chuyển trang. | Nhấn ba mục điều hướng, tải lại trang. | Đạt | Đạt | Phím điều hướng hoạt động; trang Đặt phòng và form giữ được. |

## Ghi nhanh cả hai lượt

- Màn đã có từ trước có còn dùng được không: Đúng; form đặt phòng vẫn hoạt động trong cả hai lượt.
- Agent thêm gì không được yêu cầu: Không thêm tính năng quản trị phòng hay đăng nhập.

## Kết luận

- Số quyết định đạt: lượt A 10 / 10, lượt B 10 / 10.
- Quyết định agent không thể tự đoán: Quy tắc hủy không xóa dòng, bắt xác nhận, dùng `Nam`, và dùng ngày dd/mm/yyyy cần quy ước rõ.
- Dòng đã ghi trong AGENTS.md mà agent vẫn làm khác, và đã xử lý ra sao: Không phát hiện dòng nào bị làm khác sau khi sửa app-b; đã kiểm API và giao diện, bỏ dòng mockup không kiểm được.

## Bằng chứng ảnh

- `screens/round-a.png`: màn Lượt A.
- `screens/round-b.png`: màn Lượt B.
- `screens/round-a-vs-b.png`: ảnh ghép cạnh nhau.
