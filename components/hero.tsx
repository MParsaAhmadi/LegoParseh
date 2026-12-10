import Link from "next/link";
import { Brick } from "./brick";

// Listed bottom → top. The bottom brick drops first.
const tower = [
  { color: "#006cb7", studs: 4 },
  { color: "#ffd500", studs: 2 },
  { color: "#e3000b", studs: 4 },
  { color: "#00963f", studs: 3 },
  { color: "#ff8c1a", studs: 2 },
];

const stats = [
  { value: "۱۲۰۰+", label: "ست در فروشگاه" },
  { value: "۵۰۰۰+", label: "مشتری راضی" },
  { value: "۴.۹", label: "امتیاز مشتریان" },
];

const delay = (s: number) => ({ "--delay": `${s}s` }) as React.CSSProperties;

export function Hero() {
  return (
    <section className="stud-bg relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
        <div>
          <div className="anim-rise" style={delay(0.05)}>
            <span className="inline-flex items-center gap-2 rounded-full bg-lego-yellow px-4 py-1.5 text-sm font-bold">
              <span className="size-2.5 rounded-full bg-lego-red" />
              فروشگاه تخصصی لگو
            </span>
          </div>

          <h1
            className="anim-rise mt-5 text-4xl leading-tight font-black md:text-6xl"
            style={delay(0.15)}
          >
            ساختن رو از <span className="text-lego-red">امروز</span> شروع کن
          </h1>

          <p
            className="anim-rise mt-5 max-w-lg text-lg leading-8 text-lego-ink/70"
            style={delay(0.25)}
          >
            از ست‌های کوچک تا ساختنی‌های حرفه‌ای؛ برای بچه‌ها، نوجوان‌ها و طرفداران
            حرفه‌ای لگو.
          </p>

          <div className="anim-rise mt-8 flex flex-wrap gap-4" style={delay(0.35)}>
            <Link href="/shop" className="btn-lego">
              مشاهده فروشگاه
            </Link>
            <Link href="/about" className="btn-lego btn-ghost">
              درباره ما
            </Link>
          </div>

          <dl className="anim-rise mt-12 grid max-w-md grid-cols-3 gap-4" style={delay(0.45)}>
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white p-4 shadow-sm">
                <dt className="text-xs text-lego-ink/60">{s.label}</dt>
                <dd className="mt-1 text-2xl font-black text-lego-blue">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Animated brick tower */}
        <div className="relative flex h-[440px] items-end justify-center">
          <div className="anim-float flex flex-col-reverse items-center">
            {tower.map((b, i) => (
              <div
                key={i}
                className="anim-drop"
                style={{
                  ...delay(0.4 + i * 0.25),
                  "--tilt": `${i % 2 ? 8 : -8}deg`,
                } as React.CSSProperties}
              >
                <Brick color={b.color} studs={b.studs} />
              </div>
            ))}
          </div>
          <div className="absolute bottom-0 h-5 w-72 rounded-[50%] bg-lego-ink/10 blur-md" />
        </div>
      </div>
    </section>
  );
}
