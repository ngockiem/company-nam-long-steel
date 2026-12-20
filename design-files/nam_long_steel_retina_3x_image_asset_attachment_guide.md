# Nam Long Steel — Retina @3x Image Asset &amp; Attachment Guide

Tài liệu hướng dẫn xuất ảnh chuẩn **Apple Retina (@3x)** và gắn/thay thế ảnh cho trang chính **`00. Nam Long Steel — Scrollytelling (Main)`** (`screens/nam-long-scrollytelling/NamLongScrollytelling.html`).

## 1. Quy chuẩn kích thước Retina @3x

Tất cả **86 ảnh** trong trang đã được xuất thành **86 node ảnh độc lập** với tên tiếng Anh tại lưới riêng trên canvas (`y >= 2160`, tách biệt hoàn toàn với lưới màn hình) và lưu tại thư mục `images/retina-3x/`.

| Nhóm khung hiển thị (CSS) | Kích thước hiển thị tối đa (Desktop `1280×1024`) | Kích thước xuất chuẩn `@3x` Retina | Tỷ lệ |
| :--- | :--- | :--- | :--- |
| Right Full-Height Portrait | `640 × 1024` px | **`2294 × 3072`** px | `3:4` |
| Right Full-Height Landscape | `640 × 1024` px (`object-cover`) | **`2880 × 2150`** px | `4:3` |
| Project / Hero Wide Landscape | `640 × 716` px | **`2752 × 1536`** px | `16:9` |
| Home Bento Large Square | `425 × 681` px | **`2048 × 2048`** px | `1:1` |
| Bento / Product / Project Detail Tile | `157 × 304` – `370 × 340` px | **`1536 × 1536`** px | `1:1` |

## 2. Cách export &amp; gắn/thay thế ảnh vào trang

1. **Export ảnh từ Canvas**: Chọn node ảnh bất kỳ trong lưới `NAM LONG STEEL — RETINA @3X IMAGE ASSETS` và dùng **Download (`Shift+D`)** trên thanh công cụ để tải file `@3x` sắc nét.
2. **Thay thế ảnh giữ nguyên đường dẫn**: Để cập nhật ảnh mới mà không cần sửa code HTML/JS, đặt file ảnh mới trùng tên với cột **Source File (`images/`)** hoặc cập nhật đường dẫn sang `../../images/retina-3x/<English_Filename>.jpg`.
3. **Vị trí gắn trong `NamLongScrollytelling.html`**:
   - **HTML `<img src="../../images/...">`**: Dùng cho Bento **01. Home**, Slideshow **02. About Us** Desktop, Lưới **04. Capabilities**, **06. News &amp; Careers** &amp; **07. Contact**.
   - **Mảng dữ liệu JavaScript**:
     - `ABOUT_SLIDES` — 5 slide ảnh **02. About Us**.
     - `PROD_CATEGORIES` / `PROD_DATA` — 18 ảnh **03. Products** (HRC, Rebar, Galvanized Steel, Steel Pipes).
     - `CAP_ITEMS` / `BEATS` — 10 ảnh **04. Capabilities** &amp; 4 production beats.
     - `PROJECTS_DATA` — 8 ảnh **05. Projects** chính + 32 ảnh chi tiết (`d1..d4`).
     - `NEWS_DATA` — 3 ảnh bìa **06. News &amp; Careers**.

## 3. Danh mục 86 Asset Ảnh Tiếng Anh (Retina @3x)

### 01. Home &amp; Hero (5 assets)

| English Node Title | Exported `@3x` File (`images/retina-3x/`) | Source File (`images/`) | Max CSS Size | Retina `@3x` Size |
| :--- | :--- | :--- | :--- | :--- |
| 01 · Home — Hero Steel Coils | `01_home_hero_steel_coils.jpg` | `hero_steel_coils.jpg` | `640x360` | **`2752x1536`** |
| 01 · Home — Editorial Coils Showcase | `01_home_editorial_coils.jpg` | `editorial_home_coils.jpg` | `640x1024` | **`2294x3072`** |
| 01 · Home — Macro H-Beam Joint | `01_home_macro_steel_joint.jpg` | `macro_steel_joint.jpg` | `425x681` | **`2048x2048`** |
| 01 · Home — Macro Rebar Bundle | `01_home_macro_rebar_bundle.jpg` | `macro_rebar_bundle.jpg` | `211x339` | **`1536x1536`** |
| 01 · Home — Macro Cold-Rolled Coils | `01_home_macro_steel_coils.jpg` | `macro_steel_coils.jpg` | `211x339` | **`1536x1536`** |

### 02. About &amp; Heritage (7 assets)

| English Node Title | Exported `@3x` File (`images/retina-3x/`) | Source File (`images/`) | Max CSS Size | Retina `@3x` Size |
| :--- | :--- | :--- | :--- | :--- |
| 02 · About — 2006 Founding Plant | `02_about_slide_01_founding_2006.jpg` | `about_slide_01_founding.jpg` | `640x1024` | **`2294x3072`** |
| 02 · About — Integrated Steel Complex | `02_about_slide_02_integrated_complex.jpg` | `about_slide_02_complex.jpg` | `640x1024` | **`2294x3072`** |
| 02 · About — Global Export Certification | `02_about_slide_03_export_certification.jpg` | `about_slide_03_export_cert.jpg` | `640x1024` | **`2294x3072`** |
| 02 · About — Branded Structural Steel | `02_about_slide_04_branded_steel.jpg` | `about_slide_04_branded_steel.jpg` | `640x1024` | **`2294x3072`** |
| 02 · About — Green Steel &amp; ESG Certs | `02_about_slide_05_green_steel_esg.jpg` | `about_slide_05_green_certs.jpg` | `640x1024` | **`2880x2150`** |
| 02 · About — Editorial Structural Beams | `02_about_editorial_structural_beams.jpg` | `editorial_about_beams.jpg` | `425x339` | **`2294x3072`** |
| 02 · About — Structural Beams Yard | `02_about_structural_beams_yard.jpg` | `steel_about_beams.jpg` | `370x340` | **`2294x3072`** |

### 03. Products Catalog (18 assets)

| English Node Title | Exported `@3x` File (`images/retina-3x/`) | Source File (`images/`) | Max CSS Size | Retina `@3x` Size |
| :--- | :--- | :--- | :--- | :--- |
| 03 · Products — HRC Coils Main | `03_prod_hrc_coils_main.jpg` | `steel_home_coils.jpg` | `370x340` | **`2294x3072`** |
| 03 · Products — HRC Coil Edge Detail | `03_prod_hrc_coil_edge.jpg` | `prod_hrc_edge.jpg` | `270x180` | **`2880x2150`** |
| 03 · Products — Rebar Editorial | `03_prod_rebar_editorial.jpg` | `editorial_prod_rebar.jpg` | `640x1024` | **`2294x3072`** |
| 03 · Products — Rebar Bundle Stack | `03_prod_rebar_bundle_stack.jpg` | `steel_prod_rebar.jpg` | `370x340` | **`2294x3072`** |
| 03 · Products — Rebar Rib Detail | `03_prod_rebar_rib_detail.jpg` | `prod_rebar_detail.jpg` | `270x180` | **`2880x2150`** |
| 03 · Products — Rebar Welded Mesh | `03_prod_rebar_welded_mesh.jpg` | `prod_rebar_mesh.jpg` | `270x180` | **`2880x2150`** |
| 03 · Products — Rebar Storage Yard | `03_prod_rebar_storage_yard.jpg` | `prod_rebar_yard.jpg` | `270x180` | **`2880x2150`** |
| 03 · Products — Galvanized Editorial | `03_prod_galvanized_editorial.jpg` | `editorial_prod_galvanized.jpg` | `640x1024` | **`2294x3072`** |
| 03 · Products — Galvanized Steel Coils | `03_prod_galvanized_coils.jpg` | `steel_prod_galvanized.jpg` | `370x340` | **`2294x3072`** |
| 03 · Products — Zinc Spangle Texture | `03_prod_galvanized_zinc_spangle.jpg` | `prod_galvanized_spangle.jpg` | `270x180` | **`2880x2150`** |
| 03 · Products — Galvanized Sheets | `03_prod_galvanized_corrugated_sheets.jpg` | `prod_galvanized_sheets.jpg` | `270x180` | **`2880x2150`** |
| 03 · Products — Roofing Profile | `03_prod_galvanized_roofing_profile.jpg` | `prod_galvanized_roof.jpg` | `270x180` | **`2880x2150`** |
| 03 · Products — Galvanized C-Purlin | `03_prod_galvanized_c_purlin.jpg` | `prod_galvanized_purlin.jpg` | `270x180` | **`2880x2150`** |
| 03 · Products — Steel Pipe Stacks | `03_prod_pipe_steel_stacks.jpg` | `prod_pipe_stacks.jpg` | `270x180` | **`2880x2150`** |
| 03 · Products — Pipe Seam Macro | `03_prod_pipe_weld_macro.jpg` | `prod_pipe_macro.jpg` | `270x180` | **`2880x2150`** |
| 03 · Products — Square Hollow Section | `03_prod_pipe_hollow_square.jpg` | `prod_pipe_square.jpg` | `270x180` | **`2880x2150`** |
| 03 · Products — Spiral Welded Pipe | `03_prod_pipe_spiral_welded.jpg` | `prod_pipe_spiral.jpg` | `270x180` | **`2880x2150`** |
| 03 · Products — Industrial Pipe Flange | `03_prod_pipe_industrial_flange.jpg` | `prod_pipe_flange.jpg` | `270x180` | **`2880x2150`** |

### 04. Capabilities &amp; Beats (10 assets)

| English Node Title | Exported `@3x` File (`images/retina-3x/`) | Source File (`images/`) | Max CSS Size | Retina `@3x` Size |
| :--- | :--- | :--- | :--- | :--- |
| 04 · Capabilities — Danieli EAF Furnace | `04_cap_danieli_eaf_furnace.jpg` | `cap_danieli_eaf.jpg` | `370x765` | **`2294x3072`** |
| 04 · Capabilities — SMS Hot Rolling Mill | `04_cap_sms_hot_rolling_mill.jpg` | `cap_sms_rolling.jpg` | `370x765` | **`2294x3072`** |
| 04 · Capabilities — NOF Coating Line | `04_cap_nof_continuous_coating.jpg` | `cap_nof_coating.jpg` | `370x765` | **`2294x3072`** |
| 04 · Capabilities — NDT Quality Lab | `04_cap_ndt_quality_lab.jpg` | `cap_ndt_lab.jpg` | `370x765` | **`2294x3072`** |
| 04 · Capabilities — Editorial Rolling Mill | `04_cap_editorial_rolling_mill.jpg` | `editorial_cap_mill.jpg` | `270x340` | **`2294x3072`** |
| 04 · Beat 01 — Electric Arc Smelting | `04_beat_01_electric_smelting.jpg` | `beat_01_smelting.jpg` | `270x340` | **`2752x1536`** |
| 04 · Beat 02 — Hot Coil Production | `04_beat_02_hot_coil_line.jpg` | `beat_02_coils.jpg` | `270x340` | **`2752x1536`** |
| 04 · Beat 03 — Heavy Beam Mill | `04_beat_03_heavy_beam_mill.jpg` | `beat_03_beams.jpg` | `270x340` | **`2752x1536`** |
| 04 · Beat 04 — Deepwater Export Port | `04_beat_04_deepwater_export_port.jpg` | `beat_04_port.jpg` | `270x340` | **`2752x1536`** |
| 04 · Capabilities — Bridge Frame Proof | `04_cap_proof_bridge_frame.jpg` | `proof_bridge_frame.jpg` | `270x180` | **`2880x2150`** |

### 05. Featured Projects (40 assets)

| English Node Title | Exported `@3x` File (`images/retina-3x/`) | Source File (`images/`) | Max CSS Size | Retina `@3x` Size |
| :--- | :--- | :--- | :--- | :--- |
| 05 · Project 01 — My Thuan 2 Bridge | `05_proj_01_my_thuan_2_bridge.jpg` | `editorial_proj_bridge.jpg` | `640x716` | **`2294x3072`** |
| 05 · My Thuan 2 — Detail 1 | `05_proj_01_my_thuan_detail_1.jpg` | `proj_mt2_d1.jpg` | `157x304` | **`1536x1536`** |
| 05 · My Thuan 2 — Detail 2 | `05_proj_01_my_thuan_detail_2.jpg` | `proj_mt2_d2.jpg` | `157x304` | **`1536x1536`** |
| 05 · My Thuan 2 — Detail 3 | `05_proj_01_my_thuan_detail_3.jpg` | `proj_mt2_d3.jpg` | `157x304` | **`1536x1536`** |
| 05 · My Thuan 2 — Detail 4 | `05_proj_01_my_thuan_detail_4.jpg` | `proj_mt2_d4.jpg` | `157x304` | **`1536x1536`** |
| 05 · Project 02 — North-South Viaduct | `05_proj_02_highway_viaduct.jpg` | `proj_highway_viaduct.jpg` | `640x716` | **`2752x1536`** |
| 05 · Highway Viaduct — Detail 1 | `05_proj_02_viaduct_detail_1.jpg` | `proj_ct_d1.jpg` | `157x304` | **`1536x1536`** |
| 05 · Highway Viaduct — Detail 2 | `05_proj_02_viaduct_detail_2.jpg` | `proj_ct_d2.jpg` | `157x304` | **`1536x1536`** |
| 05 · Highway Viaduct — Detail 3 | `05_proj_02_viaduct_detail_3.jpg` | `proj_ct_d3.jpg` | `157x304` | **`1536x1536`** |
| 05 · Highway Viaduct — Detail 4 | `05_proj_02_viaduct_detail_4.jpg` | `proj_ct_d4.jpg` | `157x304` | **`1536x1536`** |
| 05 · Project 03 — Tan Son Nhat T3 | `05_proj_03_airport_terminal_t3.jpg` | `proj_airport_t3.jpg` | `640x716` | **`2752x1536`** |
| 05 · Airport T3 — Detail 1 | `05_proj_03_airport_t3_detail_1.jpg` | `proj_t3_d1.jpg` | `157x304` | **`1536x1536`** |
| 05 · Airport T3 — Detail 2 | `05_proj_03_airport_t3_detail_2.jpg` | `proj_t3_d2.jpg` | `157x304` | **`1536x1536`** |
| 05 · Airport T3 — Detail 3 | `05_proj_03_airport_t3_detail_3.jpg` | `proj_t3_d3.jpg` | `157x304` | **`1536x1536`** |
| 05 · Airport T3 — Detail 4 | `05_proj_03_airport_t3_detail_4.jpg` | `proj_t3_d4.jpg` | `157x304` | **`1536x1536`** |
| 05 · Project 04 — Cai Mep Terminal | `05_proj_04_cai_mep_port.jpg` | `proj_caimep_port.jpg` | `640x716` | **`2752x1536`** |
| 05 · Cai Mep Port — Detail 1 | `05_proj_04_cai_mep_detail_1.jpg` | `proj_cm_d1.jpg` | `157x304` | **`1536x1536`** |
| 05 · Cai Mep Port — Detail 2 | `05_proj_04_cai_mep_detail_2.jpg` | `proj_cm_d2.jpg` | `157x304` | **`1536x1536`** |
| 05 · Cai Mep Port — Detail 3 | `05_proj_04_cai_mep_detail_3.jpg` | `proj_cm_d3.jpg` | `157x304` | **`1536x1536`** |
| 05 · Cai Mep Port — Detail 4 | `05_proj_04_cai_mep_detail_4.jpg` | `proj_cm_d4.jpg` | `157x304` | **`1536x1536`** |
| 05 · Project 05 — Jurong Island SG | `05_proj_05_jurong_singapore.jpg` | `proj_jurong_singapore.jpg` | `640x716` | **`2752x1536`** |
| 05 · Jurong SG — Detail 1 | `05_proj_05_jurong_detail_1.jpg` | `proj_jr_d1.jpg` | `157x304` | **`1536x1536`** |
| 05 · Jurong SG — Detail 2 | `05_proj_05_jurong_detail_2.jpg` | `proj_jr_d2.jpg` | `157x304` | **`1536x1536`** |
| 05 · Jurong SG — Detail 3 | `05_proj_05_jurong_detail_3.jpg` | `proj_jr_d3.jpg` | `157x304` | **`1536x1536`** |
| 05 · Jurong SG — Detail 4 | `05_proj_05_jurong_detail_4.jpg` | `proj_jr_d4.jpg` | `157x304` | **`1536x1536`** |
| 05 · Project 06 — Kyushu Solar Japan | `05_proj_06_japan_solar_park.jpg` | `proj_japan_solar.jpg` | `640x716` | **`2752x1536`** |
| 05 · Kyushu Solar — Detail 1 | `05_proj_06_japan_solar_detail_1.jpg` | `proj_jp_d1.jpg` | `157x304` | **`1536x1536`** |
| 05 · Kyushu Solar — Detail 2 | `05_proj_06_japan_solar_detail_2.jpg` | `proj_jp_d2.jpg` | `157x304` | **`1536x1536`** |
| 05 · Kyushu Solar — Detail 3 | `05_proj_06_japan_solar_detail_3.jpg` | `proj_jp_d3.jpg` | `157x304` | **`1536x1536`** |
| 05 · Kyushu Solar — Detail 4 | `05_proj_06_japan_solar_detail_4.jpg` | `proj_jp_d4.jpg` | `157x304` | **`1536x1536`** |
| 05 · Project 07 — Pilbara LNG Australia | `05_proj_07_australia_lng_plant.jpg` | `proj_lng_australia.jpg` | `640x716` | **`2752x1536`** |
| 05 · Pilbara LNG — Detail 1 | `05_proj_07_australia_lng_detail_1.jpg` | `proj_lng_d1.jpg` | `157x304` | **`1536x1536`** |
| 05 · Pilbara LNG — Detail 2 | `05_proj_07_australia_lng_detail_2.jpg` | `proj_lng_d2.jpg` | `157x304` | **`1536x1536`** |
| 05 · Pilbara LNG — Detail 3 | `05_proj_07_australia_lng_detail_3.jpg` | `proj_lng_d3.jpg` | `157x304` | **`1536x1536`** |
| 05 · Pilbara LNG — Detail 4 | `05_proj_07_australia_lng_detail_4.jpg` | `proj_lng_d4.jpg` | `157x304` | **`1536x1536`** |
| 05 · Project 08 — Rotterdam EU Hub | `05_proj_08_rotterdam_eu_hub.jpg` | `proj_rotterdam_eu.jpg` | `640x716` | **`2752x1536`** |
| 05 · Rotterdam EU — Detail 1 | `05_proj_08_rotterdam_detail_1.jpg` | `proj_rt_d1.jpg` | `157x304` | **`1536x1536`** |
| 05 · Rotterdam EU — Detail 2 | `05_proj_08_rotterdam_detail_2.jpg` | `proj_rt_d2.jpg` | `157x304` | **`1536x1536`** |
| 05 · Rotterdam EU — Detail 3 | `05_proj_08_rotterdam_detail_3.jpg` | `proj_rt_d3.jpg` | `157x304` | **`1536x1536`** |
| 05 · Rotterdam EU — Detail 4 | `05_proj_08_rotterdam_detail_4.jpg` | `proj_rt_d4.jpg` | `157x304` | **`1536x1536`** |

### 06. News &amp; Careers (3 assets)

| English Node Title | Exported `@3x` File (`images/retina-3x/`) | Source File (`images/`) | Max CSS Size | Retina `@3x` Size |
| :--- | :--- | :--- | :--- | :--- |
| 06 · News — Q4 HRC Export Market | `06_news_01_hrc_export_market.jpg` | `news_cover_market.jpg` | `640x1024` | **`2294x3072`** |
| 06 · News — ESG &amp; CBAM Solar Roof | `06_news_02_esg_cbam_solar.jpg` | `news_cover_esg.jpg` | `640x1024` | **`2294x3072`** |
| 06 · News — Engineering Careers | `06_news_03_metallurgy_careers.jpg` | `news_cover_careers.jpg` | `640x1024` | **`2294x3072`** |

### 07. Contact &amp; Facilities (3 assets)

| English Node Title | Exported `@3x` File (`images/retina-3x/`) | Source File (`images/`) | Max CSS Size | Retina `@3x` Size |
| :--- | :--- | :--- | :--- | :--- |
| 07 · Contact — HCMC Headquarters | `07_contact_01_hcmc_headquarters.jpg` | `contact_hcmc_office.jpg` | `640x1024` | **`2880x2150`** |
| 07 · Contact — Steel Complex Plant | `07_contact_02_dung_quat_complex.jpg` | `contact_steel_complex.jpg` | `640x1024` | **`2880x2150`** |
| 07 · Contact — Global Export Port | `07_contact_03_global_export_port.jpg` | `editorial_contact_port.jpg` | `640x1024` | **`2294x3072`** |

