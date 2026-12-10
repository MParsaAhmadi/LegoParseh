import Link from "next/link";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { Brick } from "@/components/brick";
import { ProductCard } from "@/components/product-card";
import { SectionTitle } from "@/components/section-title";
import { categories, products } from "@/lib/products";

const features = [
  { title: "مشاوره‌ی انتخاب ست", text: "برای بچه‌ها و بزرگ‌ترها، کمک می‌کنیم ست مناسب سن و سلیقه‌ت رو پیدا کنی.", color: "#e3000b" },
  { title: "ست‌های اورجینال", text: "فقط محصولات اصل و بسته‌بندی سالم. نمونه‌ی متن، بعداً با اطلاعات واقعی جایگزین می‌شه.", color: "#006cb7" },
  { title: "بسته‌بندی هدیه", text: "برای تولد و مناسبت‌ها، بسته‌بندی رنگی و کارت تبریک هم داریم.", color: "#ffd500" },
];

const testimonials = [
  { name: "علی", text: "نظر نمونه‌ی مشتری. اینجا بعداً نظرات واقعی نمایش داده می‌شه." },
  { name: "مریم", text: "فروشنده‌ها خیلی راهنمایی کردن. ست پسرم رو با عشق ساختیم!" },
  { name: "سارا", text: "یک جای عالی برای طرفداران حرفه‌ای لگو. حتماً دوباره سر می‌زنم." },
];

export default function HomePage() {
  const featured = products.filter((p) => p.featured);

  return (
    <>
      <Hero />

      {/* Categories */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <SectionTitle eyebrow="دسته‌بندی" title="هر ماجراجویی، یک دسته" />
        </Reveal>
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-6">
          {categories.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.06}>
              <Link
                href={`/shop?category=${c.id}`}
                className="group block h-full rounded-3xl border-b-8 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                style={{ borderColor: c.color }}
              >
                <div className="mx-auto mb-4 flex h-16 items-end justify-center">
                  <Brick
                    color={c.color}
                    studs={3}
                    className="transition-transform duration-300 group-hover:-translate-y-1"
                  />
                </div>
                <h3 className="font-extrabold">{c.label}</h3>
                <p className="mt-1 text-xs leading-5 text-lego-ink/60">{c.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="bg-white/60 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal>
              <SectionTitle eyebrow="پیشنهاد ویژه" title="محبوب‌ترین ست‌ها" />
            </Reveal>
            <Reveal delay={0.1}>
              <Link href="/shop" className="btn-lego btn-ghost">
                همه‌ی ست‌ها
              </Link>
            </Reveal>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <SectionTitle eyebrow="چرا لگو پارسه؟" title="بیشتر از یک فروشگاه" />
        </Reveal>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl bg-white p-7 shadow-sm">
                <Brick color={f.color} studs={2} />
                <h3 className="mt-6 text-xl font-extrabold">{f.title}</h3>
                <p className="mt-3 leading-7 text-lego-ink/70">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="stud-bg py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <SectionTitle eyebrow="نظر مشتری‌ها" title="از زبان کسانی که ساختن" />
          </Reveal>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <figure className="h-full rounded-3xl bg-white p-7 shadow-sm">
                  <div className="text-4xl leading-none text-lego-red">“</div>
                  <blockquote className="mt-2 leading-8 text-lego-ink/80">{t.text}</blockquote>
                  <figcaption className="mt-6 font-extrabold">{t.name}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-lego-yellow p-10 text-center md:p-16">
            <h2 className="text-3xl font-black md:text-5xl">امروز یه ساختنی جدید شروع کن</h2>
            <p className="mx-auto mt-4 max-w-xl leading-8 text-lego-ink/75">
              همین حالا فروشگاه رو بگرد و اولین ستت رو انتخاب کن.
            </p>
            <div className="mt-8 flex justify-center">
              <Link href="/shop" className="btn-lego">
                ورود به فروشگاه
              </Link>
            </div>
            <div className="pointer-events-none absolute -bottom-6 -start-6 opacity-20">
              <Brick color="#1b1b1f" studs={4} />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
