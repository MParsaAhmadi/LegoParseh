const items = [
  "ارسال سریع",
  "ست‌های اورجینال",
  "مشاوره‌ی انتخاب ست",
  "بسته‌بندی هدیه",
  "ست‌های تازه هر هفته",
];

/** Promo bar with an infinite horizontal marquee. */
export function Ticker() {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden bg-lego-ink py-2.5 text-sm font-bold text-white" aria-hidden>
      <div className="ticker flex w-max whitespace-nowrap">
        {row.map((text, i) => (
          <span key={i} className="flex items-center gap-3 pe-12">
            <span className="size-2 rounded-full bg-lego-yellow" />
            {text}
          </span>
        ))}
      </div>
    </div>
  );
}
