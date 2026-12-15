# SOPOKA – Landing page giới thiệu sản phẩm

Website tĩnh dùng HTML, CSS và JavaScript thuần. Không cần backend, database hoặc bước build.

## Chạy thử trên máy

Mở `index.html` trực tiếp bằng trình duyệt. Nếu muốn chạy local server:

```bash
python -m http.server 8080
```

Sau đó truy cập http://localhost:8080.

## Deploy lên Cloudflare Pages bằng GitHub

1. Đưa toàn bộ thư mục project này lên một repository GitHub.
2. Vào Cloudflare Dashboard → Workers & Pages → Create application → Pages → Connect to Git.
3. Chọn repository vừa push.
4. Framework preset: `None`.
5. Build command: để trống.
6. Build output directory: `.` (thư mục gốc chứa `index.html`).
7. Nhấn Save and Deploy.

## Deploy trực tiếp không cần Git

Trong Cloudflare Dashboard → Workers & Pages → Create application → Pages → Direct Upload, tải lên thư mục project hoặc file ZIP theo hướng dẫn trên giao diện.

## Cấu trúc

- `index.html`: nội dung trang.
- `src/css/style.css`: giao diện responsive.
- `src/js/main.js`: menu mobile, năm hiện tại và xử lý biểu mẫu demo.
- `src/assets/images/`: toàn bộ hình ảnh local, không phụ thuộc dịch vụ ảnh bên ngoài.

## Lưu ý trước khi public

- Ảnh hiện tại là hình minh họa được tạo cho bản demo, không phải ảnh catalogue chính thức.
- Kiểm tra lại logo, thông số kỹ thuật, chứng nhận, chính sách và thông tin liên hệ chính thức của SOPOKA trước khi công bố.
- Form liên hệ hiện chỉ là demo phía trình duyệt, chưa gửi/lưu dữ liệu. Muốn nhận yêu cầu thật cần kết nối dịch vụ form hoặc backend.
- Font chữ được tải từ Google Fonts; nếu muốn trang hoàn toàn không phụ thuộc bên ngoài, có thể bỏ dòng Google Fonts trong `index.html` để dùng font hệ thống.
