import Link from "next/link";

const delay = (s: number) => ({ "--delay": `${s}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pt-12 pb-16 md:pt-20 md:pb-24">
      <div className="max-w-2xl">
        <h1
          className="anim-rise text-5xl leading-[1.1] font-black tracking-tight md:text-7xl"
          style={delay(0.05)}
        >
          ساختن، از
          <br />
          همین‌جا شروع می‌شه.
        </h1>
        <p className="anim-rise mt-6 max-w-md text-lg leading-8 text-lego-muted" style={delay(0.15)}>
          ست‌های لگو برای همه‌ی سنین، با مشاوره‌ی رایگان در فروشگاه.
        </p>
        <div className="anim-rise mt-8 flex flex-wrap items-center gap-4" style={delay(0.25)}>
          <Link href="/shop" className="btn">
            خرید ست‌ها
          </Link>
          <Link href="/about" className="text-sm font-semibold underline underline-offset-8 hover:text-lego-red">
            درباره‌ی فروشگاه
          </Link>
        </div>
      </div>

      <div className="anim-snap relative mt-14 aspect-[4/3] overflow-hidden rounded-[2rem] bg-lego-gray md:aspect-[21/9]" style={delay(0.2)}>
        <img
          src="/images/hero.jpg"
          alt="ایستگاه آتش‌نشانی و خیابان شهر ساخته‌شده با لگو"
          className="h-full w-full object-cover object-left"
        />
      </div>
    </section>
  );
}
