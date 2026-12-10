import Link from "next/link";

const delay = (s: number) => ({ "--delay": `${s}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Image: full-bleed on desktop, top block on mobile */}
      <div className="relative aspect-[4/3] w-full bg-lego-gray md:absolute md:inset-0 md:aspect-auto">
        <img
          src="/images/hero.jpg"
          alt="ایستگاه آتش‌نشانی و خیابان شهر ساخته‌شده با لگو"
          className="h-full w-full object-cover object-left"
        />
      </div>

      <div className="relative mx-auto flex max-w-7xl px-5 md:min-h-[640px] md:items-center">
        <div className="w-full py-12 md:w-[44%] md:py-24">
          <p className="anim-rise text-sm font-extrabold text-lego-red" style={delay(0.05)}>
            فروشگاه تخصصی لگو
          </p>
          <h1
            className="anim-rise mt-4 text-5xl leading-[1.08] font-black tracking-tight md:text-7xl"
            style={delay(0.12)}
          >
            هر ساختنی،
            <br />
            <span className="text-lego-red">یک ماجراست</span>
          </h1>
          <p className="anim-rise mt-6 max-w-md text-lg leading-8 text-lego-muted" style={delay(0.22)}>
            از ست‌های کوچک تا ساختنی‌های حرفه‌ای؛ برای بچه‌ها، نوجوان‌ها و طرفداران لگو.
          </p>
          <div className="anim-rise mt-9 flex flex-col gap-3 sm:flex-row" style={delay(0.32)}>
            <Link href="/shop" className="btn-lego w-full sm:w-auto">
              خرید ست‌ها
            </Link>
            <Link href="/shop" className="btn-lego btn-ghost w-full sm:w-auto">
              ست‌های جدید
            </Link>
          </div>
          <p className="anim-rise mt-10 text-sm font-bold text-lego-muted" style={delay(0.42)}>
            ارسال سریع · بسته‌بندی هدیه · مشاوره‌ی رایگان
          </p>
        </div>
      </div>
    </section>
  );
}
