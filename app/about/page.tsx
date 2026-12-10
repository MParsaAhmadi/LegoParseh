import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";

export const metadata = { title: "درباره ما" };

const values = [
  { title: "خلاقیت", text: "ما باور داریم هر کسی می‌تونه بسازه. فقط کافیه شروع کنه." },
  { title: "کیفیت", text: "فقط محصولات اصل. (متن نمونه، بعداً با اطلاعات واقعی جایگزین می‌شه.)" },
  { title: "کنار هم بودن", text: "فروشگاهی برای بچه‌ها، خانواده‌ها و طرفداران حرفه‌ای لگو." },
];

export default function AboutPage() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-5 py-16 md:py-28">
        <Reveal>
          <SectionTitle
            eyebrow="درباره‌ی ما"
            title="لگو پارسه؛ جایی برای ساختن"
            text="این متن نمونه است. داستان فروشگاه، تاریخچه و چشم‌انداز شما اینجا قرار می‌گیرد."
          />
        </Reveal>
      </section>

      <section className="border-t border-black/10">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3 md:py-20">
          {values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.1}>
              <div className="border-t-4 border-lego-ink pt-6">
                <h3 className="text-2xl font-black">{v.title}</h3>
                <p className="mt-3 leading-7 text-lego-muted">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-lego-blue text-white">
        <div className="mx-auto max-w-7xl px-5 py-16 md:py-24">
          <Reveal>
            <h2 className="text-4xl font-black md:text-6xl">بیا به فروشگاه سر بزن</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/85">
              آدرس، ساعت کاری و شماره تماس فروشگاه اینجا نمایش داده می‌شه. (فعلاً نمونه است.)
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
