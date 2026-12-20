# NAM LONG STEEL — Website Giới Thiệu Doanh Nghiệp Thép Kết Cấu & Công Nghiệp

> **Lưu ý bản quyền mẫu (Demo Notice):**  
> Đây là **trang web mẫu (demo)** với nội dung minh họa không có thực và là sản phẩm của **[NK làm web](https://nklamweb.com)**. Thanh thông báo `.demo-notice` được gắn cố định phía trên cùng mọi trang và liên kết trực tiếp về [https://nklamweb.com](https://nklamweb.com).

Tên miền demo triển khai: **[https://nam-long.nklamweb.com](https://nam-long.nklamweb.com)**

---

## 1. Tổng quan dự án

Dự án xây dựng website giới thiệu doanh nghiệp **CÔNG TY CỔ PHẦN NAM LONG STEEL** theo phong cách **Scrollytelling toàn màn hình (7 chương)** kết hợp thẩm mỹ công nghiệp kỹ thuật cao, tối ưu mượt mà cho cả **Desktop** và **Mobile**, hỗ trợ song ngữ **Tiếng Việt (`VI`) / Tiếng Anh (`EN`)**.

### Các chương & tính năng chính
1. **01 / Trang chủ (`sec-01`)**: Hero tiêu điểm với lưới kỹ thuật kiến trúc và cụm thẻ **Bento 3D tự động lật (flip)** kèm tương tác chạm/hover hiển thị chỉ số năng lực cốt lõi.
2. **02 / Giới thiệu (`sec-02`)**: Lịch sử hình thành từ 2006, hệ thống chứng nhận quốc tế (`ISO 9001`, `ISO 14001`, `JIS G3101`, `ASTM A992`, `EN 1090-2 EXC4`, `Green Steel / CBAM`) cùng trình chiếu **5 slide nhà máy**.
3. **03 / Sản phẩm (`sec-03`)**: Danh mục 6 dòng thép chủ lực (Thép hình H/I/U/V, Thép cuộn cán nóng HRC, Thép thanh vằn CB500V, Tôn mạ kẽm Z275, Ống thép công nghiệp API 5L, Xà gồ & Lưới thép) kèm **Marquee 2 chiều ngược nhau** trên desktop, slider 1 khung chuẩn không cắt mép trên mobile, xem chi tiết thông số kỹ thuật và chuyển thẳng sang form báo giá (RFQ).
4. **04 / Năng lực sản xuất (`sec-04`)**: Giới thiệu 4 phân khu công nghệ (Lò điện hồ quang Danieli, Dây chuyền cán SMS Group ±0.05 mm, Dây chuyền mạ NOF, Cảng nước sâu 50,000 DWT) với Bento ảnh tương tác chuyển đổi tức thì.
5. **05 / Dự án (`sec-05`)**: Phân loại theo **2 tab Trong nước / Quốc tế** với 8 dự án hạ tầng trọng điểm (Cầu Mỹ Thuận 2, Cao tốc Bắc – Nam, Nhà ga T3 Tân Sơn Nhất, Cảng Cái Mép, Jurong Singapore, Điện mặt trời Kyushu Nhật Bản, Pilbara LNG Úc, Cảng Rotterdam Hà Lan) và 4 ảnh chi tiết từng dự án.
6. **06 / Tin tức & Tuyển dụng (`sec-06`)**: Danh sách bản tin thị trường, báo cáo ESG/CBAM, cơ hội nghề nghiệp kỹ sư luyện kim với ảnh bìa đổi theo hover/focus và trình đọc bài viết có thanh cuộn độc lập (`#post-scroll-body`).
7. **07 / Liên hệ & Báo giá (`sec-07`)**: Form chuyển đổi **Yêu cầu báo giá (RFQ)** và **Liên hệ chung**, tích hợp **Custom Selectbox** mượt mà, tự động chọn sẵn nhóm sản phẩm từ Chương 03, slideshow 3 cơ sở vận hành và Footer thống nhất.
8. **Điều hướng thông minh**: Thanh chương bên trái (`StoryRail`), Menu trượt toàn phần (`NavDrawer`), hỗ trợ cuộn chuột/vuốt chạm/phím mũi tên và tham số `?chapter=sec-XX` / `#sec-XX`.

---

## 2. Công nghệ sử dụng

- **Framework**: Next.js 15 (App Router, hỗ trợ xuất tĩnh `output: "export"` cho GitHub Pages)
- **Ngôn ngữ**: TypeScript
- **Styling**: Tailwind CSS v4 (`@tailwindcss/postcss`, hệ token màu & typography công nghiệp)
- **Animation**: Motion (`motion/react`)
- **Icons**: Lucide React (`lucide-react`)
- **Tối ưu tài nguyên**:
  - `next/font/google` (`Alata`, `Roboto`, `Be Vietnam Pro`)
  - `next/image` kết hợp custom loader (`lib/ghPagesImageLoader.ts`) cho xuất tĩnh + cơ chế tải trước ảnh theo chương (`ImagePreloader`) và bộ nhớ đệm hiển thị tức thì (`FadeImage`)

---

## 3. Hướng dẫn chạy Local

### Yêu cầu môi trường
- Node.js `>= 20.x`
- npm `>= 10.x`

### Cài đặt & chạy phát triển
```bash
npm install
npm run dev
```
Truy cập ứng dụng tại [http://localhost:3000](http://localhost:3000).

### Kiểm tra Lint & Build chuẩn
```bash
npm run lint
npm run build
```

### Build xuất tĩnh cho GitHub Pages
```bash
npm run build:gh-pages
```
Lệnh này kích hoạt `GITHUB_PAGES=true`, xuất toàn bộ website tĩnh vào thư mục `out/` cùng `trailingSlash: true` và custom image loader.

---

## 4. Hướng dẫn Deploy lên GitHub Pages & Cấu hình Cloudflare DNS

### Bước 1: Đẩy mã nguồn lên nhánh `main`
Workflow tự động tại `.github/workflows/deploy.yml` sẽ chạy mỗi khi có commit lên nhánh `main` (hoặc kích hoạt thủ công bằng `workflow_dispatch`):
- Build dự án bằng `GITHUB_PAGES=true npm run build`.
- Đảm bảo `out/CNAME` (`nam-long.nklamweb.com`) và `out/.nojekyll` tồn tại để GitHub Pages phục vụ đầy đủ thư mục `_next/`.
- Triển khai thư mục `out/` lên GitHub Pages.

### Bước 2: Bật GitHub Pages trong Repository
1. Vào **Settings → Pages** trên GitHub repository.
2. Tại mục **Build and deployment → Source**, chọn **GitHub Actions**.
3. Sau khi workflow chạy thành công, kiểm tra mục **Custom domain** đã hiển thị `nam-long.nklamweb.com`.

### Bước 3: Cấu hình DNS trên Cloudflare (`nam-long.nklamweb.com`)
1. Đăng nhập bảng điều khiển **Cloudflare** quản lý tên miền `nklamweb.com` → mục **DNS → Records**.
2. Thêm bản ghi CNAME:
   - **Type**: `CNAME`
   - **Name**: `nam-long`
   - **Target**: `<ten-tai-khoan-github>.github.io`
   - **Proxy status**: **Tắt Proxy (chọn DNS only — biểu tượng đám mây xám)** để GitHub Pages có thể xác thực tên miền và cấp chứng chỉ SSL Let's Encrypt.
3. Quay lại **GitHub → Settings → Pages**, nhấn **Check again** để xác thực DNS, sau đó tick chọn **Enforce HTTPS** khi chứng chỉ SSL được kích hoạt hoàn tất.
4. *(Tuỳ chọn sau khi đã cấp SSL xong)*: Nếu muốn bật lại Cloudflare Proxy (đám mây cam), hãy đặt **SSL/TLS encryption mode** trên Cloudflare thành **Full (strict)**.

---

Sản phẩm demo thiết kế & phát triển bởi **[NK làm web](https://nklamweb.com)**.
