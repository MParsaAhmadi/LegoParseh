const items = [
  "ارسال سریع",
  "ست‌های اورجینال",
  "مشاوره‌ی انتخاب ست",
  "بسته‌بندی هدیه",
  "ساخت با هم",
  "ست‌های تازه هر هفته",
];

/** Infinite horizontal marquee of perks. */
export function Ticker() {
  const row = [...items, ...items];
  return (
    <div className="stud-dark overflow-hidden py-4 text-white" aria-hidden>
      <div className="ticker flex w-max text-lg font-extrabold whitespace-nowrap">
        {row.map((text, i) => (
          <span key={i} className="flex items-center gap-4 pe-10">
            <span className="size-3 rounded-full bg-lego-yellow shadow-[inset_0_-2px_0_rgba(0,0,0,.25)]" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
