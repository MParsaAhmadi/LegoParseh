import { Reveal } from "@/components/reveal";
import { SectionTitle } from "@/components/section-title";

export const metadata = { title: "درباره ما" };

const values = [
  { title: "خلاقیت", text: "هر کسی می‌تونه بسازه. فقط کافیه شروع کنه." },
  { title: "کیفیت", text: "فقط محصولات اصل. (متن نمونه، بعداً جایگزین می‌شه.)" },
  { title: "کنار هم", text: "فروشگاهی برای بچه‌ها، خانواده‌ها و طرفداران لگو." },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pt-12 pb-24 md:pt-20">
      <Reveal>
        <SectionTitle
          title="لگو پارسه"
          text="این متن نمونه است. داستان فروشگاه و چشم‌انداز شما اینجا قرار می‌گیرد."
        />
      </Reveal>

      <div className="mt-20 grid gap-12 md:grid-cols-3">
        {values.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.1}>
            <h3 className="text-xl font-bold">{v.title}</h3>
            <p className="mt-3 leading-7 text-lego-muted">{v.text}</p>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
