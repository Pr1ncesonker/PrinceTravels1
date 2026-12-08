import type { Metadata } from "next";
import { getDestinations } from "@/lib/data";
import { PageHero } from "@/components/PageHero";
import { DestinationCard } from "@/components/DestinationCard";

// Pre-built and refreshed every 5 minutes (admin edits refresh it at once).
export const revalidate = 300;

export const metadata: Metadata = { title: "Destinations" };

export default async function DestinationsPage() {
  const destinations = await getDestinations();
  const regions = Array.from(new Set(destinations.map((d) => d.region ?? "Other")));
  return (
    <>
      <PageHero title="Destinations" subtitle="Holy towns, hill stations and Himalayan valleys of Uttarakhand and Himachal." crumbs={[{ label: "Destinations" }]} />
      <div className="container-x space-y-16 py-16">
        {regions.map((region) => (
          <section key={region}>
            <h2 className="font-display text-3xl font-semibold">{region}</h2>
            <div className="mt-6 grid auto-rows-[18rem] gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {destinations.filter((d) => (d.region ?? "Other") === region).map((d) => (
                <DestinationCard key={d.id} destination={d} tourCount={d.tour_count} />
              ))}
            </div>
          </section>
        ))}
        {destinations.length === 0 && <p className="text-center text-ink-soft">No destinations yet.</p>}
      </div>
    </>
  );
}
