import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Plus_Jakarta_Sans } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  weight: ["600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hcauto.vn"),
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  title: {
    default: "HC Auto Detailing - Chăm Sóc Xe Chuyên Nghiệp | Phúc Yên, Phú Thọ",
    template: "%s | HC Auto Detailing Phúc Yên",
  },
  description:
    "HC Auto Detailing - Trung tâm chăm sóc xe hơi chuyên nghiệp tại Phúc Yên, Phú Thọ. Chăm xe toàn diện - Chuẩn Detailing. Cam kết sử dụng 100% hóa chất Koch-Chemie (Đức), E-SHIELD, HG Chemical. Hotline: 0869 105 786.",
  keywords: [
    "HC Auto Detailing",
    "Chăm sóc xe chuyên nghiệp Phúc Yên",
    "Rửa xe chi tiết Phúc Yên",
    "Rửa xe chuyên sâu Phú Thọ",
    "Dọn nội thất ô tô Phúc Yên",
    "Dọn khoang máy ô tô Phúc Yên",
    "Đánh bóng hiệu chỉnh sơn xe",
    "Phủ Ceramic Phúc Yên",
    "Dán PPF ô tô Phú Thọ",
    "Dán phim cách nhiệt chính hãng",
    "Koch-Chemie Phúc Yên",
    "E-SHIELD",
    "HG Chemical",
    "Detailing ô tô Phúc Yên",
  ],
  authors: [{ name: "HC Auto Detailing", url: "https://hcauto.vn" }],
  creator: "HC Auto Detailing",
  publisher: "HC Auto Detailing",
  formatDetection: {
    telephone: true,
    address: true,
    email: true,
  },
  alternates: {
    canonical: "https://hcauto.vn",
  },
  openGraph: {
    title: "HC Auto Detailing - Chăm Sóc Xe Chuyên Nghiệp | Chuẩn Detailing",
    description:
      "Chăm Xe Toàn Diện - Chuẩn Detailing tại Phúc Yên, Phú Thọ. Hóa chất chính hãng Koch-Chemie (Đức), E-SHIELD, HG Chemical. Dịch vụ tận tâm cho xe 4, 5, 7 chỗ. Hotline: 0869 105 786.",
    url: "https://hcauto.vn",
    siteName: "HC Auto Detailing",
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "HC Auto Detailing - Chăm Sóc Xe Chuyên Nghiệp",
    description:
      "Chăm Xe Toàn Diện - Chuẩn Detailing tại Phúc Yên, Phú Thọ. Hotline: 0869 105 786.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": "https://hcauto.vn/#localbusiness",
  name: "HC Auto Detailing - Chăm Sóc Xe Chuyên Nghiệp",
  alternateName: "HC Auto Detailing Phúc Yên",
  slogan: "Chăm Xe Toàn Diện - Chuẩn Detailing",
  description:
    "Trung tâm chăm sóc xe chuyên nghiệp tại Phúc Yên, Phú Thọ. Chuyên rửa xe chi tiết, dọn nội thất, dọn khoang máy, đánh bóng, phủ Ceramic, dán PPF và film cách nhiệt bằng hóa chất chính hãng Koch-Chemie (Đức), E-SHIELD, HG Chemical.",
  url: "https://hcauto.vn",
  telephone: "+84869105786",
  email: "hcauto2025@gmail.com",
  priceRange: "$$",
  currenciesAccepted: "VND",
  paymentAccepted: "Cash, Credit Card, Bank Transfer",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Đầu đường đôi, Chu Văn An, Tổ 1",
    addressLocality: "Phường Phúc Yên",
    addressRegion: "Phú Thọ",
    addressCountry: "VN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 21.3218,
    longitude: 105.7196,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "07:30",
      closes: "18:30",
    },
  ],
  sameAs: [
    "https://www.facebook.com/profile.php?id=61578371908119",
    "https://zalo.me/0869105786",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Dịch Vụ Detailing HC Auto",
    itemListElement: [
      {
        "@type": "OfferCatalog",
        name: "Chăm Sóc & Tẩy Rửa Ngoại Thất",
        itemListElement: [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Rửa xe chi tiết" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Rửa xe chuyên sâu" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Tẩy ố đèn pha" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Tẩy bụi sơn (Full xe)" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Tẩy ố kính" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Tẩy lazang" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Tẩy nhựa đường, côn trùng" } },
        ],
      },
      {
        "@type": "OfferCatalog",
        name: "Nội Thất & Khoang Máy Chuyên Sâu",
        itemListElement: [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dọn khoang máy chi tiết" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Chống chuột khoang máy" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dọn nội thất nhanh" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dọn nội thất chuyên sâu" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Vệ sinh, dưỡng da ghế" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Xông ion khử khuẩn" } },
        ],
      },
      {
        "@type": "OfferCatalog",
        name: "Hiệu Chỉnh Sơn, Bảo Vệ & Nâng Cấp",
        itemListElement: [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Đánh bóng 3 bước & Hiệu chỉnh bề mặt sơn" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Phủ Ceramic bảo vệ sơn" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dán PPF bảo vệ sơn & nội thất" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Dán Film cách nhiệt chính hãng" } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Nâng cấp đồ chơi xe & Phụ tùng ô tô" } },
        ],
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`h-full scroll-smooth ${beVietnamPro.variable} ${plusJakartaSans.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${beVietnamPro.className} min-h-full w-full max-w-full overflow-x-hidden flex flex-col bg-slate-50 text-slate-900 dark:bg-[#090B10] dark:text-slate-100 antialiased selection:bg-[#0284C7] selection:text-white transition-colors duration-200`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          storageKey="hcauto-theme"
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
