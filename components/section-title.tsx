export function SectionTitle({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-extrabold text-lego-red">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-black md:text-4xl">{title}</h2>
      {text && <p className="mt-3 leading-7 text-lego-ink/70">{text}</p>}
    </div>
  );
}
