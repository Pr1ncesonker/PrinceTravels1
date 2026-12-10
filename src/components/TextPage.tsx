import { PageHero } from "./PageHero";

export type TextSection = { heading: string; body: (string | string[])[] };

// Simple page of headed sections. A string is a paragraph; an array is a bullet list.
export function TextPage({ title, subtitle, updated, sections }: { title: string; subtitle?: string; updated?: string; sections: TextSection[] }) {
  return (
    <>
      <PageHero title={title} subtitle={subtitle} crumbs={[{ label: title }]} />
      <article className="container-x max-w-3xl py-16">
        {updated && <p className="text-sm text-ink-soft">Last updated: {updated}</p>}
        {sections.map((s) => (
          <section key={s.heading} className="mt-10 first:mt-4">
            <h2 className="font-display text-2xl font-semibold">{s.heading}</h2>
            <div className="mt-3 space-y-3 text-ink-soft">
              {s.body.map((b, i) =>
                Array.isArray(b) ? (
                  <ul key={i} className="list-disc space-y-1.5 pl-5">
                    {b.map((li) => <li key={li}>{li}</li>)}
                  </ul>
                ) : (
                  <p key={i}>{b}</p>
                ),
              )}
            </div>
          </section>
        ))}
      </article>
    </>
  );
}
