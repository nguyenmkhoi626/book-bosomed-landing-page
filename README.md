# Book - Bosomed Landing Page

Trang landing page giới thiệu **Book - Bosomed** — không gian kết nối những tâm hồn yêu sách và văn chương.

## Tính năng nổi bật

- **Giao diện hiện đại theo phong cách thư viện cổ điển (Editorial Literary)**: Tông màu kem ấm, điểm nhấn cam đất và vàng đồng hài hòa cùng bộ chữ `Playfair Display` & `Be Vietnam Pro` hỗ trợ đầy đủ tiếng Việt.
- **Responsive toàn diện**: Tương thích mượt mà trên desktop, tablet và điện thoại kèm menu drawer di động.
- **Tương tác bằng Vanilla JavaScript**:
  - Thanh điều hướng tự động chuyển nền khi cuộn và đánh dấu mục đang xem (`IntersectionObserver`).
  - Lọc **Tác phẩm nổi bật** theo thể loại (*Tất cả*, *Văn học Việt Nam*, *Kinh điển phương Tây*, *Đương đại & Tâm lý*).
  - Hộp thoại (modal) xem nhanh tiểu sử tác giả và chi tiết tác phẩm.
  - Chuyển đổi chu kỳ **Theo tháng / Theo năm (-20%)** ở mục **Gói đặc quyền** và tự động điền sẵn gói vào form liên hệ.
  - Form liên hệ có kiểm tra dữ liệu hợp lệ (validation) và phản hồi tức thì.

## Cấu trúc thư mục

```text
book-bosomed-landing-page/
├── index.html
├── styles.css
├── queries.css
├── scripts.js
├── README.md
├── .gitignore
├── assets/
│   └── fontawesome/
│       ├── css/all.min.css
│       └── webfonts/
└── img1/
```

## Cách chạy cục bộ

Mở trực tiếp tệp `index.html` bằng trình duyệt, hoặc chạy server tĩnh:

```bash
python -m http.server 8000
```

Sau đó truy cập `http://localhost:8000`.

