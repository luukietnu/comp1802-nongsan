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
├── index.html              # Trang chủ: Banner, 4 cam kết vàng, nông sản nổi bật, gợi ý hôm nay nên mua gì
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

1. **Gợi ý hôm nay nên mua món gì khi bấm tìm kiếm (Interactive Buying Suggestions):**
   - Khi nhấp vào thanh tìm kiếm ở Header hoặc trang Sản phẩm, dropdown hiển thị ngay:
     - **🛒 GỢI Ý HÔM NAY MUA MÓN GÌ?**: Các mặt hàng nông sản tươi ngon, bán chạy nhất trong ngày kèm hình ảnh sắc nét, giá bán và nút `+ Mua ngay` tiện lợi.
     - **💡 GỢI Ý MUA THEO NHU CẦU BỮA ĂN**: Các thẻ tag nhanh như *Rau nấu canh ngọt mát*, *Trái cây vắt nước bổ sung vitamin*, *Thực dưỡng & Ngũ cốc nguyên cám*, *Món xào giòn ngọt*, *Đặc sản quà tặng vùng cao*.
   - Tìm kiếm thời gian thực: Khi nhập từ khóa (tên món, nguồn gốc, loại nông sản), hệ thống tự động lọc các mặt hàng phù hợp.

2. **Combo gợi ý mua sắm thông minh (Produce Buying Combos):**
   - Danh sách các combo mua sắm được chọn lọc: *Combo Nấu Canh Thanh Nhiệt Bữa Trưa*, *Set Trái Cây Miệt Vườn Nạp Vitamin*, *Combo Thực Dưỡng Bổ Huyết*, *Combo Bữa Sáng Năng Lượng Đơn Giản*, *Set Quà Đặc Sản Vùng Cao Tây Bắc*, *Combo Rau Xào Giòn Ngọt Bữa Tối*.
   - Mỗi combo hiển thị hình ảnh minh họa, danh sách các nông sản thành phần kèm giá và nút **Mua trọn combo** để thêm tất cả nguyên liệu vào giỏ hàng chỉ với 1 cú click.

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
