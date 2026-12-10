import Link from "next/link";
import { Logo } from "./logo";
import { fa } from "@/lib/utils";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-lego-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Logo animate={false} />
            <span className="font-extrabold">لگو پارسه</span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-7 text-lego-muted">
            فروشگاه تخصصی لگو برای ساختن، یادگیری و خلاقیت.
          </p>
        </div>

        <ul className="space-y-3 text-sm text-lego-muted">
          <li><Link href="/shop" className="hover:text-lego-ink">فروشگاه</Link></li>
          <li><Link href="/about" className="hover:text-lego-ink">درباره ما</Link></li>
          <li>ارسال و بازگشت کالا</li>
        </ul>

        <ul className="space-y-3 text-sm text-lego-muted">
          <li>آدرس فروشگاه (نمونه)</li>
          <li>۰۰۰۰-۰۰۰۰-۰۰۰</li>
          <li>شنبه تا پنجشنبه، ۱۰ تا ۲۱</li>
        </ul>
      </div>

      <div className="border-t border-lego-line">
        <div className="mx-auto max-w-6xl px-5 py-6 text-xs text-lego-muted">
          © {fa(2026)} لگو پارسه. این سایت نمونه است و اطلاعاتش موقتی است.
        </div>
      </div>
    </footer>
  );
}
