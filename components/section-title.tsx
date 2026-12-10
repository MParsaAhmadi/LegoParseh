export function SectionTitle({ title, text }: { title: string; text?: string }) {
  return (
    <div>
      <h2 className="text-3xl leading-tight font-black tracking-tight md:text-4xl">{title}</h2>
      {text && <p className="mt-3 max-w-lg leading-7 text-lego-muted">{text}</p>}
    </div>
  );
}
