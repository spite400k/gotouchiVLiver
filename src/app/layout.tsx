import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { M_PLUS_Rounded_1c, Shippori_Mincho } from "next/font/google";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

const display = Shippori_Mincho({
  weight: ["500", "700"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = M_PLUS_Rounded_1c({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const siteDescription =
  "日本地図から都道府県ごとの Vライバー / VTuber を探せるサイト。YouTube・IRIAM・ツイキャスなど配信媒体を問いません。";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "御当地Vライバー",
    template: "%s | 御当地Vライバー",
  },
  description: siteDescription,
  applicationName: "御当地Vライバー",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "御当地Vライバー",
    title: "御当地Vライバー",
    description: siteDescription,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "御当地Vライバー — 日本地図からご当地Vライバーを探す",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "御当地Vライバー",
    description: siteDescription,
    images: ["/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={`${display.variable} ${body.variable}`}>
        <SiteHeader />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
