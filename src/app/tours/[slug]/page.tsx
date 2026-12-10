import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, Clock, Gauge, MapPin, Users, X } from "lucide-react";
import { getTourBySlug, getTourReviews, getTours } from "@/lib/data";
import { formatDate, formatDuration, formatPrice } from "@/lib/format";
import { PageHero } from "@/components/PageHero";
import { SafeImage } from "@/components/SafeImage";
import { Stars } from "@/components/Stars";
import { BookingForm } from "@/components/BookingForm";
import { ReviewForm } from "@/components/ReviewForm";
import { JsonLd } from "@/components/JsonLd";
import { SITE, whatsappLink } from "@/lib/site";
import { WishlistButton } from "@/components/WishlistButton";
import { TourCard } from "@/components/TourCard";

type Params = Promise<{ slug: string }>;

// Pre-built and refreshed every 5 minutes (admin edits refresh it at once).
export const revalidate = 300;

// Build each page on its first visit, then keep it cached.
export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const tour = await getTourBySlug((await params).slug);
  return { title: tour?.title ?? "Tour", description: tour?.summary ?? undefined };
}

export default async function TourPage({ params }: { params: Params }) {
  const { slug } = await params;
  const tour = await getTourBySlug(slug);
  if (!tour) notFound();

  const [relatedAll, reviews] = await Promise.all([getTours({ category: tour.category }, 4), getTourReviews(tour.id)]);
  const related = relatedAll.filter((t) => t.id !== tour.id).slice(0, 3);

  const facts = [
    { icon: Clock, label: "Duration", value: formatDuration(tour.duration_days) },
    { icon: Users, label: "Group size", value: tour.group_size ? `Up to ${tour.group_size}` : "Flexible" },
    { icon: Gauge, label: "Difficulty", value: tour.difficulty ?? "Easy" },
    { icon: MapPin, label: "Destination", value: tour.destination?.name ?? "—" },
  ];

  return (
    <>
      <PageHero
        title={tour.title}
        subtitle={tour.summary ?? undefined}
        image={tour.image_url}
        crumbs={[{ href: "/tours", label: "Tours" }, { label: tour.title }]}
      />
      <div className="container-x grid gap-12 py-16 lg:grid-cols-[1fr_24rem]">
        <article>
          <div className="flex flex-wrap items-center gap-3 text-ink-soft">
            {(tour.reviews_count ?? 0) > 0 && (
              <>
                <Stars value={Number(tour.rating ?? 0)} size={18} />
                <span className="font-semibold text-ink">{Number(tour.rating ?? 0).toFixed(1)}</span>
                <span>({tour.reviews_count} reviews)</span>
              </>
            )}
            <span className="rounded-full bg-lagoon-light px-3 py-1 text-sm font-bold capitalize text-lagoon">{tour.category.replace("-", " ")}</span>
          </div>

          <dl className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="rounded-2xl bg-sand p-4">
                <Icon className="text-lagoon" size={22} />
                <dt className="mt-2 text-xs font-bold uppercase tracking-wider text-ink-soft">{label}</dt>
                <dd className="font-bold">{value}</dd>
              </div>
            ))}
          </dl>

          <section className="mt-12">
            <h2 className="font-display text-3xl font-semibold">Overview</h2>
            <div className="prose-tour mt-4 text-lg leading-relaxed text-ink-soft">
              {(tour.description ?? "").split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
            </div>
          </section>

          {tour.highlights.length > 0 && (
            <section className="mt-12">
              <h2 className="font-display text-3xl font-semibold">Highlights</h2>
              <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                {tour.highlights.map((h) => (
                  <li key={h} className="flex gap-3 rounded-2xl border border-sand-deep p-4">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-saffron text-ink"><Check size={16} /></span>
                    {h}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {tour.itinerary.length > 0 && (
            <section className="mt-12">
              <h2 className="font-display text-3xl font-semibold">Day-by-day itinerary</h2>
              <ol className="mt-6 space-y-3">
                {tour.itinerary.map((d) => (
                  <li key={d.day}>
                    <details className="group rounded-2xl border border-sand-deep bg-white p-5 open:bg-sand/50" open={d.day === 1}>
                      <summary className="flex cursor-pointer list-none items-center gap-4">
                        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-ink text-sm font-bold text-white">D{d.day}</span>
                        <span className="text-lg font-bold">{d.title}</span>
                        <span className="ml-auto text-2xl text-lagoon transition group-open:rotate-45">+</span>
                      </summary>
                      <p className="mt-3 pl-16 text-ink-soft">{d.details}</p>
                    </details>
                  </li>
                ))}
              </ol>
            </section>
          )}

          <section className="mt-12 grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl bg-lagoon-light/60 p-6">
              <h3 className="font-display text-2xl font-semibold">Included</h3>
              <ul className="mt-4 space-y-2">
                {tour.includes.length === 0 && <li className="text-ink-soft">Shared with your quote.</li>}
                {tour.includes.map((x) => <li key={x} className="flex gap-2"><Check className="mt-0.5 shrink-0 text-lagoon" size={18} /> {x}</li>)}
              </ul>
            </div>
            <div className="rounded-3xl bg-red-50 p-6">
              <h3 className="font-display text-2xl font-semibold">Not included</h3>
              <ul className="mt-4 space-y-2">
                {tour.excludes.length === 0 && <li className="text-ink-soft">Shared with your quote.</li>}
                {tour.excludes.map((x) => <li key={x} className="flex gap-2"><X className="mt-0.5 shrink-0 text-red-500" size={18} /> {x}</li>)}
              </ul>
            </div>
          </section>

          {tour.gallery.length > 0 && (
            <section className="mt-12">
              <h2 className="font-display text-3xl font-semibold">Gallery</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {tour.gallery.map((src) => (
                  <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                    <SafeImage src={src} alt={tour.title} sizes="(min-width: 640px) 50vw, 100vw" />
                  </div>
                ))}
              </div>
            </section>
          )}
        </article>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-3xl bg-ink p-6 text-white">
            {tour.price > 0 ? (
              <>
                <p className="text-sm text-white/70">Starting from</p>
                <p className="flex items-baseline gap-3">
                  <span className="font-display text-4xl font-semibold text-saffron">{formatPrice(tour.price)}</span>
                  {tour.old_price && tour.old_price > tour.price && <span className="text-white/50 line-through">{formatPrice(tour.old_price)}</span>}
                </p>
                <p className="text-sm text-white/70">per person</p>
              </>
            ) : (
              <>
                <p className="font-display text-3xl font-semibold text-saffron">Price on request</p>
                <p className="mt-1 text-sm text-white/70">Depends on group size, vehicle and hotels. Get a free quote.</p>
              </>
            )}
            <a href={whatsappLink(`Hi, I'd like a quote for ${tour.title}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-primary mt-5 w-full justify-center">Ask on WhatsApp</a>
            <a href="#book" className="btn btn-ghost mt-3 w-full justify-center text-white">Book this trip</a>
          </div>
          <div id="book" className="scroll-mt-28 rounded-3xl border border-sand-deep bg-white p-6">
            <h2 className="font-display text-2xl font-semibold">Book this trip</h2>
            <p className="mt-1 text-sm text-ink-soft">Send your dates — we confirm availability and price before you pay anything.</p>
            <div className="mt-5">
              <BookingForm kind="tour" tourId={tour.id} tourTitle={tour.title} />
            </div>
          </div>
          <WishlistButton tourId={tour.id} path={`/tours/${tour.slug}`} />
        </aside>
      </div>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: tour.title,
          description: tour.summary ?? tour.description ?? undefined,
          image: tour.image_url ?? undefined,
          url: `${SITE.url}/tours/${tour.slug}`,
          provider: { "@type": "TravelAgency", name: SITE.name, telephone: SITE.phone },
          itinerary: {
            "@type": "ItemList",
            itemListElement: tour.itinerary.map((d) => ({ "@type": "ListItem", position: d.day, name: d.title, description: d.details })),
          },
          ...(tour.price > 0 ? { offers: { "@type": "Offer", price: tour.price, priceCurrency: "INR" } } : {}),
          ...((tour.reviews_count ?? 0) > 0
            ? { aggregateRating: { "@type": "AggregateRating", ratingValue: tour.rating, reviewCount: tour.reviews_count } }
            : {}),
        }}
      />
      <section className="container-x pb-16">
        <h2 className="font-display text-3xl font-semibold">Traveller reviews</h2>
        {reviews.length === 0 ? (
          <p className="mt-3 text-ink-soft">No reviews for this trip yet.</p>
        ) : (
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {reviews.map((r) => (
              <figure key={r.id} className="rounded-3xl bg-sand p-6">
                <Stars value={r.rating} />
                <blockquote className="mt-3 text-ink">&ldquo;{r.quote}&rdquo;</blockquote>
                <figcaption className="mt-4 text-sm text-ink-soft">
                  <span className="font-bold text-ink">{r.name}</span>
                  {r.location && ` · ${r.location}`} · {formatDate(r.created_at)}
                </figcaption>
              </figure>
            ))}
          </div>
        )}
        <div className="mt-8 max-w-2xl">
          <ReviewForm tourId={tour.id} path={`/tours/${tour.slug}`} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-sand py-16">
          <div className="container-x">
            <h2 className="font-display text-3xl font-semibold">You may also like</h2>
            <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((t) => <TourCard key={t.id} tour={t} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
