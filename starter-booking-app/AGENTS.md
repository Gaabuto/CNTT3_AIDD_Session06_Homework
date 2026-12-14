# Quy ước dự án

- Màu thương hiệu là đỏ `#b3121b`; dùng cho nút chính, liên kết đang chọn và trạng thái điều hướng.
- Hiển thị ngày cho người dùng theo `dd/mm/yyyy` (ví dụ `14/12/2026`); giữ ngày ISO `yyyy-mm-dd` trong dữ liệu/API.
- Mọi danh sách phòng và lịch phải trình bày bằng thẻ, không dùng bảng; bố cục phải chuyển sang một cột trên điện thoại.
- Hủy lịch phải đổi trạng thái thành `cancelled`, không xóa dòng dữ liệu.
- Trước khi hủy lịch, hỏi xác nhận bằng hộp thoại; chỉ hủy sau khi người dùng xác nhận.
- Mọi thông báo và nhãn giao diện hiển thị cho người dùng phải bằng tiếng Việt.
- App không cung cấp thêm/sửa/xóa phòng; chỉ hiển thị và đặt lịch trên phòng do hành chính quản lý.
- Chỉ dùng người dùng thử `Nam`; không thêm đăng nhập và không chép tên, ảnh hoặc dữ liệu giả từ mockup.
- Bảo toàn trang `Đặt phòng`, các nút điều hướng và dữ liệu lịch khi chuyển trang.
- Trạng thái lịch mặc định là đã đặt; lịch đã hủy vẫn hiển thị và được đánh dấu “Đã hủy”.
