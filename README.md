# VƯỜN SỚM - Website Bán Nông Sản Sạch Địa Phương

## 1. Giới thiệu & Mục tiêu (Overview & Scope)

**VƯỜN SỚM** là website thương mại điện tử chuyên cung ứng **nông sản sạch của địa phương**, kết nối trực tiếp các hợp tác xã và hộ nông dân tại các vùng nông nghiệp trọng điểm (Đà Lạt, Đơn Dương, Bến Tre, Cái Bè - Tiền Giang, Điện Biên, Gia Lai, Sa Pa) với người tiêu dùng gia đình.

Website mang lại trải nghiệm mua sắm thực phẩm sạch tiện lợi và tươi ngon:
- Đa dạng các mặt hàng rau củ quả hữu cơ, trái cây miệt vườn, gạo sạch giống thuần và đặc sản địa phương.
- **Tính năng độc đáo: Gợi ý hôm nay nên mua món gì khi tìm kiếm (Smart Buying Recommendations)** giúp khách hàng nhanh chóng chọn đúng món nông sản tươi ngon cho từng nhu cầu bữa ăn gia đình.
- Mua combo trọn gói 1-chạm hoặc bấm mua ngay từng mặt hàng nông sản trực tiếp từ gợi ý tìm kiếm.
- Quy trình mua hàng trực tuyến mượt mà, giỏ hàng tự động, miễn phí vận chuyển cho đơn từ 200.000 ₫ và theo dõi đơn hàng tiện lợi.

---

## 2. Cấu trúc tệp tin (File Structure)

```
organic/
├── index.html              # Trang chủ: Banner, cam kết dịch vụ, nông sản nổi bật, combo gợi ý
├── products.html           # Gian hàng nông sản & Giỏ hàng: Lọc danh mục, tìm kiếm, combo gợi ý & giỏ đi chợ
├── about.html              # Câu chuyện nhà vườn: Triết lý canh tác 3 KHÔNG, sứ mệnh hỗ trợ nông dân địa phương
├── contact.html            # Liên hệ: Địa chỉ kho đóng gói, hotline, biểu mẫu hỗ trợ & hợp tác cung ứng
├── feedback.html           # Đánh giá & Góp ý: Nhận xét thực tế từ khách hàng về chất lượng nông sản
├── login.html              # Đăng nhập tài khoản khách hàng thân thiết
├── register.html           # Đăng ký tài khoản thành viên mới
├── change-password.html    # Đổi mật khẩu tài khoản
├── manage.html             # Quản trị nông sản & Theo dõi đơn hàng
├── js/
│   ├── data.js             # Dữ liệu 12 mặt hàng nông sản sạch & 6 combo gợi ý mua sắm
│   └── main.js             # Logic giỏ hàng, dropdown gợi ý mua món gì khi search, lọc danh mục, đặt hàng
├── css/
│   ├── style.css           # Bố cục cơ sở và chuẩn typography
│   ├── identity.css        # Giao diện thương hiệu Vườn Sớm, dropdown gợi ý mua hàng, responsive
│   └── responsive.css      # Điều hướng hiển thị đa thiết bị
└── images/                 # Hình ảnh nông sản địa phương, banner và icon
```

---

## 3. Các tính năng chính (Key Features)

1. **Gợi ý nông sản khi tìm kiếm (Search Suggestions):**
   - Khi nhấp vào thanh tìm kiếm ở Header hoặc trang Sản phẩm, menu gợi ý hiển thị:
     - **Gợi ý chọn mua hôm nay**: Các mặt hàng nông sản tiêu biểu trong ngày kèm hình ảnh, xuất xứ, giá bán và nút `+ Mua ngay`.
     - **Chọn nhanh theo nhu cầu**: Các thẻ gợi ý như *Rau nấu canh*, *Rau trộn salad*, *Cam vắt nước*, *Gạo lứt ăn kiêng*, *Khoai bắp ăn sáng*, *Mật ong rừng*, *Nấm khô nấu canh*, *Bưởi tráng miệng*.
   - Tìm kiếm thời gian thực: Tự động lọc danh sách theo tên nông sản, danh mục hoặc xuất xứ địa phương khi gõ từ khóa.

2. **Combo nông sản theo nhu cầu bữa ăn:**
   - Các gói combo phân chia hợp lý: *Combo rau củ nấu canh gia đình*, *Combo trái cây bổ sung vitamin*, *Combo gạo lứt & đậu đen xanh lòng*, *Combo nấm hương Sa Pa & mật ong rừng*, *Combo khoai mật & bắp nếp ăn sáng*, *Combo bí đỏ hồ lô & hạt sen sấy*.
   - Hiển thị hình ảnh, danh sách nông sản thành phần, đơn giá từng món và nút **Mua trọn bộ này** thêm toàn bộ nguyên liệu vào giỏ với 1 click.

3. **Danh mục 12 nông sản sạch địa phương:**
   - *Rau củ hữu cơ*: Rau cải thìa thủy canh Đà Lạt, Cà chua bi hữu cơ Đơn Dương, Khoai lang mật Langbiang, Bắp nếp sáp Hóc Môn, Bí đỏ hồ lô Đắk Lắk.
   - *Trái cây miệt vườn*: Cam sành Cái Bè Tiền Giang, Bưởi da xanh ruột hồng Bến Tre.
   - *Gạo & Ngũ cốc*: Gạo lứt đỏ Điện Biên giống thuần, Đậu đen xanh lòng Mai Châu.
   - *Đặc sản địa phương*: Mật ong hoa rừng nguyên chất Gia Lai, Nấm hương Sa Pa sấy khô, Hạt sen tươi Huế sấy mộc.

4. **Giỏ đi chợ & Đặt hàng tiện lợi:**
   - Xem chi tiết từng món nông sản, điều chỉnh số lượng (+/−), xóa món.
   - Tự động áp dụng miễn phí vận chuyển cho đơn từ 200.000 ₫.
   - Đặt hàng tận nhà với lựa chọn khung giờ (Giao nhanh 2h, Sáng, Chiều) và hình thức thanh toán (COD / Chuyển khoản QR).
   - Hiển thị thông báo xác nhận thành công và sinh mã đơn hàng riêng biệt.

5. **Khu vực quản lý nông sản & đơn hàng:**
   - Dành cho nhà vườn/quản trị cập nhật thêm mặt hàng nông sản mới và theo dõi danh sách đơn hàng đã nhận.

---

## 4. Hướng dẫn chạy thử nghiệm (How to Run)

Khởi chạy bằng bất kỳ máy chủ web tĩnh:
```bash
python3 -m http.server 8000
```
Truy cập `http://localhost:8000` trên trình duyệt.
