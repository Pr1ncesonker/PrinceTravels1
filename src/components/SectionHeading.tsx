export function SectionHeading({
  eyebrow,
  title,
  text,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <span className={`eyebrow ${light ? "!text-saffron" : ""}`}>{eyebrow}</span>
      <h2 className={`font-display mt-3 text-3xl font-semibold leading-tight md:text-5xl ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {text && <p className={`mt-4 text-base md:text-lg ${light ? "text-white/75" : "text-ink-soft"}`}>{text}</p>}
    </div>
  );
}
