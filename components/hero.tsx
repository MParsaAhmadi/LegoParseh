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
      {/* Decorative floating bricks */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div
          className="anim-float absolute top-14 start-[5%] hidden rotate-[-14deg] opacity-70 md:block"
          style={{ animationDelay: "0.4s" }}
        >
          <Brick color="#006cb7" studs={2} />
        </div>
        <div
          className="anim-float absolute top-28 end-[3%] hidden rotate-12 opacity-70 sm:block"
          style={{ animationDelay: "1.2s" }}
        >
          <Brick color="#00963f" studs={3} />
        </div>
        <div
          className="anim-float absolute bottom-16 start-[46%] hidden rotate-6 opacity-60 lg:block"
          style={{ animationDelay: "2s" }}
        >
          <Brick color="#ff8c1a" studs={2} />
        </div>
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pt-10 pb-14 md:grid-cols-2 md:gap-12 md:pt-20 md:pb-28">
        <div>
          <div className="anim-rise" style={delay(0.05)}>
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-bold shadow-sm ring-1 ring-lego-ink/5">
              <span className="size-2.5 animate-pulse rounded-full bg-lego-red" />
              فروشگاه تخصصی لگو در شهر شما
            </span>
          </div>

          <h1
            className="anim-rise mt-6 text-[2.6rem] leading-[1.2] font-black sm:text-5xl md:text-6xl"
            style={delay(0.15)}
          >
            ساختن رو از{" "}
            <span className="rounded-2xl bg-lego-yellow px-3 text-lego-ink [box-decoration-break:clone]">
              امروز
            </span>{" "}
            شروع کن
          </h1>

          <p
            className="anim-rise mt-6 max-w-lg text-base leading-8 text-lego-ink/70 md:text-lg"
            style={delay(0.25)}
          >
            از ست‌های کوچک تا ساختنی‌های حرفه‌ای؛ برای بچه‌ها، نوجوان‌ها و طرفداران
            حرفه‌ای لگو.
          </p>

          <div
            className="anim-rise mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4"
            style={delay(0.35)}
          >
            <Link href="/shop" className="btn-lego w-full sm:w-auto">
              مشاهده فروشگاه
            </Link>
            <Link href="/about" className="btn-lego btn-ghost w-full sm:w-auto">
              درباره ما
            </Link>
          </div>

          <dl className="anim-rise mt-10 grid max-w-md grid-cols-3 gap-3 md:gap-4" style={delay(0.45)}>
            {stats.map((s) => (
              <div key={s.label} className="rounded-2xl bg-white p-3 shadow-sm md:p-4">
                <dt className="text-[11px] leading-4 text-lego-ink/60 md:text-xs">{s.label}</dt>
                <dd className="mt-1 text-xl font-black text-lego-blue md:text-2xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Animated brick tower */}
        <div className="relative flex h-[380px] items-end justify-center md:h-[480px]">
          <div className="absolute bottom-16 size-72 rounded-full bg-lego-yellow/40 blur-3xl" />
          <div className="anim-float relative flex origin-bottom scale-90 flex-col-reverse items-center md:scale-100">
            {tower.map((b, i) => (
              <div
                key={i}
                className="anim-drop"
                style={
                  {
                    ...delay(0.4 + i * 0.25),
                    "--tilt": `${i % 2 ? 8 : -8}deg`,
                  } as React.CSSProperties
                }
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
