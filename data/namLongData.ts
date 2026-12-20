export type Lang = "vi" | "en";

export interface ChapterMeta {
  id: string;
  idx: number;
  badgeVi: string;
  badgeEn: string;
  navVi: string;
  navEn: string;
  railTitleVi: string;
  railTitleEn: string;
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: "sec-01",
    idx: 0,
    badgeVi: "01 / 07 · TRANG CHỦ",
    badgeEn: "01 / 07 · HOME",
    navVi: "Trang chủ",
    navEn: "Home",
    railTitleVi: "01 — Trang chủ",
    railTitleEn: "01 — Home",
  },
  {
    id: "sec-02",
    idx: 1,
    badgeVi: "02 / 07 · GIỚI THIỆU",
    badgeEn: "02 / 07 · ABOUT US",
    navVi: "Giới thiệu",
    navEn: "About Us",
    railTitleVi: "02 — Giới thiệu",
    railTitleEn: "02 — About Us",
  },
  {
    id: "sec-03",
    idx: 2,
    badgeVi: "03 / 07 · SẢN PHẨM",
    badgeEn: "03 / 07 · PRODUCTS",
    navVi: "Sản phẩm",
    navEn: "Products",
    railTitleVi: "03 — Sản phẩm",
    railTitleEn: "03 — Products",
  },
  {
    id: "sec-04",
    idx: 3,
    badgeVi: "04 / 07 · NĂNG LỰC",
    badgeEn: "04 / 07 · CAPABILITIES",
    navVi: "Năng lực sản xuất",
    navEn: "Capabilities",
    railTitleVi: "04 — Năng lực sản xuất",
    railTitleEn: "04 — Capabilities",
  },
  {
    id: "sec-05",
    idx: 4,
    badgeVi: "05 / 07 · DỰ ÁN",
    badgeEn: "05 / 07 · PROJECTS",
    navVi: "Dự án",
    navEn: "Projects",
    railTitleVi: "05 — Dự án",
    railTitleEn: "05 — Projects",
  },
  {
    id: "sec-06",
    idx: 5,
    badgeVi: "06 / 07 · TIN TỨC",
    badgeEn: "06 / 07 · NEWS",
    navVi: "Tin tức & Tuyển dụng",
    navEn: "News & Careers",
    railTitleVi: "06 — Tin tức & Tuyển dụng",
    railTitleEn: "06 — News & Careers",
  },
  {
    id: "sec-07",
    idx: 6,
    badgeVi: "07 / 07 · LIÊN HỆ",
    badgeEn: "07 / 07 · CONTACT",
    navVi: "Liên hệ",
    navEn: "Contact",
    railTitleVi: "07 — Liên hệ",
    railTitleEn: "07 — Contact",
  },
];

export interface BentoCardData {
  id: string;
  src: string;
  altVi: string;
  altEn: string;
  value: string;
  delay: number;
  interval: number;
  flipDuration: string;
  mobileDelay: number;
  mobileInterval: number;
  mobileFlipDuration: string;
  variant: "surface" | "container";
  colSpanDesktop: string;
  colSpanMobile: string;
  scaleImg?: boolean;
  vi: {
    label: string;
    mobileLabel?: string;
    desc: string;
    mobileDesc?: string;
    ariaLabel: string;
  };
  en: {
    label: string;
    mobileLabel?: string;
    desc: string;
    mobileDesc?: string;
    ariaLabel: string;
  };
}

export const HOME_BENTO_CARDS: BentoCardData[] = [
  {
    id: "card1",
    src: "/images/01_home_macro_h_beam_joint.webp",
    altVi: "Mối nối kết cấu thép hình chữ H Nam Long Steel",
    altEn: "Nam Long Steel H-beam structural steel joint",
    value: "2006",
    delay: 2400,
    interval: 7800,
    flipDuration: "1.25s",
    mobileDelay: 2200,
    mobileInterval: 7500,
    mobileFlipDuration: "1.2s",
    variant: "surface",
    colSpanDesktop: "col-span-2 row-span-2",
    colSpanMobile: "col-span-2 h-24",
    vi: {
      label: "NĂM THÀNH LẬP",
      desc: "Hai thập kỷ tôi luyện thép kết cấu chuẩn quốc tế ASTM, JIS và EN.",
      mobileDesc: "Thép kết cấu chuẩn ASTM, JIS & EN",
      ariaLabel: "Năm thành lập 2006",
    },
    en: {
      label: "ESTABLISHED",
      desc: "Two decades forging structural steel to ASTM, JIS, and EN standards.",
      mobileDesc: "ASTM, JIS & EN structural steel",
      ariaLabel: "Established 2006",
    },
  },
  {
    id: "card2",
    src: "/images/01_home_macro_rebar_bundle.webp",
    altVi: "Cận cảnh thép thanh vằn Nam Long Steel",
    altEn: "Close-up of Nam Long Steel deformed rebar bundle",
    value: "2.4M",
    delay: 4200,
    interval: 6400,
    flipDuration: "1.05s",
    mobileDelay: 3800,
    mobileInterval: 6300,
    mobileFlipDuration: "1.05s",
    variant: "container",
    colSpanDesktop: "col-span-1 row-span-1",
    colSpanMobile: "col-span-1 h-20",
    vi: {
      label: "TẤN / NĂM",
      desc: "Công suất luyện phôi & cán thép",
      mobileDesc: "Công suất luyện & cán",
      ariaLabel: "Công suất 2.4 triệu tấn mỗi năm",
    },
    en: {
      label: "TONS / YEAR",
      desc: "Smelting & rolling capacity",
      mobileDesc: "Smelting & rolling",
      ariaLabel: "2.4 million tons per year capacity",
    },
  },
  {
    id: "card3",
    src: "/images/01_home_macro_cold_rolled_coils.webp",
    altVi: "Cận cảnh cuộn thép cán nguội Nam Long Steel",
    altEn: "Close-up of Nam Long Steel cold-rolled steel coils",
    value: "50K",
    delay: 1500,
    interval: 8600,
    flipDuration: "1.35s",
    mobileDelay: 1600,
    mobileInterval: 8400,
    mobileFlipDuration: "1.35s",
    variant: "surface",
    colSpanDesktop: "col-span-1 row-span-1",
    colSpanMobile: "col-span-1 h-20",
    vi: {
      label: "DWT CẢNG BIỂN",
      desc: "Cầu cảng xuất khẩu trực tiếp",
      mobileDesc: "Cầu cảng xuất khẩu",
      ariaLabel: "Cảng nước sâu 50K DWT",
    },
    en: {
      label: "DWT DEEP-SEA PORT",
      desc: "Direct export berth",
      mobileDesc: "Direct export berth",
      ariaLabel: "50K DWT deep-sea port",
    },
  },
  {
    id: "card4",
    src: "/images/04_capabilities_bridge_frame_proof.webp",
    altVi: "Mối nối khung thép hình công trình trọng điểm",
    altEn: "Structural steel bridge frame for landmark projects",
    value: "320+",
    delay: 5600,
    interval: 7200,
    flipDuration: "1.18s",
    mobileDelay: 5200,
    mobileInterval: 7200,
    mobileFlipDuration: "1.18s",
    variant: "container",
    colSpanDesktop: "col-span-2 row-span-1",
    colSpanMobile: "col-span-1 h-20",
    scaleImg: true,
    vi: {
      label: "CÔNG TRÌNH TRỌNG ĐIỂM",
      mobileLabel: "CÔNG TRÌNH",
      desc: "Cầu vượt, cao tốc, cảng biển và tổ hợp công nghiệp trên toàn quốc.",
      mobileDesc: "Dự án trọng điểm",
      ariaLabel: "Hơn 320 công trình trọng điểm",
    },
    en: {
      label: "LANDMARK PROJECTS",
      mobileLabel: "PROJECTS",
      desc: "Bridges, expressways, seaports, and industrial complexes nationwide.",
      mobileDesc: "Landmark projects",
      ariaLabel: "Over 320 landmark projects",
    },
  },
  {
    id: "card5",
    src: "/images/01_home_hero_steel_coils.webp",
    altVi: "Cuộn thép công nghiệp và tôn mạ kẽm Nam Long Steel",
    altEn: "Nam Long Steel industrial steel coils",
    value: "15+",
    delay: 3100,
    interval: 9100,
    flipDuration: "1.42s",
    mobileDelay: 3100,
    mobileInterval: 9100,
    mobileFlipDuration: "1.42s",
    variant: "surface",
    colSpanDesktop: "col-span-1 row-span-1",
    colSpanMobile: "col-span-1 h-20",
    vi: {
      label: "QUỐC GIA",
      desc: "Thị trường xuất khẩu",
      ariaLabel: "Hơn 15 quốc gia xuất khẩu",
    },
    en: {
      label: "COUNTRIES",
      desc: "Export markets",
      ariaLabel: "Over 15 export countries",
    },
  },
];

export interface AboutSlide {
  src: string;
  altVi: string;
  altEn: string;
  tagVi: string;
  tagEn: string;
  captionVi: string;
  captionEn: string;
}

export const ABOUT_SLIDES: AboutSlide[] = [
  {
    src: "/images/02_about_2006_founding_plant.webp",
    altVi: "Nhà máy Nam Long Steel ngày đầu thành lập năm 2006",
    altEn: "Nam Long Steel founding plant in 2006",
    tagVi: "2006 · KHỞI NGUỒN",
    tagEn: "2006 · FOUNDATION",
    captionVi: "Nhà máy đầu tiên · Bà Rịa – Vũng Tàu",
    captionEn: "First plant · Ba Ria – Vung Tau",
  },
  {
    src: "/images/02_about_integrated_steel_complex.webp",
    altVi: "Vận hành khu liên hợp luyện cán thép Dung Quất",
    altEn: "Dung Quat integrated steel complex operations",
    tagVi: "2016 · KHU LIÊN HỢP",
    tagEn: "2016 · INTEGRATED MILL",
    captionVi: "Tổ hợp luyện cán thép Dung Quất",
    captionEn: "Dung Quat integrated steel complex",
  },
  {
    src: "/images/02_about_global_export_certification.webp",
    altVi: "Ký kết hợp tác xuất khẩu và chứng nhận chất lượng quốc tế",
    altEn: "Global export partnerships and quality certifications",
    tagVi: "QUỐC TẾ · ASTM / JIS / EN",
    tagEn: "GLOBAL · ASTM / JIS / EN",
    captionVi: "Ký kết xuất khẩu & chứng nhận chuẩn mực",
    captionEn: "Export signings & quality certifications",
  },
  {
    src: "/images/02_about_branded_structural_steel.webp",
    altVi: "Sản phẩm thép kết cấu mang dấu ấn thương hiệu Nam Long Steel",
    altEn: "Structural steel stamped Nam Long Steel",
    tagVi: "THƯƠNG HIỆU · NAM LONG STEEL",
    tagEn: "BRAND · NAM LONG STEEL",
    captionVi: "Thép kết cấu mang dấu ấn Nam Long Steel",
    captionEn: "Structural steel stamped Nam Long Steel",
  },
  {
    src: "/images/02_about_green_steel_esg_certs.webp",
    altVi: "Hệ thống chứng chỉ chất lượng quốc tế và chứng nhận phát thải xanh của Nam Long Steel",
    altEn: "Nam Long Steel international quality and green steel ESG certificates",
    tagVi: "CHỨNG CHỈ · PHÁT THẢI XANH",
    tagEn: "GREEN STEEL · CERTIFICATIONS",
    captionVi: "ISO 14064-1 · EPD · EU CBAM · ASTM / JIS / EN",
    captionEn: "ISO 14064-1 · EPD · EU CBAM · ASTM / JIS / EN",
  },
];

export interface ProductItem {
  id: string;
  code: string;
  shortSpec: string;
  rfqCategoryIdx: number;
  vi: {
    title: string;
    desc: string;
    standards: string;
    dimensions: string;
    applications: string;
  };
  en: {
    title: string;
    desc: string;
    standards: string;
    dimensions: string;
    applications: string;
  };
  images: {
    src: string;
    tagVi: string;
    tagEn: string;
  }[];
}

export const PRODUCTS: ProductItem[] = [
  {
    id: "hrc",
    code: "NV-01 · HRC",
    shortSpec: "SS400 / SAE 1006",
    rfqCategoryIdx: 1,
    vi: {
      title: "Thép cuộn cán nóng (HRC)",
      desc: "Sản xuất trên dây chuyền cán liên tục công nghệ lò thổi BOF, kiểm soát cơ tính đồng nhất cho kết cấu hàn và công nghiệp chế tạo.",
      standards: "JIS G3101 SS400 · SAE 1006",
      dimensions: "1.2 – 16.0 mm · Khổ 900 – 1.550 mm",
      applications: "Đóng tàu, ống thép, kết cấu thép nặng",
    },
    en: {
      title: "Hot-Rolled Coil (HRC)",
      desc: "Produced on continuous BOF hot-strip lines with uniform mechanical properties for welded structures and heavy manufacturing.",
      standards: "JIS G3101 SS400 · SAE 1006",
      dimensions: "1.2 – 16.0 mm · Width 900 – 1,550 mm",
      applications: "Shipbuilding, welded pipes, heavy structures",
    },
    images: [
      {
        src: "/images/01_home_editorial_coils_showcase.webp",
        tagVi: "HRC · CUỘN CÁN NÓNG",
        tagEn: "HRC · HOT ROLLED COIL",
      },
      {
        src: "/images/01_home_macro_cold_rolled_coils.webp",
        tagVi: "HRC · BỀ MẶT CÁN NÓNG",
        tagEn: "HRC · MILL SURFACE",
      },
      {
        src: "/images/01_home_hero_steel_coils.webp",
        tagVi: "HRC · KHO THÉP CUỘN",
        tagEn: "HRC · COIL LOGISTICS",
      },
      {
        src: "/images/03_products_hrc_coils_main.webp",
        tagVi: "HRC · TIÊU CHUẨN SS400",
        tagEn: "HRC · SS400 GRADE",
      },
      {
        src: "/images/04_beat_02_hot_coil_production.webp",
        tagVi: "HRC · DÂY CHUYỀN CÁN",
        tagEn: "HRC · STRIP MILL",
      },
      {
        src: "/images/03_products_hrc_coil_edge_detail.webp",
        tagVi: "HRC · MÉP CUỘN CHÍNH XÁC",
        tagEn: "HRC · PRECISION EDGE",
      },
    ],
  },
  {
    id: "rebar",
    code: "NV-02 · REBAR",
    shortSpec: "CB400V / CB500V",
    rfqCategoryIdx: 2,
    vi: {
      title: "Thép thanh vằn xây dựng",
      desc: "Độ bền kéo vượt trội và khả năng chịu uốn dẻo cao, đáp ứng tiêu chuẩn địa chấn cho cao ốc, cầu dây văng và hạ tầng trọng điểm.",
      standards: "TCVN 1651-2 · ASTM A615 · BS 4449",
      dimensions: "D10 – D40 mm · Chiều dài 11,7 m",
      applications: "Cầu vượt, cao ốc, hạ tầng giao thông",
    },
    en: {
      title: "Deformed Construction Rebar",
      desc: "High tensile strength and seismic ductility engineered for high-rise cores, cable-stayed bridges, and civil infrastructure.",
      standards: "TCVN 1651-2 · ASTM A615 · BS 4449",
      dimensions: "D10 – D40 mm · Length 11.7 m",
      applications: "Bridges, high-rise towers, transit hubs",
    },
    images: [
      {
        src: "/images/03_products_rebar_editorial.webp",
        tagVi: "REBAR · CB400V / CB500V",
        tagEn: "REBAR · CB400V / CB500V",
      },
      {
        src: "/images/01_home_macro_rebar_bundle.webp",
        tagVi: "REBAR · BÓ THÉP THANH VẰN",
        tagEn: "REBAR · RIBBED BUNDLES",
      },
      {
        src: "/images/03_products_rebar_bundle_stack.webp",
        tagVi: "REBAR · KẾT CẤU CẦU ĐƯỜNG",
        tagEn: "REBAR · INFRASTRUCTURE",
      },
      {
        src: "/images/03_products_rebar_rib_detail.webp",
        tagVi: "REBAR · ĐỘ BÁM DÍNH CAO",
        tagEn: "REBAR · HIGH BOND",
      },
      {
        src: "/images/03_products_rebar_welded_mesh.webp",
        tagVi: "REBAR · LƯỚI CỐT THÉP",
        tagEn: "REBAR · REINFORCEMENT GRID",
      },
      {
        src: "/images/03_products_rebar_storage_yard.webp",
        tagVi: "REBAR · BÃI XUẤT HÀNG",
        tagEn: "REBAR · LOGISTICS YARD",
      },
    ],
  },
  {
    id: "beams",
    code: "NV-03 · BEAMS",
    shortSpec: "ASTM A992 / SM490",
    rfqCategoryIdx: 0,
    vi: {
      title: "Thép hình chữ H, I, U, V",
      desc: "Thép kết cấu tiết diện lớn cán nóng chính xác, tối ưu khả năng chịu tải uốn và ổn định khung nhà xưởng nhịp lớn.",
      standards: "ASTM A992 · JIS G3106 SM490 · EN 10025",
      dimensions: "H100 – H900 · Chiều dài 6 – 12 m",
      applications: "Nhà xưởng công nghiệp, cầu thép, giàn khoan",
    },
    en: {
      title: "Structural H, I, U, V Beams",
      desc: "Precision hot-rolled wide-flange structural sections built for long-span industrial frames and heavy load-bearing bridges.",
      standards: "ASTM A992 · JIS G3106 SM490 · EN 10025",
      dimensions: "H100 – H900 · Length 6 – 12 m",
      applications: "Industrial plants, steel bridges, offshore",
    },
    images: [
      {
        src: "/images/02_about_editorial_structural_beams.webp",
        tagVi: "BEAMS · THÉP HÌNH H / I",
        tagEn: "BEAMS · H / I SECTIONS",
      },
      {
        src: "/images/01_home_macro_h_beam_joint.webp",
        tagVi: "BEAMS · LIÊN KẾT KẾT CẤU",
        tagEn: "BEAMS · STRUCTURAL JOINT",
      },
      {
        src: "/images/04_beat_03_heavy_beam_mill.webp",
        tagVi: "BEAMS · KHUNG THÉP NHỊP LỚN",
        tagEn: "BEAMS · LONG-SPAN FRAME",
      },
      {
        src: "/images/02_about_branded_structural_steel.webp",
        tagVi: "BEAMS · DẤU ẤN NAM LONG",
        tagEn: "BEAMS · NAM LONG STAMP",
      },
      {
        src: "/images/02_about_structural_beams_yard.webp",
        tagVi: "BEAMS · TIẾT DIỆN CHỊU LỰC",
        tagEn: "BEAMS · HEAVY FLANGE",
      },
      {
        src: "/images/04_capabilities_bridge_frame_proof.webp",
        tagVi: "BEAMS · KẾT CẤU CẦU THÉP",
        tagEn: "BEAMS · BRIDGE GIRDER",
      },
    ],
  },
  {
    id: "galvanized",
    code: "NV-04 · COATED",
    shortSpec: "Z275 / AZ150",
    rfqCategoryIdx: 3,
    vi: {
      title: "Tôn mạ kẽm & hợp kim nhôm kẽm",
      desc: "Công nghệ mạ nhúng nóng liên tục NOF chống ăn mòn vượt trội trong môi trường biển và khí hậu nhiệt đới khắc nghiệt.",
      standards: "JIS G3302 · ASTM A653 · AS 1397",
      dimensions: "0.25 – 3.2 mm · Lớp mạ Z120 – Z275",
      applications: "Lợp mái công nghiệp, xà gồ, vỏ thiết bị",
    },
    en: {
      title: "Galvanized & Al-Zn Coated Steel",
      desc: "Continuous NOF hot-dip metallic coating engineered for superior corrosion resistance in coastal and tropical environments.",
      standards: "JIS G3302 · ASTM A653 · AS 1397",
      dimensions: "0.25 – 3.2 mm · Coating Z120 – Z275",
      applications: "Industrial roofing, purlins, HVAC & panels",
    },
    images: [
      {
        src: "/images/03_products_galvanized_editorial.webp",
        tagVi: "COATED · TÔN MẠ Z275",
        tagEn: "COATED · Z275 GALVANIZED",
      },
      {
        src: "/images/03_products_galvanized_steel_coils.webp",
        tagVi: "COATED · HỢP KIM AZ150",
        tagEn: "COATED · AZ150 AL-ZN",
      },
      {
        src: "/images/03_products_zinc_spangle_texture.webp",
        tagVi: "COATED · BỀ MẶT BÔNG KẼM",
        tagEn: "COATED · SPANGLE FINISH",
      },
      {
        src: "/images/03_products_galvanized_sheets.webp",
        tagVi: "COATED · CUỘN XẺ BĂNG",
        tagEn: "COATED · PRECISION SLIT",
      },
      {
        src: "/images/03_products_roofing_profile.webp",
        tagVi: "COATED · TÔN LỢP SEAMLOCK",
        tagEn: "COATED · STANDING SEAM",
      },
      {
        src: "/images/03_products_galvanized_c_purlin.webp",
        tagVi: "COATED · XÀ GỒ MẠ KẼM",
        tagEn: "COATED · Z-PURLIN PROFILE",
      },
    ],
  },
  {
    id: "pipes",
    code: "NV-05 · PIPES",
    shortSpec: "API 5L / ASTM A53",
    rfqCategoryIdx: 3,
    vi: {
      title: "Ống thép hàn công nghiệp",
      desc: "Ống thép hàn cao tần ERW và hàn xoắn SAW kiểm tra siêu âm 100% mối hàn, chịu áp lực cao cho dẫn dầu khí và kết cấu.",
      standards: "API 5L · ASTM A53 · ASTM A500",
      dimensions: "Ø21.3 – Ø1.219 mm · Độ dày 1.8 – 22 mm",
      applications: "Đường ống dẫn áp lực, cọc ống, giàn không gian",
    },
    en: {
      title: "Industrial Welded Steel Pipes",
      desc: "High-frequency ERW and spiral SAW welded pipes with 100% ultrasonic seam inspection for high-pressure fluid and structural lines.",
      standards: "API 5L · ASTM A53 · ASTM A500",
      dimensions: "OD 21.3 – 1,219 mm · Wall 1.8 – 22 mm",
      applications: "Pressure pipelines, piling, space frames",
    },
    images: [
      {
        src: "/images/03_products_steel_pipe_stacks.webp",
        tagVi: "PIPES · ỐNG HÀN ĐƯỜNG KÍNH LỚN",
        tagEn: "PIPES · LARGE DIAMETER",
      },
      {
        src: "/images/03_products_pipe_seam_macro.webp",
        tagVi: "PIPES · ĐẦU VÁT TIÊU CHUẨN API",
        tagEn: "PIPES · API BEVELED ENDS",
      },
      {
        src: "/images/03_products_square_hollow_section.webp",
        tagVi: "PIPES · ỐNG HỘP KẾT CẤU",
        tagEn: "PIPES · HOLLOW SECTIONS",
      },
      {
        src: "/images/04_capabilities_editorial_rolling_mill.webp",
        tagVi: "PIPES · KIỂM ĐỊNH SIÊU ÂM",
        tagEn: "PIPES · ULTRASONIC NDT",
      },
      {
        src: "/images/03_products_spiral_welded_pipe.webp",
        tagVi: "PIPES · ỐNG HÀN XOẮN SAW",
        tagEn: "PIPES · SPIRAL SAW PIPE",
      },
      {
        src: "/images/03_products_industrial_pipe_flange.webp",
        tagVi: "PIPES · MẶT BÍCH ÁP LỰC",
        tagEn: "PIPES · PRESSURE FLANGE",
      },
    ],
  },
];

export interface CapabilityItem {
  id: string;
  specLabel: string;
  heroImg: string;
  metricBg: string;
  t1Img: string;
  t3Img: string;
  t4Img: string;
  t5Img: string;
  vi: {
    title: string;
    heroBadge: string;
    metricEyebrow: string;
    metricVal: string;
    metricLbl: string;
    t1Tag: string;
    t3Tag: string;
    t4Tag: string;
    t5Tag: string;
  };
  en: {
    title: string;
    heroBadge: string;
    metricEyebrow: string;
    metricVal: string;
    metricLbl: string;
    t1Tag: string;
    t3Tag: string;
    t4Tag: string;
    t5Tag: string;
  };
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: "danieli",
    specLabel: "EAF · 3.8M MT/NĂM",
    heroImg: "/images/04_capabilities_danieli_eaf_furnace.webp",
    metricBg: "/images/04_capabilities_editorial_rolling_mill.webp",
    t1Img: "/images/04_beat_01_electric_arc_smelting.webp",
    t3Img: "/images/03_products_rebar_editorial.webp",
    t4Img: "/images/01_home_editorial_coils_showcase.webp",
    t5Img: "/images/02_about_editorial_structural_beams.webp",
    vi: {
      title: "Lò điện hồ quang Danieli (Ý)",
      heroBadge: "DANIELI (Ý) · LÒ ĐIỆN HỒ QUANG EAF",
      metricEyebrow: "SẢN LƯỢNG",
      metricVal: "3.8M MT",
      metricLbl: "Phôi & thép cán/năm",
      t1Tag: "PHÔI THÉP BOF/EAF",
      t3Tag: "THÉP THANH CB500V",
      t4Tag: "CUỘN HRC · SS400",
      t5Tag: "THÉP HÌNH H · A992",
    },
    en: {
      title: "Danieli Electric Arc Furnace (Italy)",
      heroBadge: "DANIELI (ITALY) · EAF STEELMAKING",
      metricEyebrow: "CAPACITY",
      metricVal: "3.8M MT",
      metricLbl: "Billets & rolled steel/yr",
      t1Tag: "BOF/EAF BILLETS",
      t3Tag: "REBAR CB500V",
      t4Tag: "HRC COIL · SS400",
      t5Tag: "H-BEAMS · ASTM A992",
    },
  },
  {
    id: "sms",
    specLabel: "6 GIÁ CÁN · ±0.05 MM",
    heroImg: "/images/04_capabilities_sms_hot_rolling_mill.webp",
    metricBg: "/images/01_home_hero_steel_coils.webp",
    t1Img: "/images/01_home_macro_cold_rolled_coils.webp",
    t3Img: "/images/03_products_hrc_coil_edge_detail.webp",
    t4Img: "/images/02_about_structural_beams_yard.webp",
    t5Img: "/images/01_home_macro_h_beam_joint.webp",
    vi: {
      title: "Dây chuyền cán nóng SMS (Đức)",
      heroBadge: "SMS GROUP (ĐỨC) · CÁN LIÊN TỤC 6 GIÁ",
      metricEyebrow: "ĐỘ CHÍNH XÁC",
      metricVal: "±0.05 mm",
      metricLbl: "Dung sai độ dày laser",
      t1Tag: "BỀ MẶT CÁN NÓNG",
      t3Tag: "MÉP CUỘN CHÍNH XÁC",
      t4Tag: "TIẾT DIỆN CHỊU LỰC",
      t5Tag: "LIÊN KẾT KẾT CẤU",
    },
    en: {
      title: "SMS 6-Stand Hot Rolling Mill (Germany)",
      heroBadge: "SMS GROUP (GERMANY) · 6-STAND MILL",
      metricEyebrow: "PRECISION",
      metricVal: "±0.05 mm",
      metricLbl: "Laser gauge tolerance",
      t1Tag: "HOT ROLLED SURFACE",
      t3Tag: "PRECISION COIL EDGE",
      t4Tag: "HEAVY FLANGE BEAM",
      t5Tag: "STRUCTURAL JOINT",
    },
  },
  {
    id: "nof",
    specLabel: "Z275 / AZ150",
    heroImg: "/images/04_capabilities_nof_coating_line.webp",
    metricBg: "/images/03_products_galvanized_sheets.webp",
    t1Img: "/images/03_products_galvanized_editorial.webp",
    t3Img: "/images/03_products_zinc_spangle_texture.webp",
    t4Img: "/images/03_products_roofing_profile.webp",
    t5Img: "/images/03_products_galvanized_c_purlin.webp",
    vi: {
      title: "Dây chuyền mạ nhúng nóng NOF (Nhật)",
      heroBadge: "NOF (NHẬT BẢN) · MẠ NHÚNG NÓNG",
      metricEyebrow: "CÔNG SUẤT MẠ",
      metricVal: "1.1M MT",
      metricLbl: "Tôn mạ Z275 & AZ150/năm",
      t1Tag: "TÔN MẠ KẼM Z275",
      t3Tag: "BÔNG KẼM ĐỒNG NHẤT",
      t4Tag: "TÔN LỢP SEAMLOCK",
      t5Tag: "XÀ GỒ CHỮ Z / C",
    },
    en: {
      title: "NOF Continuous Galvanizing Line (Japan)",
      heroBadge: "NOF (JAPAN) · HOT-DIP COATING",
      metricEyebrow: "COATING LINE",
      metricVal: "1.1M MT",
      metricLbl: "Z275 & AZ150 output/yr",
      t1Tag: "Z275 GALVANIZED",
      t3Tag: "UNIFORM SPANGLE",
      t4Tag: "STANDING SEAM ROOF",
      t5Tag: "Z / C PURLIN PROFILES",
    },
  },
  {
    id: "ndt",
    specLabel: "ISO 17025 · 50,000 DWT",
    heroImg: "/images/04_capabilities_ndt_quality_lab.webp",
    metricBg: "/images/03_products_steel_pipe_stacks.webp",
    t1Img: "/images/03_products_pipe_seam_macro.webp",
    t3Img: "/images/03_products_spiral_welded_pipe.webp",
    t4Img: "/images/07_contact_global_export_port.webp",
    t5Img: "/images/04_beat_04_deepwater_export_port.webp",
    vi: {
      title: "Kiểm định NDT & Cảng nước sâu",
      heroBadge: "ISO 17025 · CẢNG NƯỚC SÂU 50,000 DWT",
      metricEyebrow: "KIỂM ĐỊNH",
      metricVal: "100% NDT",
      metricLbl: "Siêu âm mối hàn & quang phổ",
      t1Tag: "ĐẦU VÁT CHUẨN API",
      t3Tag: "ỐNG HÀN XOẮN SAW",
      t4Tag: "CẦU CẢNG XUẤT KHẨU",
      t5Tag: "TÀU 50,000 DWT",
    },
    en: {
      title: "NDT Lab & Deep-Water Port",
      heroBadge: "ISO 17025 · 50,000 DWT DEEP PORT",
      metricEyebrow: "INSPECTION",
      metricVal: "100% NDT",
      metricLbl: "Ultrasonic & spectrometer",
      t1Tag: "API BEVELED ENDS",
      t3Tag: "SPIRAL SAW PIPES",
      t4Tag: "EXPORT BERTH",
      t5Tag: "50,000 DWT VESSELS",
    },
  },
];

export interface ProjectDetailTile {
  img: string;
  viTag: string;
  enTag: string;
}

export interface ProjectItem {
  id: string;
  tonnage: string;
  heroImg: string;
  details: [ProjectDetailTile, ProjectDetailTile, ProjectDetailTile, ProjectDetailTile];
  vi: {
    name: string;
    scope: string;
    badge: string;
  };
  en: {
    name: string;
    scope: string;
    badge: string;
  };
}

export const PROJECTS: Record<"domestic" | "international", ProjectItem[]> = {
  domestic: [
    {
      id: "mythuan2",
      tonnage: "42,000 MT",
      heroImg: "/images/05_project_01_my_thuan_2_bridge.webp",
      details: [
        { img: "/images/05_my_thuan_2_detail_1.webp", viTag: "LIÊN KẾT THÉP HÌNH", enTag: "BEAM JOINT PLATES" },
        { img: "/images/05_my_thuan_2_detail_2.webp", viTag: "THÉP THANH CB500V", enTag: "CB500V REBAR" },
        { img: "/images/05_my_thuan_2_detail_3.webp", viTag: "LỒNG THÉP TRỤ THÁP", enTag: "PYLON REBAR CAGE" },
        { img: "/images/05_my_thuan_2_detail_4.webp", viTag: "DẦM CHỦ NHỊP LỚN", enTag: "MAIN SPAN GIRDER" },
      ],
      vi: {
        name: "Cầu dây văng Mỹ Thuận 2",
        scope: "Thép hình & thanh cường độ cao",
        badge: "CẦU DÂY VĂNG MỸ THUẬN 2 · 42,000 MT",
      },
      en: {
        name: "My Thuan 2 Cable-Stayed Bridge",
        scope: "High-strength beams & rebar",
        badge: "MY THUAN 2 BRIDGE · 42,000 MT",
      },
    },
    {
      id: "caotoc",
      tonnage: "115,000 MT",
      heroImg: "/images/05_project_02_north_south_viaduct.webp",
      details: [
        { img: "/images/05_highway_viaduct_detail_1.webp", viTag: "CỐT THÉP CẦU CẠN", enTag: "VIADUCT REBAR" },
        { img: "/images/05_highway_viaduct_detail_2.webp", viTag: "LỚP MẠ KẼM Z275", enTag: "Z275 ZINC COATING" },
        { img: "/images/05_highway_viaduct_detail_3.webp", viTag: "HỘ LAN MẠ KẼM", enTag: "GALVANIZED GUARDRAIL" },
        { img: "/images/05_highway_viaduct_detail_4.webp", viTag: "BÓ THÉP CƯỜNG ĐỘ CAO", enTag: "HIGH-TENSILE BUNDLES" },
      ],
      vi: {
        name: "Cao tốc Bắc – Nam (Đoạn Đông)",
        scope: "Kết cấu cầu cạn & hộ lan mạ kẽm",
        badge: "CAO TỐC BẮC – NAM · 115,000 MT",
      },
      en: {
        name: "North–South Expressway (East)",
        scope: "Viaduct rebar & galvanized guardrails",
        badge: "NORTH–SOUTH EXPRESSWAY · 115,000 MT",
      },
    },
    {
      id: "nhagat3",
      tonnage: "28,500 MT",
      heroImg: "/images/05_project_03_tan_son_nhat_t3.webp",
      details: [
        { img: "/images/05_airport_t3_detail_1.webp", viTag: "GIÀN KHÔNG GIAN H900", enTag: "H900 SPACE TRUSS" },
        { img: "/images/05_airport_t3_detail_2.webp", viTag: "KẾT CẤU MÁI VƯỢT NHỊP", enTag: "LONG-SPAN ROOF FRAME" },
        { img: "/images/05_airport_t3_detail_3.webp", viTag: "MÁI TÔN SEAMLOCK", enTag: "STANDING SEAM ROOF" },
        { img: "/images/05_airport_t3_detail_4.webp", viTag: "XÀ GỒ MẠ HỢP KIM", enTag: "ALLOY-COATED PURLINS" },
      ],
      vi: {
        name: "Nhà ga T3 Tân Sơn Nhất",
        scope: "Hệ giàn không gian thép H900",
        badge: "NHÀ GA T3 TÂN SƠN NHẤT · 28,500 MT",
      },
      en: {
        name: "Tan Son Nhat Terminal T3",
        scope: "H900 structural space-frame roof",
        badge: "TAN SON NHAT T3 · 28,500 MT",
      },
    },
    {
      id: "caimep",
      tonnage: "19,200 MT",
      heroImg: "/images/05_project_04_cai_mep_terminal.webp",
      details: [
        { img: "/images/05_cai_mep_port_detail_1.webp", viTag: "CỌC ỐNG CẦU CẢNG", enTag: "MARINE PILING PIPES" },
        { img: "/images/05_cai_mep_port_detail_2.webp", viTag: "TÔN MẠ CHỐNG ĂN MÒN", enTag: "CORROSION SHIELD" },
        { img: "/images/05_cai_mep_port_detail_3.webp", viTag: "KHUNG KHO NHỊP LỚN", enTag: "PORT WAREHOUSE BEAMS" },
        { img: "/images/05_cai_mep_port_detail_4.webp", viTag: "MẶT BÍCH ĐƯỜNG ỐNG", enTag: "PORT PIPE FLANGES" },
      ],
      vi: {
        name: "Tổ hợp Logistics Cảng Cái Mép",
        scope: "Nhà xưởng nhịp lớn chống ăn mòn biển",
        badge: "CẢNG CÁI MÉP · 19,200 MT",
      },
      en: {
        name: "Cai Mep Port Logistics Hub",
        scope: "Marine-grade long-span structures",
        badge: "CAI MEP PORT · 19,200 MT",
      },
    },
  ],
  international: [
    {
      id: "jurong",
      tonnage: "36,500 MT",
      heroImg: "/images/05_project_05_jurong_island_sg.webp",
      details: [
        { img: "/images/05_jurong_sg_detail_1.webp", viTag: "ỐNG THÉP CỌC CẢNG", enTag: "WHARF STEEL PILING" },
        { img: "/images/05_jurong_sg_detail_2.webp", viTag: "ĐẦU VÁT CHUẨN API", enTag: "API BEVELED ENDS" },
        { img: "/images/05_jurong_sg_detail_3.webp", viTag: "DẦM CẨU BỜ BIỂN", enTag: "GANTRY CRANE BEAMS" },
        { img: "/images/05_jurong_sg_detail_4.webp", viTag: "XUẤT CẢNG 50K DWT", enTag: "50K DWT EXPORT" },
      ],
      vi: {
        name: "Cầu cảng Jurong – Singapore",
        scope: "Cọc ống thép & kết cấu thép hình",
        badge: "JURONG PORT (SINGAPORE) · 36,500 MT",
      },
      en: {
        name: "Jurong Port Wharf – Singapore",
        scope: "Tubular steel piling & heavy beams",
        badge: "JURONG PORT (SINGAPORE) · 36,500 MT",
      },
    },
    {
      id: "japansolar",
      tonnage: "24,800 MT",
      heroImg: "/images/05_project_06_kyushu_solar_japan.webp",
      details: [
        { img: "/images/05_kyushu_solar_detail_1.webp", viTag: "KHUNG H-BEAM JIS", enTag: "JIS H-BEAM FRAME" },
        { img: "/images/05_kyushu_solar_detail_2.webp", viTag: "LỚP MẠ NHÔM KẼM AZ150", enTag: "AZ150 COATING" },
        { img: "/images/05_kyushu_solar_detail_3.webp", viTag: "MÁI PIN MẶT TRỜI", enTag: "SOLAR ROOF CLADDING" },
        { img: "/images/05_kyushu_solar_detail_4.webp", viTag: "LIÊN KẾT CHỐNG ĐỘNG ĐẤT", enTag: "SEISMIC JOINTS" },
      ],
      vi: {
        name: "Nhà máy Năng lượng – Nhật Bản",
        scope: "Khung thép H-Beam & tôn mạ AZ150",
        badge: "NHÀ MÁY NHẬT BẢN · 24,800 MT",
      },
      en: {
        name: "Clean Energy Gigafactory – Japan",
        scope: "JIS H-Beams & AZ150 coated roofing",
        badge: "ENERGY PLANT (JAPAN) · 24,800 MT",
      },
    },
    {
      id: "lngaus",
      tonnage: "31,200 MT",
      heroImg: "/images/05_project_07_pilbara_lng_australia.webp",
      details: [
        { img: "/images/05_pilbara_lng_detail_1.webp", viTag: "ỐNG HÀN XOẮN SAW", enTag: "SPIRAL SAW PIPES" },
        { img: "/images/05_pilbara_lng_detail_2.webp", viTag: "GIÁ ĐỠ ỐNG CHỊU LẠNH", enTag: "CRYO PIPE RACKS" },
        { img: "/images/05_pilbara_lng_detail_3.webp", viTag: "MỐI HÀN ÁP LỰC CAO", enTag: "HIGH-PRESSURE FLANGES" },
        { img: "/images/05_pilbara_lng_detail_4.webp", viTag: "THÉP TẤM CHỊU ÁP", enTag: "PRESSURE GRADE HRC" },
      ],
      vi: {
        name: "Tổ hợp Khí hóa lỏng LNG – Úc",
        scope: "Ống hàn xoắn API 5L & giá đỡ thép",
        badge: "TỔ HỢP LNG (ÚC) · 31,200 MT",
      },
      en: {
        name: "Coastal LNG Terminal – Australia",
        scope: "API 5L spiral pipes & pipe racks",
        badge: "LNG TERMINAL (AUSTRALIA) · 31,200 MT",
      },
    },
    {
      id: "rotterdam",
      tonnage: "18,400 MT",
      heroImg: "/images/05_project_08_rotterdam_eu_hub.webp",
      details: [
        { img: "/images/05_rotterdam_eu_detail_1.webp", viTag: "CUỘN HRC CHUẨN EN", enTag: "EN-GRADE HRC COILS" },
        { img: "/images/05_rotterdam_eu_detail_2.webp", viTag: "XÀ GỒ MẠ KẼM Z275", enTag: "Z275 ZINC PURLINS" },
        { img: "/images/05_rotterdam_eu_detail_3.webp", viTag: "TẤM BAO CHE CÔNG NGHIỆP", enTag: "GALVANIZED CLADDING" },
        { img: "/images/05_rotterdam_eu_detail_4.webp", viTag: "CHỨNG CHỈ CBAM · EU", enTag: "EU CBAM CERTIFIED" },
      ],
      vi: {
        name: "Trung tâm Logistics Rotterdam – EU",
        scope: "Thép tấm HRC & xà gồ mạ kẽm Z275",
        badge: "ROTTERDAM HUB (EU) · 18,400 MT",
      },
      en: {
        name: "Rotterdam Logistics Hub – EU",
        scope: "EN-grade HRC & Z275 zinc purlins",
        badge: "ROTTERDAM HUB (EU) · 18,400 MT",
      },
    },
  ],
};

export interface NewsPost {
  id: string;
  img: string;
  vi: {
    code: string;
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    highlights: string[];
    cta: string;
  };
  en: {
    code: string;
    eyebrow: string;
    title: string;
    p1: string;
    p2: string;
    highlights: string[];
    cta: string;
  };
}

export const POSTS: NewsPost[] = [
  {
    id: "market",
    img: "/images/06_news_q4_hrc_export_market.webp",
    vi: {
      code: "THỊ TRƯỜNG · 12/2026",
      eyebrow: "BẢN TIN THỊ TRƯỜNG & XUẤT KHẨU",
      title: "Báo cáo sản lượng xuất khẩu HRC quý IV đạt 480,000 MT sang EU & ASEAN.",
      p1: "Trong quý IV/2026, Khu liên hợp Nam Long Steel tại Dung Quất và cảng nước sâu Cái Mép đã hoàn tất bốc xếp 480,000 tấn thép cuộn cán nóng (HRC) tiêu chuẩn EN 10025 và ASTM A1011 phục vụ các tổ hợp công nghiệp tại Rotterdam, Hamburg và khu vực ASEAN.",
      p2: "Tỷ trọng đơn hàng thép hợp kim cường độ cao cho kết cấu cầu cảng và năng lượng tái tạo tăng 28% so với cùng kỳ, nhờ lợi thế truy xuất nguồn gốc phát thải thấp và lịch tàu định tuyến trực tiếp 50,000 DWT.",
      highlights: [
        "Sản lượng xuất khẩu quý IV: 480,000 MT (tăng +22% YoY)",
        "Thị trường trọng điểm: EU (Rotterdam, Antwerp), Singapore, Nhật Bản",
        "Chứng từ đi kèm: Mill Test Certificate EN 10204 3.1 & Hồ sơ CBAM",
      ],
      cta: "Yêu cầu báo giá xuất khẩu",
    },
    en: {
      code: "MARKET · 12/2026",
      eyebrow: "MARKET & EXPORT REPORT",
      title: "Q4 HRC export volume reaches 480,000 MT across EU & ASEAN markets.",
      p1: "During Q4 2026, Nam Long Steel’s Dung Quat integrated complex and Cai Mep deep-water berth completed shipments totaling 480,000 metric tons of EN 10025 and ASTM A1011 hot-rolled coils for industrial hubs in Rotterdam, Hamburg, and ASEAN.",
      p2: "High-strength alloy structural grades for marine wharves and renewable energy grew 28% year-on-year, backed by verified low-carbon traceability and direct 50,000 DWT vessel loading.",
      highlights: [
        "Q4 Export Volume: 480,000 MT (+22% YoY)",
        "Key Destinations: EU (Rotterdam, Antwerp), Singapore, Japan",
        "Documentation: EN 10204 3.1 Mill Test Certificate & CBAM dossier",
      ],
      cta: "Request export quotation",
    },
  },
  {
    id: "esg",
    img: "/images/06_news_esg_cbam_solar_roof.webp",
    vi: {
      code: "ESG & CBAM",
      eyebrow: "PHÁT TRIỂN BỀN VỮNG & THÉP XANH",
      title: "Giảm 34% phát thải CO₂/tấn thép nhờ điện mặt trời áp mái & tuần hoàn nhiệt dư.",
      p1: "Hệ thống thu hồi nhiệt dư lò điện hồ quang (EAF) kết hợp cụm điện mặt trời áp mái công suất 65 MWp tại nhà máy Nam Long Steel đã giúp cắt giảm 34% cường độ phát thải CO₂ trên mỗi tấn thép thành phẩm so với chuẩn ngành truyền thống.",
      p2: "Toàn bộ quy trình luyện cán khép kín tái tuần hoàn 96% nước làm mát và tận dụng xỉ thép làm vật liệu hạ tầng xanh, đáp ứng trọn vẹn lộ trình kiểm kê khí nhà kính ISO 14064-1 và cơ chế điều chỉnh biên giới carbon EU CBAM.",
      highlights: [
        "Cường độ phát thải: Giảm 34% CO₂e/tấn thép so với mức cơ sở",
        "Năng lượng sạch: 65 MWp điện mặt trời áp mái & tuabin nhiệt dư",
        "Chứng nhận độc lập: ISO 14064-1, EPD Verified & EU CBAM Ready",
      ],
      cta: "Nhận hồ sơ chứng chỉ ESG",
    },
    en: {
      code: "ESG & CBAM",
      eyebrow: "SUSTAINABILITY & GREEN STEEL",
      title: "34% CO₂ reduction per ton via rooftop solar & waste-heat recovery.",
      p1: "Our closed-loop EAF waste-heat recovery turbines paired with 65 MWp of rooftop solar at Nam Long Steel have reduced cradle-to-gate CO₂ intensity by 34% per metric ton compared with conventional blast-furnace routes.",
      p2: "96% of process cooling water is continuously recirculated while slag is upcycled into green infrastructure aggregate, meeting ISO 14064-1 verification and EU CBAM compliance.",
      highlights: [
        "Carbon Intensity: -34% CO₂e/ton vs. industry baseline",
        "Clean Power: 65 MWp rooftop solar & waste-heat turbines",
        "Verified Standards: ISO 14064-1, EPD Verified & EU CBAM Ready",
      ],
      cta: "Request ESG dossier",
    },
  },
  {
    id: "careers",
    img: "/images/06_news_engineering_careers.webp",
    vi: {
      code: "TUYỂN DỤNG · 14 VỊ TRÍ",
      eyebrow: "CƠ HỘI NGHỀ NGHIỆP TẠI NAM LONG STEEL",
      title: "Kỹ sư Luyện kim, Tự động hóa cán nóng & Quản lý Chuỗi cung ứng cảng biển.",
      p1: "Nam Long Steel đang mở rộng đội ngũ kỹ sư nòng cốt vận hành dây chuyền lò điện hồ quang Danieli và giá cán SMS Group thế hệ mới tại Dung Quất và Cái Mép. Chúng tôi tìm kiếm nhân sự am hiểu luyện kim hiện đại, kiểm soát chất lượng NDT và điều phối logistics hàng rời.",
      p2: "Ứng viên trúng tuyển được làm việc trong môi trường công nghiệp chuẩn quốc tế, lộ trình đào tạo chuyển giao công nghệ tại Ý – Đức cùng chính sách thu nhập cạnh tranh và khu lưu trú kỹ sư riêng biệt.",
      highlights: [
        "05 Kỹ sư Luyện kim & Kiểm định siêu âm NDT (Dung Quất)",
        "06 Kỹ sư Tự động hóa PLC/SCADA dây chuyền cán nóng (Cái Mép)",
        "03 Quản lý Chuỗi cung ứng & Điều phối cảng xuất khẩu 50K DWT",
      ],
      cta: "Ứng tuyển & Liên hệ nhân sự",
    },
    en: {
      code: "CAREERS · 14 ROLES",
      eyebrow: "CAREERS AT NAM LONG STEEL",
      title: "Metallurgical Engineers, Hot-Rolling Automation & Port Supply Chain Leads.",
      p1: "Nam Long Steel is expanding our core engineering teams operating next-generation Danieli EAF meltshops and SMS Group rolling mills in Dung Quat and Cai Mep. We welcome specialists in modern metallurgy, ultrasonic NDT, and bulk port logistics.",
      p2: "Selected engineers receive hands-on technology transfer training with European OEM partners, competitive compensation, and dedicated on-site engineering residences.",
      highlights: [
        "05 Metallurgical & Ultrasonic NDT Engineers (Dung Quat)",
        "06 Hot-Rolling PLC/SCADA Automation Engineers (Cai Mep)",
        "03 Port Supply Chain & 50K DWT Export Logistics Leads",
      ],
      cta: "Apply & Contact HR",
    },
  },
];

export const CONTACT_SLIDES = [
  {
    src: "/images/07_contact_hcmc_headquarters.webp",
    altVi: "Mặt tiền văn phòng Nam Long Steel tại TP. Hồ Chí Minh",
    altEn: "Nam Long Steel headquarters in Ho Chi Minh City",
    labelVi: "VĂN PHÒNG TP.HCM",
    labelEn: "HCMC HEADQUARTERS",
  },
  {
    src: "/images/07_contact_steel_complex_plant.webp",
    altVi: "Nhà máy liên hợp luyện cán thép Nam Long Steel",
    altEn: "Nam Long Steel integrated steel complex",
    labelVi: "NHÀ MÁY LIÊN HỢP",
    labelEn: "INTEGRATED MILL",
  },
  {
    src: "/images/07_contact_global_export_port.webp",
    altVi: "Thị trường quốc tế tại cảng nước sâu Cái Mép",
    altEn: "International export operations at Cai Mep deep-water port",
    labelVi: "THỊ TRƯỜNG QUỐC TẾ",
    labelEn: "INTERNATIONAL MARKETS",
  },
];

export const CAT_OPTS: Record<Lang, string[]> = {
  vi: [
    "Thép hình H / I / U / V",
    "Thép cuộn cán nóng (HRC)",
    "Thép thanh vằn xây dựng",
    "Tôn mạ & Ống thép hàn",
    "Sản phẩm thép khác",
  ],
  en: [
    "Structural Steel H / I / U / V",
    "Hot-Rolled Coils (HRC)",
    "Deformed Rebar",
    "Galvanized & Welded Pipes",
    "Other Steel Products",
  ],
};

export const CONTACT_COPY: Record<
  Lang,
  {
    eyebrow: string;
    headline: string;
    tabRfq: string;
    tabContact: string;
    formSla: string;
    lblCompany: string;
    phCompany: string;
    lblEmail: string;
    lblCategory: string;
    lblVolume: string;
    lblCtName: string;
    phCtName: string;
    lblCtEmail: string;
    lblCtMessage: string;
    phCtMessage: string;
    submitRfq: string;
    submitContact: string;
    sentRfq: string;
    sentContact: string;
    addrOfficeTitle: string;
    addrOfficeText: string;
    addrPlantTitle: string;
    addrPlantText: string;
    addrIntlTitle: string;
    addrIntlText: string;
  }
> = {
  vi: {
    eyebrow: "LIÊN HỆ · YÊU CẦU BÁO GIÁ (RFQ)",
    headline: "Kết nối trực tiếp bộ phận kinh doanh & kỹ thuật.",
    tabRfq: "Báo giá",
    tabContact: "Liên hệ",
    formSla: "PHẢN HỒI ≤ 24H",
    lblCompany: "Doanh nghiệp / Nhà thầu",
    phCompany: "Công ty CP Xây dựng...",
    lblEmail: "Email liên hệ",
    lblCategory: "Chủng loại thép",
    lblVolume: "Khối lượng dự kiến (Tấn)",
    lblCtName: "Họ tên / Doanh nghiệp",
    phCtName: "Nguyễn Văn A...",
    lblCtEmail: "Email liên hệ",
    lblCtMessage: "Nội dung cần liên hệ",
    phCtMessage: "Nhập nội dung cần trao đổi, tư vấn kỹ thuật hoặc hợp tác...",
    submitRfq: "GỬI YÊU CẦU BÁO GIÁ",
    submitContact: "GỬI TIN NHẮN LIÊN HỆ",
    sentRfq: "Đã tiếp nhận yêu cầu báo giá. Kỹ sư thương mại sẽ phản hồi trong vòng 24 giờ.",
    sentContact: "Đã tiếp nhận nội dung liên hệ. Bộ phận chăm sóc khách hàng sẽ phản hồi sớm nhất.",
    addrOfficeTitle: "VĂN PHÒNG TP.HCM",
    addrOfficeText: "Tòa nhà Nam Long Steel, Quận 1, TP. Hồ Chí Minh",
    addrPlantTitle: "NHÀ MÁY LIÊN HỢP",
    addrPlantText: "KCN Phú Mỹ 2 (BR-VT) & KKT Dung Quất (Quảng Ngãi)",
    addrIntlTitle: "LIÊN HỆ QUỐC TẾ",
    addrIntlText: "028 3822 xxxx · lienhe@nklamweb.com",
  },
  en: {
    eyebrow: "CONTACT · REQUEST FOR QUOTE (RFQ)",
    headline: "Connect directly with commercial & technical teams.",
    tabRfq: "Quotation",
    tabContact: "Contact",
    formSla: "RESPONSE ≤ 24H",
    lblCompany: "Company / Contractor",
    phCompany: "Construction Corp...",
    lblEmail: "Contact Email",
    lblCategory: "Steel Grade / Product",
    lblVolume: "Estimated Volume (MT)",
    lblCtName: "Full Name / Company",
    phCtName: "John Doe...",
    lblCtEmail: "Contact Email",
    lblCtMessage: "Message / Inquiry",
    phCtMessage: "Enter your inquiry, technical consultation, or partnership details...",
    submitRfq: "SUBMIT QUOTE REQUEST",
    submitContact: "SEND MESSAGE",
    sentRfq: "Quote request received. Our commercial engineer will reply within 24 hours.",
    sentContact: "Message received. Our team will respond to your inquiry shortly.",
    addrOfficeTitle: "HCMC HEADQUARTERS",
    addrOfficeText: "Nam Long Steel Tower, District 1, Ho Chi Minh City",
    addrPlantTitle: "INTEGRATED MILLS",
    addrPlantText: "Phu My 2 IP (Ba Ria - Vung Tau) & Dung Quat EZ (Quang Ngai)",
    addrIntlTitle: "INTERNATIONAL DESK",
    addrIntlText: "+84 28 3822 xxxx · lienhe@nklamweb.com",
  },
};

export const GLOBAL_COPY: Record<
  Lang,
  {
    heroEyebrow: string;
    heroHeadline: string;
    heroLead: string;
    scrollCue: string;
    aboutEyebrow: string;
    aboutHeadline: string;
    aboutLead: string;
    m1Label: string;
    m2Label: string;
    m3Label: string;
    certHeading: string;
    certGreenTitle: string;
    certGreenDesc: string;
    cert1Desc: string;
    cert2Desc: string;
    cert3Desc: string;
    cert4Desc: string;
    prodEyebrow: string;
    prodHeadline: string;
    detailBack: string;
    detailEyebrow: string;
    specStd: string;
    specDim: string;
    specApp: string;
    detailRfq: string;
    detailNext: string;
    capEyebrow: string;
    capHeadline: string;
    capLead: string;
    projEyebrow: string;
    projHeadline: string;
    tabDom: string;
    tabInt: string;
    newsEyebrow: string;
    newsHeadline: string;
    postBack: string;
    postNext: string;
    companyName: string;
    companyLoc: string;
    backToTop: string;
    drawerSubtitle: string;
    drawerQuote: string;
  }
> = {
  vi: {
    heroEyebrow: "NAM LONG STEEL · 01 / 07",
    heroHeadline: "Bản lĩnh thép Việt cho những công trình thế kỷ.",
    heroLead:
      "Tổ hợp luyện phôi lò điện hồ quang, cán thép hình chính xác và cảng xuất khẩu nước sâu hàng đầu Việt Nam.",
    scrollCue: "Cuộn để khám phá hành trình thép",
    aboutEyebrow: "GIỚI THIỆU · TẦM NHÌN & DI SẢN",
    aboutHeadline: "Hai thập kỷ tôi luyện chuẩn mực thép kết cấu Việt.",
    aboutLead:
      "Khởi nguồn từ năm 2006 tại Bà Rịa – Vũng Tàu, Nam Long Steel tiên phong tự chủ luyện cán thép cường độ cao, đáp ứng trọn vẹn chuẩn mực ASTM, JIS và EN trên toàn cầu.",
    m1Label: "Thành lập nhà máy đầu tiên",
    m2Label: "Vận hành khu liên hợp Dung Quất",
    m3Label: "Quốc gia xuất khẩu thép hình",
    certHeading: "CHỨNG CHỈ & GIẤY PHÉP NGÀNH THÉP",
    certGreenTitle: "ISO 14064-1 & EPD · Thép Xanh Phát Thải Thấp",
    certGreenDesc: "Kiểm kê khí nhà kính EU CBAM · Giảm 42% CO₂",
    cert1Desc: "Chất lượng & Môi trường",
    cert2Desc: "Xuất khẩu Nhật & Hoa Kỳ",
    cert3Desc: "Kết cấu thép Châu Âu",
    cert4Desc: "Hợp quy & An toàn luyện kim",
    prodEyebrow: "SẢN PHẨM · DANH MỤC THÉP CHỦ LỰC",
    prodHeadline: "Hệ sinh thái thép kết cấu & công nghiệp.",
    detailBack: "Danh mục sản phẩm",
    detailEyebrow: "THÔNG SỐ KỸ THUẬT",
    specStd: "Tiêu chuẩn",
    specDim: "Quy cách",
    specApp: "Ứng dụng",
    detailRfq: "Yêu cầu báo giá",
    detailNext: "Sản phẩm tiếp theo",
    capEyebrow: "NĂNG LỰC · CÔNG NGHỆ & DÂY CHUYỀN",
    capHeadline: "Dây chuyền liên hợp vượt chuẩn thị trường.",
    capLead:
      "Tổ hợp thiết bị đồng bộ từ Ý, Đức và Nhật Bản cho phép kiểm soát dung sai ±0.05 mm và xuất khẩu trực tiếp qua cảng nước sâu.",
    projEyebrow: "DỰ ÁN · CÔNG TRÌNH TIÊU BIỂU",
    projHeadline: "Hiện diện tại những công trình biểu tượng.",
    tabDom: "Trong nước",
    tabInt: "Ngoài nước",
    newsEyebrow: "TIN TỨC · ESG & TUYỂN DỤNG",
    newsHeadline: "Tin tức ngành thép, ESG & tuyển dụng.",
    postBack: "Danh sách tin tức",
    postNext: "Bài viết tiếp theo",
    companyName: "CÔNG TY CỔ PHẦN NAM LONG STEEL",
    companyLoc: "Khu Kinh tế Dung Quất & Cái Mép · 028 3822 xxxx",
    backToTop: "Về đầu trang",
    drawerSubtitle: "STEEL · MỤC LỤC",
    drawerQuote: "Báo giá",
  },
  en: {
    heroEyebrow: "NAM LONG STEEL · 01 / 07",
    heroHeadline: "Vietnamese steel resilience for landmark infrastructure.",
    heroLead:
      "Integrated electric arc furnace steelmaking, precision structural rolling, and deep-sea export port.",
    scrollCue: "Scroll to explore the steel journey",
    aboutEyebrow: "ABOUT US · VISION & HERITAGE",
    aboutHeadline: "Two decades forging Vietnam’s structural steel standard.",
    aboutLead:
      "Founded in 2006 in Ba Ria – Vung Tau, Nam Long Steel pioneers self-reliant high-strength steelmaking meeting ASTM, JIS, and EN standards worldwide.",
    m1Label: "First rolling mill founded",
    m2Label: "Dung Quat complex launched",
    m3Label: "Export destination countries",
    certHeading: "INDUSTRY CERTIFICATIONS & PERMITS",
    certGreenTitle: "ISO 14064-1 & EPD · Low-Carbon Green Steel",
    certGreenDesc: "EU CBAM GHG verified · 42% CO₂ reduction",
    cert1Desc: "Quality & Environment",
    cert2Desc: "Japan & US Export",
    cert3Desc: "EU Structural Execution",
    cert4Desc: "National Spec & Safety",
    prodEyebrow: "PRODUCTS · CORE STEEL PORTFOLIO",
    prodHeadline: "Structural & industrial steel ecosystem.",
    detailBack: "Product catalog",
    detailEyebrow: "TECHNICAL SPECIFICATIONS",
    specStd: "Standards",
    specDim: "Dimensions",
    specApp: "Applications",
    detailRfq: "Request quote",
    detailNext: "Next product",
    capEyebrow: "CAPABILITIES · TECH & FACILITIES",
    capHeadline: "Integrated mills exceeding market tolerances.",
    capLead:
      "Synchronized Italian, German, and Japanese lines deliver ±0.05 mm rolling precision with direct export via our deep-water port.",
    projEyebrow: "PROJECTS · LANDMARK STRUCTURES",
    projHeadline: "Built into iconic infrastructure.",
    tabDom: "Domestic",
    tabInt: "International",
    newsEyebrow: "NEWS · ESG & CAREERS",
    newsHeadline: "Steel market news, ESG & careers.",
    postBack: "All articles",
    postNext: "Next article",
    companyName: "NAM LONG STEEL CORPORATION",
    companyLoc: "Dung Quat & Cai Mep Economic Zones · +84 28 3822 xxxx",
    backToTop: "Back to top",
    drawerSubtitle: "STEEL · DIRECTORY",
    drawerQuote: "Quote",
  },
};
