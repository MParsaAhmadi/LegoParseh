export function SectionTitle({
  eyebrow,
  title,
  text,
  light,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  light?: boolean;
}) {
  return (
    <div className="max-w-2xl">
      {eyebrow && (
        <p className={`text-sm font-extrabold ${light ? "text-lego-yellow" : "text-lego-red"}`}>{eyebrow}</p>
      )}
      <h2 className="mt-2 text-4xl leading-tight font-black tracking-tight md:text-5xl">{title}</h2>
      {text && <p className={`mt-4 text-lg leading-8 ${light ? "text-white/70" : "text-lego-muted"}`}>{text}</p>}
    </div>
  );
}
