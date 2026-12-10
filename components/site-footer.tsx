import Link from "next/link";
import { Logo } from "./logo";
import { fa } from "@/lib/utils";

export function SiteFooter() {
  return (
    <footer className="mt-10 bg-lego-ink text-white">
      <div className="flex h-4 justify-around bg-lego-ink">
        {Array.from({ length: 24 }, (_, i) => (
          <span key={i} className="block size-3 self-start rounded-full bg-white/10" />
        ))}
      </div>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <Logo />
            <span className="text-xl font-black">لگو پارسه</span>
          </div>
          <p className="mt-4 max-w-xs leading-7 text-white/70">
            فروشگاه تخصصی لگو؛ جایی برای ساختن، یادگیری و خلاقیت برای همه‌ی سنین.
          </p>
        </div>

        <div>
          <h4 className="font-extrabold">دسترسی سریع</h4>
          <ul className="mt-4 space-y-2 text-white/70">
            <li><Link href="/" className="hover:text-lego-yellow">خانه</Link></li>
            <li><Link href="/shop" className="hover:text-lego-yellow">فروشگاه</Link></li>
            <li><Link href="/about" className="hover:text-lego-yellow">درباره ما</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-extrabold">تماس و آدرس</h4>
          <ul className="mt-4 space-y-2 text-white/70">
            <li>آدرس: آدرس فروشگاه (نمونه)</li>
            <li>تلفن: ۰۰۰۰-۰۰۰۰-۰۰۰</li>
            <li>ساعت کاری: شنبه تا پنجشنبه، ۱۰ تا ۲۱</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 py-5 text-center text-sm text-white/50">
        © {fa(2026)} لگو پارسه — تمامی حقوق محفوظ است.
      </div>
    </footer>
  );
}
