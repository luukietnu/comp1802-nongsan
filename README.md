# VƯỜN SỚM — Website nông sản địa phương

Website bài tập bằng HTML5, CSS3, Vanilla JavaScript, localStorage và Web Crypto API. Gồm 12 sản phẩm và 6 combo mẫu. Không có backend, giao hàng hay thanh toán thực tế; xuất xứ và chứng nhận là dữ liệu minh họa.

## Chạy website

```sh
python -m http.server 8000
```

Mở `http://localhost:8000`. Dùng HTTPS hoặc localhost để Web Crypto hoạt động; không mở bằng `file://`. Không cần Node.js để sử dụng website.

## Cấu trúc

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang chủ, sản phẩm nổi bật, combo |
| `products.html` | Tìm kiếm, lọc, sắp xếp và chi tiết sản phẩm |
| `cart.html` | Giỏ hàng riêng, số lượng, tổng tiền và đặt hàng |
| `suggest.html` | Đề xuất nông sản muốn mua |
| `account.html` | Thông tin tài khoản và lịch sử đơn cá nhân |
| `login.html`, `register.html`, `change-password.html` | Tài khoản |
| `about.html`, `contact.html`, `feedback.html` | Câu chuyện, liên hệ, góp ý |
| `manage.html` | Chuyển hướng tương thích sang đề xuất |
| `js/data.js` | Danh mục chính thức |
| `js/state.js` | Lưu trữ, migration, xác thực, giỏ và khôi phục |
| `js/main.js` | Render, tìm kiếm, sự kiện, biểu mẫu |
| `css/` | Bố cục, nhận diện và responsive |
| `images/products/`, `images/SOURCES.md` | Ảnh cục bộ và nguồn/giấy phép |
| `tests/` | Kiểm thử không cần package |
| `docs/VERIFICATION.md` | Kết quả kiểm thử và giới hạn bàn giao |

## Hướng dẫn

1. Tìm sản phẩm có dấu hoặc không dấu, lọc danh mục, sắp xếp giá. Dropdown trên header cho phép mua nhanh hoặc mở chi tiết, kể cả từ trang khác.
2. Thêm từng món hoặc trọn combo vào giỏ khách. Mỗi loại tối đa 50 đơn vị nguyên. Giá combo là tổng thành phần, không có giảm giá 10%.
3. Chọn Tài khoản → Đăng nhập. Có thể nhập tên hoặc email bất kỳ và mật khẩu không rỗng, không cần đăng ký trước hoặc kiểm tra mật khẩu đúng/sai. Cùng tên được trim/lowercase sẽ mở lại cùng tài khoản cục bộ; mật khẩu nhập khi đăng nhập không được lưu. Biểu mẫu đăng ký vẫn có thể dùng nếu muốn đặt họ tên riêng.
4. Đăng nhập hợp nhất giỏ khách vào giỏ cá nhân theo ID sản phẩm. Đăng xuất trở về giỏ khách, giữ giỏ riêng cho lần đăng nhập sau. Giỏ của A không hiển thị cho B.
5. Mở **Giỏ đi chợ** để vào `cart.html`, điều chỉnh số lượng và xem tổng tiền. Đăng nhập rồi quay lại trang giỏ để điền thông tin giao hàng và **Lưu đơn hàng**. Đơn dưới 200.000 ₫ có phí 25.000 ₫, từ 200.000 ₫ miễn phí. COD/QR đều là mô phỏng.
6. Mở Tài khoản của tôi để xem đơn của chính mình, tên/giá tại thời điểm đặt và các khoản tiền. Tài khoản tạo trực tiếp khi đăng nhập không có mật khẩu cần thay đổi; tài khoản đăng ký vẫn giữ chức năng đổi mật khẩu cũ.
7. Khi không tìm thấy sản phẩm, chọn **Đề xuất nông sản này**. Từ khóa được điền sẵn, không tự gửi. Khách cũng gửi được; cần tên, danh mục và ít nhất email hoặc điện thoại hợp lệ. Đề xuất không thêm sản phẩm vào danh mục.

## Lưu trữ và migration

Mọi key có tiền tố `comp1802:organic:`.

| Key | Nội dung |
|---|---|
| `users` | ID ổn định, tên, email/tên đăng nhập; tài khoản demo có demo=true, không có mật khẩu; tài khoản đăng ký cũ giữ salt/hash/passwordVersion |
| `session` | `{id,name,email}`, đối chiếu users; không có mật khẩu/hash/salt |
| `cart:guest` | Giỏ khách `[{id,qty}]` |
| `cart:user:<ID>` | Giỏ riêng từng tài khoản |
| `cart:legacy` | Bản sao giỏ chung cũ |
| `migration-v5` | Đánh dấu migration xong |
| `merge-pending` | Nhật ký phục hồi hợp nhất, về null khi xong |
| `orders` | Owner userId, snapshot sản phẩm, tiền, thời gian, trạng thái, cartCleared |
| `suggestions` | Nhu cầu, liên hệ, userId hoặc null, pending, thời gian |
| `contact`, `feedback` | Lời nhắn và góp ý chỉ trên thiết bị |

Tài khoản cũ được bổ sung ID và cập nhật session theo email. Luồng đăng nhập hiện dùng tên tài khoản để mở phiên cục bộ, không xác thực mật khẩu. Đăng ký và đổi mật khẩu của tài khoản đăng ký vẫn dùng PBKDF2-SHA256 (210.000 vòng, 256 bit); không lưu mật khẩu thuần. Danh mục lấy trực tiếp CONFIG.items; key items và data-version=vi-v4 cũ được giữ nhưng không còn quyết định nội dung gian hàng.

Giỏ cũ sao lưu một lần. Nếu đang là khách và chưa có giỏ khách mới, chuyển dữ liệu hợp lệ sang giỏ khách. Nếu đang đăng nhập, giỏ không rõ chủ chỉ lưu legacy, không gán vào tài khoản. Đơn cũ thiếu userId giữ nguyên và không hiển thị trong lịch sử cá nhân. Không gọi localStorage.clear().

Hợp nhất bị gián đoạn được khôi phục từ merge-pending. Đơn đã lưu nhưng dọn giỏ thất bại được khôi phục từ cartCleared, tránh đặt lại. Lỗi ghi bộ nhớ không báo thành công. Storage event đồng bộ nhiều tab; thao tác giỏ luôn đọc tài khoản hiện hành. localStorage không có giao dịch đa tab: hai thao tác ghi thực sự đồng thời vẫn có thể ghi đè nhau.

## Giới hạn

- Dữ liệu chỉ trên trình duyệt/nguồn web hiện tại, không đồng bộ giữa thiết bị, localhost và tên miền thật.
- Phân tách giỏ/lịch sử là logic ứng dụng, không phải phân quyền server. DevTools có thể đọc/sửa dữ liệu. Không dùng mật khẩu thật hoặc thông tin nhạy cảm.
- Đề xuất/liên hệ chưa gửi tới cửa hàng, đơn không được xử lý thực tế, QR không xác nhận thanh toán. Đánh giá mặc định ghi rõ minh họa. Không có tích điểm/voucher.
- Ảnh chỉ minh họa loại sản phẩm, không chứng minh vùng trồng. Một số ảnh chưa xác minh đúng giống; xem images/SOURCES.md. Banner và mật ong kế thừa chưa có hồ sơ giấy phép từ repository gốc.

## Kiểm thử

```sh
node --check js/data.js
node --check js/state.js
node --check js/main.js
node tests/state.test.cjs
node tests/structure.test.cjs
```

Node chỉ dành cho kiểm thử. Không có npm build. Xem docs/VERIFICATION.md cho kiểm thử trình duyệt thực tế.

## GitHub Pages

Giữ nguyên `.github/workflows/jekyll-gh-pages.yml`. Tài nguyên và điều hướng dùng đường dẫn tương đối, hỗ trợ project site dưới `/comp1802-nongsan/`. Trong Settings → Pages chọn GitHub Actions; workflow chạy khi bạn push nhánh main hoặc chạy thủ công.

## Quyền sử dụng ảnh

Xem [images/SOURCES.md](images/SOURCES.md) cho từng ảnh, tác giả, giấy phép và thay đổi nén/kích thước. Ảnh CC BY-SA giữ giấy phép tương ứng; MIT của mã nguồn không thay giấy phép ảnh. Font Noto Serif dùng `fonts/OFL.txt`.
