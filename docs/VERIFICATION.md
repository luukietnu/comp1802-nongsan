# Báo cáo sửa và kiểm thử — 28/11/2026

## Cập nhật đăng nhập cục bộ

Theo yêu cầu chủ dự án, đăng nhập chấp nhận tên/email không theo định dạng và mật khẩu bất kỳ không rỗng. Tự tạo tài khoản cục bộ khi tên chưa có; cùng tên khôi phục cùng ID/giỏ. Mật khẩu nhập tại login không được lưu hoặc kiểm tra đúng/sai. Tài khoản tạo theo cách này không có chức năng đổi mật khẩu. Các mô tả kiểm thử xác thực nghiêm ngặt ở phần lịch sử bên dưới không còn áp dụng cho luồng login hiện tại.

Kiểm thử dữ liệu cập nhật: 15 ca hồi quy, bao gồm tên không phải email, hợp nhất giỏ khách, tách giỏ theo tên, ID ổn định khi vào lại, không lưu password/hash và returnTo=cart.html.

Kiểm tra Chrome trực tiếp: abc/1 vào cart.html thành công; hồ sơ không có password hoặc hash. Sau logout, đăng nhập ABC/different vẫn mở đúng giỏ gạo1 đơn vị và có checkout. Biểu mẫu đề xuất tự điền tên abc nhưng để trống email vì tên này không phải địa chỉ email. Không có console error; đã khôi phục dữ liệu thử.

## Chuẩn bị đổi lịch sử commit bằng Git

Script scripts/rewrite_commit_messages.py sử dụng Git CLI, tạo bản sao riêng và bundle sao lưu. Đã chạy local-preview thành công với5 commit hiện có tại máy; tree, tác giả, thời gian và cấu trúc merge được bảo toàn. Commit có message hoặc parent đổi sẽ bỏ chữ ký cũ vì chữ ký không còn hợp lệ; các bản gốc vẫn có trong bundle sao lưu.

Chế độ --publish được chuẩn bị để clone nhánh main tại commit f0aa96bfc839236603849e68b5649240178bf07b, commit thay đổi trang giỏ/đăng nhập bằng message kỹ thuật tiếng Anh, rồi reword lịch sử và push bằng force-with-lease đúng head gốc. Không reset working tree của người dùng. Đã thử chạy nhưng bước clone thất bại vì không phân giải được github.com trong môi trường thực thi; gh cũng không kết nối được api.github.com. Chưa đổi lịch sử hoặc cập nhật thay đổi mới lên GitHub.

## Cập nhật trang giỏ hàng riêng

- Thêm cart.html; products.html và account.html không còn phần tử basket. Mọi liên kết giỏ dẫn tới cart.html.
- Kiểm tra Chrome: thêm gạo từ danh mục, mở giỏ, khách chọn đăng nhập, chuyển sang đăng ký vẫn giữ returnTo=cart.html. Sau đăng ký quay lại giỏ với đúng hàng đã chọn; tăng số lượng từ1 lên2 và lưu đơn thành công. Lịch sử tài khoản hiển thị đơn, không nhúng giỏ.
- Liên kết products.html#basket cũ chuyển sang cart.html. Giỏ có checkout không tràn ngang ở360/390/768/1024/1280/1440/1920px. Không có console error trong lượt kiểm tra này. Đã khôi phục dữ liệu trình duyệt sau thử nghiệm.
- Kiểm tra cấu trúc cập nhật cho12 trang. Kết quả lịch sử ở các mục dưới đây mô tả phiên bản trước khi tách trang giỏ.

> Cập nhật sau nghiệm thu: theo yêu cầu chủ dự án, các chú thích về bản mô phỏng/lưu cục bộ được gỡ khỏi giao diện. Nhãn “đơn hàng mẫu” chuyển thành “đơn hàng”; thông báo chỉ xác nhận đã lưu. Những mô tả giao diện bên dưới phản ánh thời điểm kiểm thử trước thay đổi câu chữ này. Giới hạn kỹ thuật vẫn giữ trong README.

## Phạm vi đối chiếu

Đã đối chiếu `Pasted text(4).txt` và nội dung hiện hành của Google Docs tài liệu góp ý do chủ dự án cung cấp. Working tree ban đầu sạch. Giữ HTML/CSS/Vanilla JS, không thêm framework, backend hay dependency runtime, không thay workflow và không push/deploy.

| Ghi chú / hạng mục | Nguyên nhân | Tệp sửa | Bằng chứng thực tế |
|---|---|---|---|
| Gạo lứt, bưởi, nấm, khoai, bắp, bí, sen, đậu sai ảnh | Dùng ảnh gạo trắng, khoai tây và món ăn | `js/data.js`, `images/products/*`, `images/SOURCES.md` | Đã mở ảnh cũ, tải và quan sát ảnh mới, kiểm tra đường dẫn 12 sản phẩm |
| Cải thìa, cà chua, cam chưa phù hợp | Salad, cà chua thường, cam vỏ vàng | Các tệp trên | Thay ảnh thật cải thìa, cà chua bi và cam sành; xem giới hạn giống/vùng trồng bên dưới |
| Combo còn ảnh sai | Lặp đường dẫn ảnh độc lập | `js/main.js`, `js/data.js` | 6 combo render hai ảnh từ ID thành phần, mua lẻ và trọn bộ được giữ |
| Cache vi-v4 | Danh mục đọc từ localStorage | `js/main.js` | CONFIG.items trực tiếp; Node kiểm tra override cũ không ảnh hưởng |
| Khách thêm/xóa nông sản | Form quản lý công khai | Mọi HTML, `js/main.js`, CSS | Kiểm tra cấu trúc 11 trang không còn form/nút quản lý; manage chuyển suggest |
| Đề xuất khi chưa có hàng | Chưa có luồng phản ánh nhu cầu | `suggest.html`, `js/main.js` | Query Thanh long tự điền; gửi lưu đúng key, danh mục vẫn 12; lỗi quota giữ nội dung |
| Chữ nhỏ | Kích thước nhỏ rải rác | CSS và HTML | Body 16px, form 16px, card và nút lớn hơn; đã quan sát desktop/mobile |
| Hai gạch chân | Underline trong style.css + border trong identity.css | `css/style.css`, `css/identity.css` | Computed style active: text-decoration none, border-bottom 2px |
| Login/logout không đổi giỏ | Một key cart dùng chung | `js/state.js`, `js/main.js`, `account.html` | A có gạo, logout khách rỗng, B rỗng, đăng nhập A lấy lại đúng gạo |
| Tài khoản cũ | Chưa có ID và version hash | `js/state.js`, `js/main.js` | Node kiểm tra migration idempotent và SHA256/PBKDF2 |
| Ai cũng checkout được | Không kiểm tra session | `js/main.js` | Guest không có form đặt hàng; account không đăng nhập chuyển login |
| Lịch sử lộ đơn khác | Không có owner ID và hiển thị mọi đơn | `account.html`, `js/main.js` | A lưu đơn, B không thấy đơn A; đơn legacy không gán owner |
| Giỏ/đơn khi lỗi ghi | Không có recovery | `js/state.js`, `js/main.js` | Trình duyệt mô phỏng ghi orders thất bại: giữ giỏ; ghi cart thất bại sau order: retry khôi phục, chỉ một đơn |
| Dropdown ngoài catalogue không mở chi tiết | Dialog chỉ có trên products.html | `js/main.js` | openItem chuyển products.html?item=ID khi thiếu dialog; link bàn phím được bổ sung |
| Số lượng sai | Cộng không giới hạn | `js/state.js`, `js/main.js` | Node kiểm tra null, ID lạ, âm, 0, lẻ, Infinity, cộng trùng, giới hạn50; modal51 bị từ chối trên trình duyệt |
| Thông báo nghiệp vụ quá mức | Form chỉ lưu localStorage | HTML, JS, README | Ghi rõ mô phỏng, contact/suggestion/order chỉ lưu trên thiết bị, QR chưa thanh toán |

## Kiểm thử chạy được

### Tự động bằng Node

Các lệnh đã chạy thành công:

```sh
node --check js/data.js
node --check js/state.js
node --check js/main.js
node tests/state.test.cjs
node tests/structure.test.cjs
git diff --check
```

`state.test.cjs`: 14 kiểm tra PASS, bao gồm cache danh mục, migration tài khoản/session/giỏ, dữ liệu giỏ hỏng, A/B, hợp nhất và khôi phục khi lỗi giữa hai lần ghi, ghi giỏ thất bại, phục hồi đơn, mốc phí 199.000/200.000/201.000, returnTo bên ngoài, PBKDF2 và session giả.

`structure.test.cjs`: PASS cho 11 trang (liên kết nội bộ tồn tại, đường dẫn tương đối, menu active, thứ tự script, selector tài khoản); 12 ảnh/6 combo; không còn luồng quản lý hoặc ghi key cart/items chung. Kiểm tra này xác minh tài nguyên trên đĩa, không phải chạy Jekyll trên GitHub.

### Trình duyệt Chrome thực tế

Chạy bằng trang xem trước HTTP của workspace tại cổng 3000; origin localhost tách khỏi origin 127.0.0.1 đang mở của người dùng. Dữ liệu thử là tài khoản giả A/B, địa chỉ giả và số điện thoại mẫu; đã khôi phục localStorage của origin thử sau khi xong.

Đã xác minh trực tiếp:

- Catalogue 12 món, combo 6 bộ; tìm `gao lut` ra đúng một món; từ khóa không tồn tại hiện nút đề xuất.
- Đăng ký A tự đăng nhập và nhập giỏ khách. Đăng xuất sang khách rỗng. Đăng ký B có giỏ rỗng. Đăng nhập lại A thấy đúng gạo đã lưu.
- A đặt đơn 48.000 ₫ + phí25.000 ₫ =73.000 ₫, lịch sử hiển thị snapshot; B không thấy đơn A.
- Trang account yêu cầu đăng nhập; manage.html chuyển suggest.html.
- Đề xuất được điền từ query, gửi lưu cục bộ mà không đổi danh mục; nội dung chứa HTML chỉ là chuỗi dữ liệu, không chèn vào DOM.
- Chặn setItem khi gửi đề xuất: số bản ghi không tăng và trường nhập giữ nguyên, hiện lỗi lưu.
- Chặn ghi orders khi checkout: không có đơn mới, giỏ và địa chỉ còn nguyên.
- Chặn ghi cart sau lưu orders: đơn được giữ pending recovery; submit lại khôi phục và tổng số đơn B vẫn là1, giỏ rỗng.
- Modal số lượng51 không thêm hàng, hiển thị lỗi giới hạn.
- Hai tab: thêm gạo ở tab1 cập nhật tab2; logout tab1 làm tab2 account chuyển login.
- Menu active có một border2px, không có text underline; body16px.
- Không thấy console error trong lượt quét desktop đã kiểm tra.

### Responsive

Quét 10 trang ở 7 chiều rộng: 360,390,768,1024,1280,1440,1920px (70 lượt). Account/password có session hợp lệ; login/register ở lượt này chuyển account theo thiết kế. Sau logout, kiểm tra riêng login/register ở cả7 chiều rộng (14 lượt). Không phát hiện scrollWidth vượt viewport hoặc ảnh đã load bị mất naturalWidth.

Chiều cao kiểm tra: 800px cho mobile/tablet và form khách, 900px cho desktop. Đây không phải toàn bộ cặp chiều cao chính xác của checklist. Đã xem ảnh chụp desktop/catalogue/mobile suggest; kiểm tra reflow tại640×400 (tương đương vùng CSS khi zoom200% trên1280×800) không tràn. Chưa xác minh zoom trình duyệt200% thực tế.

## Tệp và dữ liệu

Thêm: account.html, suggest.html, js/state.js, placeholder.svg, 11 ảnhWebP, images/SOURCES.md, tests/state.test.cjs, tests/structure.test.cjs, CHANGELOG.md và báo cáo này.

Sửa: toàn bộ9 HTML cũ, js/data.js, js/main.js, css/style.css, css/identity.css, README.md. Không xóa tệp HTML cũ; manage.html là redirect. Không đổi css/responsive.css (đang là chú thích, responsive nằm cùng component), fonts, LICENSE hay workflow.

Schema cũ: users không ID, session email/name, cart chung, items tùy ý, orders không owner. Schema mới và chính sách migration được mô tả đầy đủ trong README. Hàm quản lý tập trung: Store.user/cartName/normalize/migrate/cart/setCart/login/logout/totals/digest/setPassword/returnTo, changeCart, renderAccount, renderOrderHistory và matchesSearch.

## Hạn chế chưa hoàn tất

- Các ảnh đã đúng loại chủ thể, nhưng chưa có căn cứ xác nhận đúng giống/vùng trồng thương mại. Khoai và bí đã có mặt cắt; đậu chưa tách hạt xác minh lòng xanh. Ảnh bắp gồm bắp nếp trắng ngà và tím, bưởi có túi bảo vệ nên chưa lộ múi hồng. Không coi đây là bằng chứng ảnh chụp sản phẩm tại vùng trồng ghi trong dữ liệu.
- Banner và ảnh mật ong giữ nguyên từ repository; chưa có hồ sơ nguồn/giấy phép riêng từ tác giả. 11 ảnh mới có nguồn và giấy phép đã kiểm tra tại Wikimedia Commons trong images/SOURCES.md.
- Chưa có trọn bộ tệp screenshot trước/sau theo checklist. Đã chụp và quan sát một số màn hình trong phiên kiểm thử; thao tác xuất ảnh qua liên kết dữ liệu bị chính sách trình duyệt chặn, không tiếp tục bằng cách lách hạn chế. Không tạo ảnh giả. Ảnh chụp có dữ liệu autofill không đưa vào bàn giao.
- Chưa chạy workflow Jekyll trên GitHub hoặc deploy. Tiến trình HTTP riêng trong sandbox không nhận được kết nối do giới hạn socket; đã dùng HTTP preview hiện có để kiểm thử trình duyệt. Không có npm build trong dự án.
- Bộ kiểm tra hiện tại chưa bao phủ tự động mọi mã case AUTH/SUG/ORD của master prompt (ví dụ đổi mật khẩu qua UI, submit lặp trong mọi thời điểm bất đồng bộ, kiểm tra focus mọi thành phần). Không tuyên bố toàn bộ checklist PASS.
- localStorage không phải giao dịch server: không đảm bảo chống mọi race ghi đồng thời giữa nhiều tab. Website là bản mô phỏng, không có phân quyền/tính toàn vẹn dữ liệu cấp server.


## Cập nhật theo ghi chú ngày 28/11/2026

- Trang thành công có dấu kiểm, mã đơn, người nhận và điện thoại, địa chỉ, khung giờ, phương thức, tổng thanh toán; nút tiếp tục đi chợ và lịch sử. Chỉ hiện sau khi lưu đơn thành công; phục hồi đơn chờ không tạo đơn trùng.
- Kiểm tra Chrome localhost: đặt một đơn COD 50.000đ, thông tin có ký tự `<` và `>` hiển thị dưới dạng văn bản; focus đến tiêu đề thành công. Ở390x844 không tràn ngang.
- Nút đóng chi tiết có màu tối trên nền trắng, kích thước44x44; header giữ nguyên khi nội dung cuộn ở390x844. Escape đóng dialog và trả focus về nút Chi tiết.
- Hai ảnh mới đã xem trực tiếp: khoai ruột vàng cam và bí hồ lô cắt đôi. Đường dẫn mới tránh cache ảnh cũ; nguồn/giấy phép trong images/SOURCES.md. Một số ảnh lazy-load ngoài màn hình chưa tải cho đến khi cuộn đến, đây là hành vi dự kiến.
- tests/order-success.test.cjs kiểm tra đủ thông tin xác nhận, escape thông tin khách, liên kết và focus. Chạy cùng15 kiểm tra state và kiểm tra cấu trúc12 trang.
