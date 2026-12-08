import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getDestinationBySlug, getTours } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { TourCard } from "@/components/TourCard";

// Pre-built and refreshed every 5 minutes (admin edits refresh it at once).
export const revalidate = 300;

// Build each page on its first visit, then keep it cached.
export function generateStaticParams() {
  return [];
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const d = await getDestinationBySlug((await params).slug);
  return { title: d ? `${d.name} tours` : "Destination" };
}

export default async function DestinationPage({ params }: { params: Params }) {
  const { slug } = await params;
  const destination = await getDestinationBySlug(slug);
  if (!destination) notFound();
  const tours = await getTours({ destination: slug });
  return (
    <>
      <PageHero
        title={destination.name}
        subtitle={destination.description ?? undefined}
        image={destination.image_url}
        crumbs={[{ href: "/destinations", label: "Destinations" }, { label: destination.name }]}
      />
      <div className="container-x py-16">
        <h2 className="font-display text-3xl font-semibold">Tours in {destination.name}</h2>
        {tours.length > 0 ? (
          <div className="mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {tours.map((t) => <TourCard key={t.id} tour={t} />)}
          </div>
        ) : (
          <div className="mt-8 rounded-3xl bg-sand p-10 text-center">
            <p className="text-lg">We&apos;re still designing packages for {destination.name}.</p>
            <Link href="/contact" className="btn btn-primary mt-5">Ask for a custom itinerary</Link>
          </div>
        )}
      </div>
    </>
  );
}
