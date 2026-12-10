import type { Metadata, Viewport } from "next";
import "@fontsource-variable/vazirmatn/index.css";
import "./globals.css";
import { Providers } from "@/components/providers";
import { Ticker } from "@/components/ticker";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { MobileNav } from "@/components/mobile-nav";

export const metadata: Metadata = {
  title: {
    default: "لگو پارسه | فروشگاه تخصصی لگو",
    template: "%s | لگو پارسه",
  },
  description: "فروشگاه تخصصی لگو با ست‌های شهر، فضا، تکنیک، فرندز، نینجا و ساخت آزاد.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1b1b1b",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="flex min-h-screen flex-col pb-20 md:pb-0">
        <Providers>
          <Ticker />
          <SiteHeader />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <SiteFooter />
          <MobileNav />
        </Providers>
      </body>
    </html>
  );
}
