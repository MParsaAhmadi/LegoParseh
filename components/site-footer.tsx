import Link from "next/link";
import { Logo } from "./logo";
import { fa } from "@/lib/utils";

const shopLinks = [
  { href: "/shop?category=city", label: "شهر" },
  { href: "/shop?category=space", label: "فضا" },
  { href: "/shop?category=technic", label: "تکنیک" },
  { href: "/shop?category=friends", label: "فرندز" },
  { href: "/shop?category=ninjago", label: "نینجا" },
  { href: "/shop?category=creator", label: "ساخت آزاد" },
];

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-lego-ink text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Logo />
            <span className="text-xl font-black">لگو پارسه</span>
          </div>
          <p className="mt-5 max-w-xs leading-7 text-white/70">
            فروشگاه تخصصی لگو؛ جایی برای ساختن، یادگیری و خلاقیت برای همه‌ی سنین.
          </p>
        </div>

        <div>
          <h4 className="font-extrabold">خرید بر اساس دسته</h4>
          <ul className="mt-5 space-y-3 text-white/70">
            {shopLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-extrabold">فروشگاه</h4>
          <ul className="mt-5 space-y-3 text-white/70">
            <li><Link href="/about" className="hover:text-white">درباره ما</Link></li>
            <li><Link href="/shop" className="hover:text-white">همه‌ی ست‌ها</Link></li>
            <li>ارسال و بازگشت کالا</li>
            <li>سوالات متداول</li>
          </ul>
        </div>

        <div>
          <h4 className="font-extrabold">تماس</h4>
          <ul className="mt-5 space-y-3 text-white/70">
            <li>آدرس: آدرس فروشگاه (نمونه)</li>
            <li>تلفن: ۰۰۰۰-۰۰۰۰-۰۰۰</li>
            <li>شنبه تا پنجشنبه، ۱۰ تا ۲۱</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-6 text-sm text-white/50 md:flex-row">
          <span>© {fa(2026)} لگو پارسه. تمامی حقوق محفوظ است.</span>
          <span>این سایت نمونه است و اطلاعات آن موقتی است.</span>
        </div>
      </div>
    </footer>
  );
}
