import type { Metadata } from "next";
import "@fontsource-variable/vazirmatn/index.css";
import "./globals.css";
import { Providers } from "@/components/providers";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "لگو پارسه | فروشگاه تخصصی لگو",
    template: "%s | لگو پارسه",
  },
  description: "فروشگاه تخصصی لگو با ست‌های شهر، فضا، تکنیک، فرندز، نینجا و ساخت آزاد.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="flex min-h-screen flex-col">
        <Providers>
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </Providers>
      </body>
    </html>
  );
}
