import type { Metadata, Viewport } from "next";
import { Alata, Roboto, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const alata = Alata({
  subsets: ["latin", "vietnamese"],
  weight: "400",
  variable: "--font-alata",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam-pro",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B4F6C",
};

function getMetadataBase(): URL {
  const fallback = "https://nam-long.nklamweb.com";
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || "").trim();
  if (!raw) return new URL(fallback);
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(normalized);
  } catch {
    return new URL(fallback);
  }
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: {
    default: "NAM LONG STEEL — Thép Kết Cấu & Công Nghiệp Chuẩn Quốc Tế",
    template: "%s | NAM LONG STEEL",
  },
  description:
    "Công ty Cổ phần Nam Long Steel — Tổ hợp luyện phôi lò điện hồ quang, cán thép hình chính xác, HRC, tôn mạ và cảng xuất khẩu nước sâu 50,000 DWT.",
  keywords: [
    "Nam Long Steel",
    "Thép kết cấu",
    "Thép hình H I U V",
    "Thép cuộn cán nóng HRC",
    "Thép thanh vằn CB500V",
    "Tôn mạ kẽm Z275",
    "Ống thép công nghiệp API 5L",
  ],
  openGraph: {
    type: "website",
    locale: "vi_VN",
    alternateLocale: "en_US",
    url: "/",
    siteName: "NAM LONG STEEL",
    title: "NAM LONG STEEL — Bản Lĩnh Thép Việt Cho Những Công Trình Thế Kỷ",
    description:
      "Tổ hợp luyện phôi lò điện hồ quang Danieli, cán thép SMS Group ±0.05 mm và cảng xuất khẩu nước sâu 50,000 DWT.",
    images: [
      {
        url: "/images/01_home_hero_steel_coils.webp",
        width: 1200,
        height: 630,
        alt: "Nam Long Steel — Thép kết cấu và cuộn cán nóng công nghiệp",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "NAM LONG STEEL — Thép Kết Cấu & Công Nghiệp Chuẩn Quốc Tế",
    description:
      "Tổ hợp luyện phôi lò điện hồ quang, cán thép hình chính xác và cảng xuất khẩu nước sâu 50,000 DWT.",
    images: ["/images/01_home_hero_steel_coils.webp"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${alata.variable} ${roboto.variable} ${beVietnamPro.variable} h-full overflow-hidden`}
    >
      <body className="flex flex-col h-full overflow-hidden overflow-x-clip bg-light-surface text-light-on-surface font-body antialiased selection:bg-marine-slate selection:text-light-on-primary">
        {children}
      </body>
    </html>
  );
}
