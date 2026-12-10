import Link from "next/link";
import { Hero } from "@/components/hero";
import { Ticker } from "@/components/ticker";
import { Reveal } from "@/components/reveal";
import { Brick } from "@/components/brick";
import { ProductCard } from "@/components/product-card";
import { SectionTitle } from "@/components/section-title";
import { categories, products } from "@/lib/products";

const steps = [
  { n: "۱", title: "انتخاب کن", text: "از بین دسته‌ها و ست‌ها، همونی که دلت می‌خواد رو پیدا کن.", color: "#e3000b" },
  { n: "۲", title: "بساز", text: "با دفترچه‌ی راهنما یا کمک فروشنده، قدم‌به‌قدم بساز.", color: "#ffd500" },
  { n: "۳", title: "لذت ببر", text: "ساختنی‌ات رو به نمایش بذار یا با دوستات بازی کن.", color: "#00963f" },
];

const features = [
  { title: "مشاوره‌ی انتخاب ست", text: "برای بچه‌ها و بزرگ‌ترها کمک می‌کنیم ست مناسب سن و سلیقه‌ت رو پیدا کنی.", color: "#e3000b" },
  { title: "ست‌های اورجینال", text: "فقط محصولات اصل با بسته‌بندی سالم. (نمونه‌ی متن، بعداً جایگزین می‌شه.)", color: "#006cb7" },
  { title: "بسته‌بندی هدیه", text: "برای تولد و مناسبت‌ها، بسته‌بندی رنگی و کارت تبریک هم داریم.", color: "#ffd500" },
];

const testimonials = [
  { name: "علی", text: "نظر نمونه‌ی مشتری. اینجا بعداً نظرات واقعی نمایش داده می‌شه.", color: "#006cb7" },
  { name: "مریم", text: "فروشنده‌ها خیلی راهنمایی کردن. ست پسرم رو با عشق ساختیم!", color: "#ff6fae" },
  { name: "سارا", text: "یک جای عالی برای طرفداران حرفه‌ای لگو. حتماً دوباره سر می‌زنم.", color: "#00963f" },
];

export default function HomePage() {
  const featured = products.filter((p) => p.featured);

  return (
    <>
      <Hero />
      <Ticker />

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Reveal>
          <SectionTitle eyebrow="دسته‌بندی" title="هر ماجراجویی، یک دسته" />
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-6">
          {categories.map((c, i) => {
            const onColor = c.id === "creator" ? "#1b1b1f" : "#ffffff";
            return (
              <Reveal key={c.id} delay={i * 0.06}>
                <Link
                  href={`/shop?category=${c.id}`}
                  className="group block h-full overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-lego-ink/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div
                    className="relative flex h-28 items-center justify-center overflow-hidden"
                    style={{ background: c.color }}
                  >
                    <div
                      aria-hidden
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage: `radial-gradient(circle, ${onColor} 3px, transparent 4px)`,
                        backgroundSize: "24px 24px",
                      }}
                    />
                    <Brick
                      color={onColor}
                      studs={3}
                      className="relative transition-transform duration-300 group-hover:-translate-y-1 group-hover:scale-110"
                    />
                  </div>
                  <div className="p-4 md:p-5">
                    <h3 className="font-extrabold">{c.label}</h3>
                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-lego-ink/60">
                      {c.description}
                    </p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* How it works (dark section) */}
      <section className="stud-dark py-16 text-white md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <p className="text-sm font-extrabold text-lego-yellow">چطور کار می‌کنه؟</p>
            <h2 className="mt-2 text-3xl font-black md:text-4xl">سه قدم تا اولین ساختنی‌ت</h2>
          </Reveal>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.12}>
                <div className="relative h-full rounded-3xl bg-white/5 p-7 ring-1 ring-white/10">
                  <div
                    className="grid size-16 place-items-center rounded-2xl text-3xl font-black text-white shadow-[inset_0_-6px_0_rgba(0,0,0,.25)]"
                    style={{ background: s.color }}
                  >
                    {s.n}
                  </div>
                  <h3 className="mt-6 text-xl font-extrabold">{s.title}</h3>
                  <p className="mt-3 leading-7 text-white/70">{s.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products: swipeable on mobile, grid on desktop */}
      <section className="py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <Reveal>
              <SectionTitle eyebrow="پیشنهاد ویژه" title="محبوب‌ترین ست‌ها" />
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/shop" className="btn-lego btn-ghost w-full md:w-auto">
                همه‌ی ست‌ها
              </Link>
            </Reveal>
          </div>
        </div>
        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 md:mx-auto md:grid md:max-w-6xl md:grid-cols-4 md:overflow-visible md:px-5 md:pb-0">
          {featured.map((p, i) => (
            <div key={p.slug} className="w-[78%] shrink-0 snap-center sm:w-[46%] md:w-auto">
              <Reveal delay={i * 0.08} className="h-full">
                <ProductCard product={p} />
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Reveal>
          <SectionTitle eyebrow="چرا لگو پارسه؟" title="بیشتر از یک فروشگاه" />
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1}>
              <div className="relative h-full overflow-hidden rounded-3xl bg-white p-7 shadow-sm ring-1 ring-lego-ink/5">
                <div className="absolute inset-x-0 top-0 h-1.5" style={{ background: f.color }} />
                <Brick color={f.color} studs={2} />
                <h3 className="mt-6 text-xl font-extrabold">{f.title}</h3>
                <p className="mt-3 leading-7 text-lego-ink/70">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="stud-bg py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <SectionTitle eyebrow="نظر مشتری‌ها" title="از زبان کسانی که ساختن" />
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3 md:gap-6">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <figure className="h-full rounded-3xl bg-white p-7 shadow-sm ring-1 ring-lego-ink/5">
                  <div className="flex items-center justify-between">
                    <span className="text-5xl leading-none font-black" style={{ color: t.color }}>
                      “
                    </span>
                    <span className="text-sm tracking-widest text-lego-orange">★★★★★</span>
                  </div>
                  <blockquote className="mt-3 leading-8 text-lego-ink/80">{t.text}</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 font-extrabold">
                    <span
                      className="grid size-10 place-items-center rounded-full text-white"
                      style={{ background: t.color }}
                    >
                      {t.name.charAt(0)}
                    </span>
                    {t.name}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-16 md:py-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-lego-yellow p-8 text-center md:p-16">
            <div aria-hidden className="absolute inset-0 opacity-30" style={{ backgroundImage: "radial-gradient(circle, rgba(27,27,31,.18) 3px, transparent 4px)", backgroundSize: "28px 28px" }} />
            <h2 className="relative text-3xl leading-tight font-black md:text-5xl">
              امروز یه ساختنی جدید شروع کن
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl leading-8 text-lego-ink/75">
              همین حالا فروشگاه رو بگرد و اولین ستت رو انتخاب کن.
            </p>
            <div className="relative mt-8 flex justify-center">
              <Link href="/shop" className="btn-lego w-full sm:w-auto">
                ورود به فروشگاه
              </Link>
            </div>
            <div aria-hidden className="pointer-events-none absolute -bottom-6 -start-6 opacity-20 md:opacity-30">
              <Brick color="#1b1b1f" studs={4} />
            </div>
            <div aria-hidden className="pointer-events-none absolute -top-4 -end-4 rotate-12 opacity-20">
              <Brick color="#e3000b" studs={2} />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
