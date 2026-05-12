import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Providers from "@/components/Providers";

const inter = Inter({
  subsets: ["latin", "latin-ext", "cyrillic", "cyrillic-ext"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://energysupplier.kz"),
  title: {
    default:
      "Energy Supplier — Промышленные поставки электрооборудования | Атырау, Казахстан",
    template: "%s · Energy Supplier",
  },
  description:
    "Energy Supplier — поставки промышленного электрооборудования, силовых кабелей, распредустройств и инженерных решений для энергетики, нефтегаза, строительства и инфраструктуры. Атырау, Казахстан. WhatsApp: +7 707 040 9660.",
  keywords: [
    "электрооборудование Казахстан",
    "поставка электрооборудования Атырау",
    "силовые кабели Атырау",
    "распределительные устройства",
    "промышленная автоматизация",
    "электрические системы нефтегаз",
    "промышленное освещение",
    "трансформаторы",
    "энергетика Казахстан",
    "Energy Supplier Атырау",
    "электр жабдықтары Қазақстан",
    "Атырау электр жабдықтарын жеткізу",
    "қуат кабельдері",
    "өнеркәсіптік автоматтандыру",
    "таратқыш құрылғылар",
    "өнеркәсіптік жарықтандыру",
    "мұнай-газ электр жүйелері",
    "industrial electrical equipment Kazakhstan",
    "power cables Atyrau",
    "switchgear supplier",
    "oil and gas electrical",
  ],
  authors: [{ name: "Energy Supplier" }],
  creator: "Energy Supplier",
  publisher: "Energy Supplier",
  openGraph: {
    title:
      "Energy Supplier — Промышленные поставки электрооборудования в Казахстане",
    description:
      "Силовые кабели, распредустройства, автоматизация и инженерные решения. Атырау, ул. Махамбета 122. WhatsApp +7 707 040 9660.",
    url: "https://energysupplier.kz",
    siteName: "Energy Supplier",
    type: "website",
    locale: "ru_KZ",
    alternateLocale: ["kk_KZ"],
    images: [
      {
        url: "/logo.png",
        width: 500,
        height: 500,
        alt: "Energy Supplier",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Energy Supplier — Industrial Power, Engineered.",
    description:
      "Поставки электрооборудования промышленного класса. Атырау, Казахстан.",
    images: ["/logo.png"],
  },
  alternates: {
    canonical: "https://energysupplier.kz",
    languages: {
      "ru-KZ": "https://energysupplier.kz",
      "kk-KZ": "https://energysupplier.kz",
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
};

export const viewport = {
  themeColor: "#0a0c11",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Energy Supplier",
  url: "https://energysupplier.kz",
  logo: "https://energysupplier.kz/logo.png",
  email: "info@energysupplier.kz",
  telephone: "+77070409660",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Makhambet street, 122",
    addressLocality: "Atyrau",
    addressCountry: "KZ",
  },
  sameAs: ["https://wa.me/77070409660"],
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="ru"
      className={`${inter.variable} ${jetbrains.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-graphite-900 text-silver-300 antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
