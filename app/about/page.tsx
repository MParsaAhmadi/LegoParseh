import { Brick } from "@/components/brick";
import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";

export const metadata = { title: "درباره ما" };

const values = [
  { title: "خلاقیت", text: "ما باور داریم هر کسی می‌تونه بسازه. فقط کافیه شروع کنه.", color: "#e3000b" },
  { title: "کیفیت", text: "فقط محصولات اصل. نمونه‌ی متن، بعداً با اطلاعات واقعی جایگزین می‌شه.", color: "#006cb7" },
  { title: "کنار هم بودن", text: "فروشگاهی برای بچه‌ها، خانواده‌ها و طرفداران حرفه‌ای لگو.", color: "#00963f" },
];

export default function AboutPage() {
  return (
    <div>
      <section className="stud-bg py-20">
        <div className="mx-auto max-w-6xl px-5">
          <Reveal>
            <SectionTitle
              eyebrow="درباره‌ی ما"
              title="لگو پارسه؛ جایی برای ساختن"
              text="این متن نمونه است. داستان فروشگاه، تاریخچه و چشم‌انداز شما اینجا قرار می‌گیرد."
            />
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <div className="h-full rounded-3xl bg-white p-7 shadow-sm">
                <Brick color={v.color} studs={3} />
                <h3 className="mt-6 text-xl font-extrabold">{v.title}</h3>
                <p className="mt-3 leading-7 text-lego-ink/70">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <Reveal>
          <div className="rounded-[2rem] bg-lego-blue p-10 text-white md:p-14">
            <h2 className="text-3xl font-black">بیا به فروشگاه سر بزن</h2>
            <p className="mt-4 max-w-xl leading-8 text-white/85">
              آدرس، ساعت کاری و شماره تماس فروشگاه اینجا نمایش داده می‌شه. (فعلاً نمونه است.)
            </p>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
