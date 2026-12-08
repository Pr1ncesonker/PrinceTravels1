import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { SafeImage } from "@/components/SafeImage";
import { getDestinations, getTours } from "@/lib/data";

// Pre-built and refreshed every 5 minutes (admin edits refresh it at once).
export const revalidate = 300;

export const metadata: Metadata = { title: "Gallery", description: "Photos from our Chardham, Uttarakhand and Himachal trips." };

export default async function GalleryPage() {
  const [tours, destinations] = await Promise.all([getTours(), getDestinations()]);
  const seen = new Set<string>();
  const photos: { src: string; alt: string }[] = [];
  for (const item of [
    ...destinations.map((d) => ({ src: d.image_url, alt: d.name })),
    ...tours.flatMap((t) => [{ src: t.image_url, alt: t.title }, ...t.gallery.map((g) => ({ src: g, alt: t.title }))]),
  ]) {
    if (item.src && !seen.has(item.src)) {
      seen.add(item.src);
      photos.push({ src: item.src, alt: item.alt });
    }
  }

  return (
    <>
      <PageHero title="Gallery" subtitle="Moments from the temples, valleys and roads we travel." crumbs={[{ label: "Gallery" }]} />
      <section className="container-x py-16">
        {photos.length === 0 ? (
          <p className="rounded-3xl border border-dashed border-ink/20 p-10 text-center text-ink-soft">Photos are on their way.</p>
        ) : (
          <div className="columns-1 gap-5 sm:columns-2 lg:columns-3">
            {photos.map((p, i) => (
              <figure key={p.src} className="mb-5 break-inside-avoid overflow-hidden rounded-3xl">
                <div className={`relative ${i % 3 === 0 ? "aspect-[4/5]" : "aspect-[4/3]"}`}>
                  <SafeImage src={p.src} alt={p.alt} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" />
                </div>
                <figcaption className="bg-sand px-4 py-3 text-sm font-semibold text-ink">{p.alt}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
