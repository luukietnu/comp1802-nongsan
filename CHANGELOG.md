# Changelog

## 2026-11-28

### Updated

- Cho phép đăng nhập bằng tên/email và mật khẩu bất kỳ không rỗng, không cần đăng ký; tên đăng nhập giữ ID/giỏ ổn định và không lưu mật khẩu nhập để demo.

- Tách giỏ và checkout sang cart.html, cập nhật toàn bộ liên kết và quay lại giỏ sau đăng nhập/đăng ký; hỗ trợ chuyển hướng liên kết giỏ cũ.

- Gỡ các chú thích mô phỏng/lưu trên thiết bị khỏi giao diện theo yêu cầu; nhãn và thông báo dùng cách diễn đạt ngắn gọn, không tuyên bố đã gửi cửa hàng hay đã thanh toán.

### Fixed

- Thay 11 ảnh sai/chưa phù hợp bằng ảnh chụp thật đúng loại; không còn dùng danh mục cache vi-v4.
- Sáu combo lấy ảnh từ hai productIds; bỏ giảm 10% chưa có logic.
- Menu chỉ có một gạch chân; tăng chữ, cho giá/nút wrap và card một cột trên điện thoại hẹp.
- Tách giỏ khách/tài khoản; đăng xuất nạp đúng giỏ, badge giữ cấu trúc DOM.
- Chuẩn hóa ID/số lượng, giới hạn 50, đồng bộ tab và đọc trạng thái hiện hành khi thao tác.
- Checkout yêu cầu tài khoản, kiểm tra giao hàng, tính tiền từ danh mục và gắn chủ sở hữu.
- Giữ giỏ khi ghi đơn thất bại; phục hồi dọn giỏ sau khi lưu đơn, không đặt trùng.
- Dropdown mở chi tiết từ mọi trang; tìm kiếm chung hỗ trợ không dấu.
- Nội dung phí giao hàng khớp mốc từ 200.000 ₫; biểu mẫu và đánh giá ghi đúng phạm vi mô phỏng.

### Added

- Trang đề xuất nông sản, điền sẵn từ khóa và kiểm tra dữ liệu.
- Trang tài khoản, giỏ riêng và lịch sử đơn cá nhân có snapshot giá.
- js/state.js: migration ID/session/giỏ, nhật ký hợp nhất, khôi phục đơn.
- PBKDF2 có phiên bản, tương thích SHA-256 cũ và nâng cấp sau đăng nhập.
- Placeholder trung tính, nguồn ảnh/giấy phép, kiểm thử và báo cáo nghiệm thu.

### Removed

- Thêm/xóa sản phẩm công khai, upload ảnh base64 vào localStorage.
- Danh sách đơn hàng mọi khách trên trang quản lý.
- Quảng cáo tích điểm/voucher/ưu đãi chưa triển khai.

### Known limitations

- Bản mô phỏng cục bộ, không có backend/thanh toán thực tế.
- Ảnh khoai/đậu chưa chứng minh đúng giống; bắp gồm nếp trắng và tím, bí chưa có mặt cắt. Không khẳng định vùng trồng của ảnh.
- Hai ảnh kế thừa cần bổ sung quyền sử dụng từ tác giả repository.
- Chưa có đủ bộ tệp ảnh trước/sau cho mọi màn hình; xem báo cáo nghiệm thu.

- Khôi phục màn hình đặt hàng thành công với đầy đủ thông tin giao nhận và nút tiếp tục đi chợ.
- Thay ảnh khoai ruột vàng cam và bí hồ lô cắt đôi; sửa nút đóng chi tiết 44px, luôn hiện khi cuộn.
