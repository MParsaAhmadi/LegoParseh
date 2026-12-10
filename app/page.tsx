import Link from "next/link";
import Image from "next/image";
import { Hero } from "@/components/hero";
import { Reveal } from "@/components/reveal";
import { Brick } from "@/components/brick";
import { ProductCard } from "@/components/product-card";
import { SectionTitle } from "@/components/section-title";
import { categories, products } from "@/lib/products";

const features = [
  { title: "مشاوره‌ی انتخاب ست", text: "برای بچه‌ها و بزرگ‌ترها کمک می‌کنیم ست مناسب سن و سلیقه‌ت رو پیدا کنی.", color: "#d01012" },
  { title: "ست‌های اورجینال", text: "فقط محصولات اصل با بسته‌بندی سالم. (متن نمونه، بعداً جایگزین می‌شه.)", color: "#0055bf" },
  { title: "بسته‌بندی هدیه", text: "برای تولد و مناسبت‌ها، بسته‌بندی هدیه و کارت تبریک هم داریم.", color: "#ffcf00" },
];

export default function HomePage() {
  const featured = products.filter((p) => p.featured);

  return (
    <>
      <Hero />

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:py-24">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <SectionTitle title="خرید بر اساس دسته" />
            <Link href="/shop" className="text-sm font-extrabold underline underline-offset-8 hover:text-lego-red">
              همه‌ی دسته‌ها
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 md:gap-5 lg:grid-cols-6">
          {categories.map((c, i) => {
            const onColor = c.id === "creator" ? "#1b1b1b" : "#ffffff";
            return (
              <Reveal key={c.id} delay={i * 0.06}>
                <Link
                  href={`/shop?category=${c.id}`}
                  className="group flex aspect-[4/5] flex-col justify-between overflow-hidden rounded-2xl p-5 transition duration-300 hover:-translate-y-1"
                  style={{ background: c.color, color: onColor }}
                >
                  <div>
                    <h3 className="text-2xl font-black md:text-3xl">{c.label}</h3>
                    <p className="mt-2 line-clamp-2 text-sm leading-6 opacity-85">{c.description}</p>
                  </div>
                  <div className="flex items-end justify-between">
                    <Brick
                      color={onColor}
                      studs={3}
                      className="origin-bottom-left transition duration-300 group-hover:scale-110"
                    />
                    <span className="grid size-10 place-items-center rounded-full bg-black/10 text-lg transition group-hover:bg-black/20">
                      ←
                    </span>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Promo banners */}
      <section className="mx-auto grid max-w-7xl gap-5 px-5 pb-16 md:grid-cols-2 md:pb-24">
        <Reveal>
          <Link
            href="/shop?category=space"
            className="group relative flex min-h-[380px] overflow-hidden rounded-3xl bg-lego-yellow p-8 md:min-h-[460px] md:p-10"
          >
            <div className="relative z-10 max-w-[55%]">
              <p className="text-sm font-extrabold">ست‌های فضا</p>
              <h3 className="mt-3 text-3xl leading-tight font-black md:text-4xl">به ستاره‌ها سفر کن</h3>
              <span className="mt-6 inline-block border-b-2 border-lego-ink pb-1 font-extrabold">
                کشف کنید ←
              </span>
            </div>
            <div className="absolute inset-y-0 end-0 w-1/2">
              <Image
                src="/images/products/moon-rocket.jpg"
                alt=""
                fill
                sizes="50vw"
                className="object-cover object-center transition duration-700 group-hover:scale-105"
              />
            </div>
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <Link
            href="/shop?category=friends"
            className="group relative flex min-h-[380px] overflow-hidden rounded-3xl bg-lego-blue p-8 text-white md:min-h-[460px] md:p-10"
          >
            <div className="relative z-10 max-w-[55%]">
              <p className="text-sm font-extrabold text-lego-yellow">ساخت با دوستان</p>
              <h3 className="mt-3 text-3xl leading-tight font-black md:text-4xl">خانه‌ی ساحلی خودت رو بساز</h3>
              <span className="mt-6 inline-block border-b-2 border-white pb-1 font-extrabold">
                خرید ست ←
              </span>
            </div>
            <div className="absolute inset-y-0 end-0 w-1/2">
              <Image
                src="/images/products/beach-house.jpg"
                alt=""
                fill
                sizes="50vw"
                className="object-cover object-center transition duration-700 group-hover:scale-105"
              />
            </div>
          </Link>
        </Reveal>
      </section>

      {/* Featured products */}
      <section className="py-16 md:py-24">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 md:flex-row md:items-end">
          <Reveal>
            <SectionTitle title="محبوب‌ترین ست‌ها" />
          </Reveal>
          <Reveal delay={0.1}>
            <Link href="/shop" className="btn-lego btn-ghost">
              همه‌ی ست‌ها
            </Link>
          </Reveal>
        </div>

        <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-auto md:max-w-7xl md:grid md:grid-cols-4 md:overflow-visible md:px-5 md:pb-0">
          {featured.map((p, i) => (
            <div key={p.slug} className="w-[78%] shrink-0 snap-start sm:w-[46%] md:w-auto">
              <Reveal delay={i * 0.08} className="h-full">
                <ProductCard product={p} />
              </Reveal>
            </div>
          ))}
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto max-w-7xl px-5 py-16 md:py-24">
        <Reveal>
          <SectionTitle eyebrow="چرا لگو پارسه؟" title="ساختن، از همین‌جا شروع می‌شه" />
        </Reveal>
        <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {features.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.1}>
              <div className="border-t-4 pt-7" style={{ borderColor: f.color }}>
                <h3 className="text-xl font-extrabold">{f.title}</h3>
                <p className="mt-3 leading-7 text-lego-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Testimonials (dark) */}
      <section className="bg-lego-ink py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl px-5">
          <Reveal>
            <p className="text-6xl leading-none font-black text-lego-yellow">“</p>
            <blockquote className="mt-4 max-w-4xl text-3xl leading-snug font-black md:text-5xl">
              فروشنده‌ها خیلی راهنمایی کردن. ست پسرم رو با عشق ساختیم!
            </blockquote>
            <p className="mt-6 font-bold text-white/70">مریم · مشتری</p>
          </Reveal>

          <div className="mt-14 grid gap-8 border-t border-white/15 pt-10 md:grid-cols-2">
            {[
              { name: "علی", text: "نظر نمونه‌ی مشتری. اینجا بعداً نظرات واقعی نمایش داده می‌شه." },
              { name: "سارا", text: "یک جای عالی برای طرفداران حرفه‌ای لگو. حتماً دوباره سر می‌زنم." },
            ].map((t, i) => (
              <Reveal key={t.name} delay={i * 0.1}>
                <figure>
                  <blockquote className="text-lg leading-8 text-white/85">{t.text}</blockquote>
                  <figcaption className="mt-4 font-bold text-white/60">{t.name}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Visit the store */}
      <section className="bg-lego-yellow">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:py-24">
          <Reveal>
            <h2 className="text-4xl leading-tight font-black md:text-6xl">بیا به فروشگاه سر بزن</h2>
            <p className="mt-5 max-w-md text-lg leading-8 text-lego-ink/75">
              ست‌ها رو از نزدیک ببین، با فروشنده‌ها صحبت کن و اولین ساختنی‌ت رو امروز شروع کن.
            </p>
            <div className="mt-8">
              <Link href="/shop" className="btn-lego">
                ورود به فروشگاه
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="grid gap-3">
              {[
                ["آدرس", "آدرس فروشگاه (نمونه)"],
                ["ساعت کاری", "شنبه تا پنجشنبه، ۱۰ تا ۲۱"],
                ["تماس", "۰۰۰۰-۰۰۰۰-۰۰۰"],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between gap-4 rounded-2xl bg-white p-6">
                  <dt className="font-bold text-lego-muted">{k}</dt>
                  <dd className="text-left font-extrabold">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>
    </>
  );
}
