# Nam Long Steel — AI Agent Implementation & Reference Guide

Tài liệu đặc tả kỹ thuật dành cho **AI Coding Agent** (hoặc đội ngũ Frontend) khi nhận gói export HTML/CSS/Assets của dự án **Nam Long Steel** (`CÔNG TY CỔ PHẦN NAM LONG STEEL`). Tài liệu này giải thích kiến trúc trang chính, cách đối chiếu 14 file HTML thành phần (Desktop & Mobile), hệ thống Design Tokens, luồng tương tác JavaScript và quy chuẩn gắn ảnh Retina `@3x`.

---

## 1. Cấu trúc gói Export & Vai trò từng nhóm file

Khi export toàn bộ dự án, workspace có cấu trúc chuẩn sau:

| Đường dẫn | Vai trò | Mục đích đối chiếu cho AI Agent |
| :--- | :--- | :--- |
| **`screens/nam-long-scrollytelling/NamLongScrollytelling.html`** | **Trang chính (Canonical Entry)** | Bản hợp nhất hoàn chỉnh **7 chương (`sec-01` → `sec-07`)**, tích hợp đầy đủ Desktop (`>= 1024px`) + Mobile (`< 1024px`), i18n `VI / EN` và toàn bộ JS tương tác. **Đây là kiến trúc đích cần xây dựng.** |
| **`screens/home/TrangChu.html`** → **`screens/contact/LienHe.html`** (7 files) | **Bộ tham chiếu Desktop (`1280×1024`)** | 7 file HTML tách riêng từng chương cho Desktop. Dùng để **đối chiếu layout, tỷ lệ 50/50, typography và trạng thái tĩnh** của từng màn hình. |
| **`screens/mobile-home/TrangChuMobile.html`** → **`screens/mobile-contact/LienHeMobile.html`** (7 files) | **Bộ tham chiếu Mobile (`390×884`)** | 7 file HTML tách riêng từng chương cho Mobile. Dùng để **đối chiếu cấu trúc responsive `< 1024px`**, thanh cuộn nội bộ, form 1 cột và slider sản phẩm. |
| **`DESIGN.md`** & **`tailwind.config.js`** | **Design System Contract** | Nguồn chân lý về bảng màu, font chữ (`Alata` + `Roboto`), spacing, grid kỹ thuật và token Tailwind. |
| **`components/*.html`** | **UI Sticker Sheets** | Mẫu chuẩn cho `button.html`, `drawer.html`, `typography.html`. |
| **`docs/IMAGE_ASSET_GUIDE.md`** | **Danh mục 86 ảnh Retina `@3x`** | Bảng ánh xạ tên tiếng Anh, file nguồn `images/`, file `@3x` trong `images/retina-3x/`, kích thước CSS tối đa và kích thước pixel `@3x`. |
| **`images/favicon_nam_long_steel.{svg,png}`** | **Brand Favicon** | Favicon vector `.svg` và PNG `512×512` (nền bo góc `#F7F8F9`, biểu tượng `>>` `#0B4F6C` + `#9E6B43`). |

> **Lưu ý quan trọng cho AI Agent:** Không tách website thành 7 route riêng biệt nếu không có yêu cầu mới. Hãy xây dựng **một trang scrollytelling thống nhất** theo đúng `NamLongScrollytelling.html`, đồng thời dùng 14 file HTML đơn lẻ để kiểm tra độ khớp giao diện (visual parity) ở cả 2 breakpoint `1280×1024` và `390×884`.

---

## 2. Design System & Quy chuẩn giao diện

### 2.1. Bảng màu cốt lõi (`tailwind.config.js` & `DESIGN.md`)
- **Surface (Nền chính):** `#F7F8F9` (`light-surface`)
- **Surface Container (Nền thẻ / panel):** `#E9EEF2` (`light-surface-container`)
- **Primary (Marine Slate):** `#0B4F6C` (`light-primary`)
- **Secondary (Warm Steel):** `#82542E` (`light-secondary`)
- **Mill Scale Accent:** `#9E6B43` (`mill-scale`) — dùng cho vạch nhấn và chevron phải của logo `>>`
- **On Surface / Variant:** `#11151A` (chữ chính), `#41484D` (chữ phụ)
- **Outline Variant:** `#CBD4DC` (đường viền kỹ thuật `1px`)

### 2.2. Typography
- **Display / Headline:** `Alata` (`font-headline`)
- **Body / Label / Mono / Numbers:** `Roboto` (`font-body`, `font-label`, kết hợp `tabular-nums` cho mọi số liệu công suất, sản lượng, mã chương)
- **Quy tắc:** Không tự ý thêm font ngoài `Alata` và `Roboto`. Giữ mật độ chữ gọn, ưu tiên dữ liệu kỹ thuật và khoảng thở.

### 2.3. Nhận diện thương hiệu & Favicon
- Logo `>>` (2 hình bình hành/chevron SVG `32×24`: trái `#0B4F6C`, phải `#9E6B43`) đi kèm wordmark `NAM LONG STEEL`.
- Gắn favicon trong `<head>` của bản production:
  - `<link rel="icon" type="image/svg+xml" href="../../images/favicon_nam_long_steel.svg">`
  - `<link rel="icon" type="image/png" sizes="512x512" href="../../images/favicon_nam_long_steel.png">`
  - `<link rel="apple-touch-icon" href="../../images/favicon_nam_long_steel.png">`

---

## 3. Kiến trúc Scrollytelling & Đặc tả 7 Chương

Trang chính `NamLongScrollytelling.html` sử dụng cơ chế **Full-Viewport Chapter Scrollytelling** (`100vh` / `100dvh` mỗi chương trên Desktop, chia 2 cột `50%` nội dung trái — `50%` visual tràn viền phải).

### 3.1. Khung điều hướng toàn cục (Global App Shell)
- **Fixed Header:** Logo `>> NAM LONG STEEL`, nút chuyển ngôn ngữ **`VI / EN`** (`setGlobalLang()` đọc từ `GLOBAL_I18N` và `data-i18n`), nút mở **Navigation Drawer** (`openDrawer()` / `closeDrawer()`).
- **Chapter Rail & Scroll Engine:** Mảng `CHAPTERS` quản lý 7 section (`sec-01` → `sec-07`), đồng bộ trạng thái active (`updateActiveChapter()`, `goToChapter()`). Hàm `canInnerScroll()` cho phép cuộn các vùng nội dung dài bên trong (như chi tiết tin tức hoặc danh sách trên mobile) trước khi chuyển chương.

### 3.2. Chi tiết từng chương & File đối chiếu

| Chương (Page) | Section ID | File đối chiếu Desktop | File đối chiếu Mobile | Thành phần & Logic JS cần bảo toàn |
| :--- | :--- | :--- | :--- | :--- |
| **01. Home** | `sec-01` | `screens/home/TrangChu.html` | `screens/mobile-home/TrangChuMobile.html` | Desktop: Lưới Bento 3×3 bên phải với hiệu ứng lật thẻ 3D so le (`scheduleFlip()`). Mobile: Hero gọn + metric nổi bật + CTA điều hướng nhanh. |
| **02. About Us** | `sec-02` | `screens/about/GioiThieu.html` | `screens/mobile-about/GioiThieuMobile.html` | Timeline 2006 → 2026 + Slideshow 5 cột mốc (`ABOUT_SLIDES`, `renderAboutSlide()`, `resetAboutTimer()`). |
| **03. Products** | `sec-03` | `screens/products/SanPham.html` | `screens/mobile-products/SanPhamMobile.html` | 4 nhóm sản phẩm (`PRODUCTS`: HRC, Thép thanh, Tôn mạ, Ống thép). Desktop: Dual-track Marquee (`populateMarquee()`, `buildMarqueeCard()`) + Panel chi tiết (`product-detail-panel`, `openProdDetail()`, `fillProdDetail()`, `closeProdDetail()`). Mobile: Slider tương tác (`renderMobProdSlider()`, `goToMobProdSlide()`, `getMobOverviewSlides()`, `getMobDetailSlides()`, `restartMobProdAuto()`). |
| **04. Capabilities** | `sec-04` | `screens/capabilities/NangLucSanXuat.html` | `screens/mobile-capabilities/NangLucSanXuatMobile.html` | 4 dây chuyền cốt lõi (`CAPABILITIES`: Danieli EAF, SMS Hot Rolling, NOF Coating, NDT Lab) + 4 nhịp sản xuất. Desktop: Bento tương tác (`renderCapBento()`, `clearCapThumbHighlight()`). Mobile: 1 ảnh chính + 4 ô ảnh nhỏ bên dưới + khối thông tin sản lượng, badge nhỏ gọn không che ảnh. |
| **05. Projects** | `sec-05` | `screens/projects/DuAn.html` | `screens/mobile-projects/DuAnMobile.html` | Tab Nội địa / Quốc tế (`switchProjTab()`), 8 dự án (`PROJECTS`, `renderProjList()`, `renderProjShowcase()`), mỗi dự án gồm 1 ảnh hero + 4 ảnh chi tiết. |
| **06. News & Careers** | `sec-06` | `screens/news-careers/TinTucTuyenDung.html` | `screens/mobile-news-careers/TinTucTuyenDungMobile.html` | 3 bài viết (`POSTS`), hover/chọn đổi ảnh bìa (`setNewsCover()`), mở panel đọc chi tiết (`post-detail-panel`, `openPostDetail()`, `fillPostDetail()`, `closePostDetail()`). Trên Mobile, tiêu đề chi tiết thu gọn và nội dung có thanh cuộn dọc dễ đọc. |
| **07. Contact** | `sec-07` | `screens/contact/LienHe.html` | `screens/mobile-contact/LienHeMobile.html` | Tab Báo giá / Liên hệ (`switchFormTab()`, `CONTACT_COPY`), slideshow 3 ảnh nhà máy/cảng (`showContactSlide()`). Mobile: Form **1 cột**, label nhỏ gọn, gap rõ ràng, custom select box **Chủng loại thép** có hiệu ứng & định vị dropdown chuẩn (`CAT_OPTS`, `openCat()`, `closeCat()`, `selectCat()`), địa chỉ văn phòng/nhà máy cỡ chữ nhỏ gọn và nút `Đầu trang ↑` góc phải dưới. |

---

## 4. Quy chuẩn gắn ảnh & Tối ưu Production

1. **Nguồn ảnh Retina `@3x`:** Toàn bộ **86 ảnh** đã được nâng chuẩn tối thiểu `3x` kích thước hiển thị (từ `1536×1536` đến `2880×2150` và `2294×3072`) trong thư mục `images/retina-3x/` (chi tiết từng slot xem `docs/IMAGE_ASSET_GUIDE.md`).
2. **Chiến lược triển khai Production (Next.js / Vite / Static):**
   - Nếu build web tĩnh thuần: trỏ `src` hoặc `srcset` sang `images/retina-3x/<English_Filename>.jpg` (kèm `loading="lazy"` cho các slide/tab ẩn, giữ `eager` cho `sec-01`).
   - Nếu dùng framework (Next.js / Astro): chuyển các mảng `PRODUCTS`, `CAPABILITIES`, `PROJECTS`, `POSTS`, `ABOUT_SLIDES` và `GLOBAL_I18N` thành file dữ liệu TypeScript/JSON riêng, giữ nguyên toàn bộ cấu trúc ID, `data-i18n` và state tương tác.
3. **Checklist nghiệm thu (QA) bắt buộc sau khi code:**
   - [ ] Kiểm tra Desktop (`1280×1024` và `1440×900`): Không tràn ngang (`scrollWidth <= innerWidth`), cả 7 chương khớp layout 50/50 với bộ `screens/<section>/*.html`.
   - [ ] Kiểm tra Mobile (`390×884` iPhone): Tất cả 7 chương hiển thị gọn trong khung, không bị cắt chữ, custom select box mở đúng vị trí, khớp với bộ `screens/mobile-*/*.html`.
   - [ ] Kiểm tra chuyển đổi `VI / EN`: Mọi text tĩnh (`data-i18n`) và dữ liệu động JS (`PRODUCTS`, `PROJECTS`, `POSTS`, `CONTACT_COPY`) đổi ngôn ngữ đồng bộ.
   - [ ] Kiểm tra Retina `@3x` & Favicon: Ảnh sắc nét trên màn hình Apple Retina, favicon `.svg` và `.png` hiển thị đúng trên tab trình duyệt.
