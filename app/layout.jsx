import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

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

// NOTE: electrocity.kz is a placeholder domain — swap for the real one before launch.
const SITE_URL = "https://electrocity.kz";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "ELECTROCITY — поставка электрооборудования и кабельной продукции | Атырау, Казахстан",
    template: "%s · ELECTROCITY",
  },
  description:
    "ELECTROCITY — поставки электрооборудования, силовых кабелей, распредустройств, автоматизации и инженерных решений по всему Казахстану. Более 4500 позиций в каталоге. Атырау, ул. Махамбета, 122. WhatsApp: +7 707 040 9660.",
  keywords: [
    "электрооборудование Казахстан",
    "поставка электрооборудования Атырау",
    "силовые кабели",
    "распределительные устройства",
    "изоляторы и линейная арматура",
    "траверсы для опор ЛЭП",
    "кабельные муфты",
    "трансформаторы ТМГ",
    "автоматические выключатели",
    "ELECTROCITY Атырау",
    "электр жабдықтары Қазақстан",
    "industrial electrical equipment Kazakhstan",
  ],
  authors: [{ name: "ELECTROCITY" }],
  creator: "ELECTROCITY",
  publisher: "ELECTROCITY",
  openGraph: {
    title: "ELECTROCITY — поставки электрооборудования в Казахстане",
    description:
      "Электрооборудование, кабели, распредустройства и инженерные решения. Атырау, ул. Махамбета, 122. WhatsApp +7 707 040 9660.",
    url: SITE_URL,
    siteName: "ELECTROCITY",
    type: "website",
    locale: "ru_KZ",
    images: [
      {
        url: "/logo-full.png",
        width: 1146,
        height: 680,
        alt: "ELECTROCITY",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ELECTROCITY — Powering Tomorrow. Connecting Everywhere.",
    description: "Поставки электрооборудования промышленного класса. Атырау, Казахстан.",
    images: ["/logo-full.png"],
  },
  alternates: {
    canonical: SITE_URL,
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
  name: "ELECTROCITY",
  url: SITE_URL,
  logo: `${SITE_URL}/logo-full.png`,
  email: "info@electrocity.kz",
  telephone: "+77070409660",
  address: {
    "@type": "PostalAddress",
    streetAddress: "ул. Махамбета, 122",
    addressLocality: "Атырау",
    addressCountry: "KZ",
  },
  sameAs: ["https://wa.me/77070409660"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" className={`${inter.variable} ${jetbrains.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="font-sans bg-graphite-900 text-silver-300 antialiased">
        {children}
      </body>
    </html>
  );
}
