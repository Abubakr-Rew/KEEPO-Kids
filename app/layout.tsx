import type { Metadata, Viewport } from "next";
import { Geologica, Inter } from "next/font/google";
import { site } from "@/content";
import "./globals.css";

// Inter, как в UI kit приложения: латиница для KEEPO/Live/GPS и кириллица для текста
const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  display: "swap",
});

// Geologica для заголовков: геометрия с мягкими окончаниями, как у букв вордмарка KEEPO
const geologica = Geologica({
  subsets: ["latin", "cyrillic"],
  variable: "--font-geologica",
  display: "swap",
});

export const metadata: Metadata = {
  // Адрес сайта для абсолютных ссылок Open Graph (картинка превью в мессенджерах).
  // На Vercel берётся домен продакшена автоматически; свой домен можно задать через NEXT_PUBLIC_SITE_URL.
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000"),
  ),
  title: site.title,
  description: site.description,
  openGraph: {
    title: site.title,
    description: site.description,
    locale: "ru_RU",
    type: "website",
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: "#f6f8fb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${inter.variable} ${geologica.variable}`} suppressHydrationWarning>
      <head>
        {/* Анимации появления включаются, только если JS доступен: без JS всё видно сразу */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
