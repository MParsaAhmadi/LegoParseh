import Link from "next/link";
import { Hero } from "@/components/hero";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";
import { categories, products } from "@/lib/products";

export default function HomePage() {
  const featured = products.filter((p) => p.featured);

  return (
    <>
      <Hero />

      {/* Categories: quiet text links */}
      <section className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
        <Reveal>
          <p className="text-sm font-semibold text-lego-muted">دسته‌ها</p>
          <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-4">
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/shop?category=${c.id}`}
                  className="group inline-flex items-center gap-2.5 text-lg font-bold"
                >
                  <span
                    className="size-2.5 rounded-full transition-transform duration-300 group-hover:scale-150"
                    style={{ background: c.color }}
                  />
                  <span className="border-b border-transparent transition group-hover:border-lego-ink">
                    {c.label}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-6xl px-5 pb-20 md:pb-28">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <SectionTitle title="محبوب‌ترین ست‌ها" />
            <Link href="/shop" className="hidden text-sm font-semibold underline underline-offset-8 md:inline">
              همه‌ی ست‌ها
            </Link>
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-12 md:grid-cols-4 md:gap-x-6">
          {featured.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <ProductCard product={p} />
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center md:hidden">
          <Link href="/shop" className="btn btn-outline">
            همه‌ی ست‌ها
          </Link>
        </div>
      </section>

      {/* Statement */}
      <section className="border-y border-lego-line">
        <Reveal>
          <div className="mx-auto flex max-w-4xl flex-col items-center px-5 py-24 text-center md:py-32">
            <div className="flex gap-2.5" aria-hidden>
              {["#d01012", "#ffcf00", "#0055bf", "#237841"].map((c, i) => (
                <span
                  key={c}
                  className="anim-stud size-4 rounded-full"
                  style={{ background: c, "--delay": `${i * 0.12}s` } as React.CSSProperties}
                />
              ))}
            </div>
            <p className="mt-10 text-3xl leading-snug font-black md:text-5xl">
              هر ساختنی با یک قطعه شروع می‌شه.
            </p>
            <p className="mt-6 max-w-md leading-8 text-lego-muted">
              برای بچه‌ها، نوجوان‌ها و کسانی که هنوز از ساختن دست نکشیدن.
            </p>
          </div>
        </Reveal>
      </section>

      {/* Visit */}
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-20 md:grid-cols-2 md:py-28">
        <Reveal>
          <SectionTitle title="به فروشگاه سر بزن" text="ست‌ها رو از نزدیک ببین و با فروشنده‌ها صحبت کن." />
          <div className="mt-8">
            <Link href="/shop" className="btn">
              ورود به فروشگاه
            </Link>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <dl className="divide-y divide-lego-line border-y border-lego-line text-sm">
            {[
              ["آدرس", "آدرس فروشگاه (نمونه)"],
              ["ساعت کاری", "شنبه تا پنجشنبه، ۱۰ تا ۲۱"],
              ["تماس", "۰۰۰۰-۰۰۰۰-۰۰۰"],
            ].map(([k, v]) => (
              <div key={k} className="flex items-center justify-between gap-4 py-5">
                <dt className="text-lego-muted">{k}</dt>
                <dd className="font-bold">{v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </section>
    </>
  );
}
