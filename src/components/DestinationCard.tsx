import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Destination } from "@/lib/types";
import { SafeImage } from "./SafeImage";

export function DestinationCard({
  destination,
  tourCount,
  className = "",
}: {
  destination: Destination;
  tourCount?: number;
  className?: string;
}) {
  return (
    <Link
      href={`/destinations/${destination.slug}`}
      className={`group relative block min-h-64 overflow-hidden rounded-3xl ${className}`}
    >
      <SafeImage
        src={destination.image_url}
        alt={destination.name}
        sizes="(min-width: 1024px) 40vw, 100vw"
        className="transition duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-white">
        <div>
          <p className="text-sm font-semibold text-saffron">{destination.region ?? destination.country}</p>
          <h3 className="font-display text-2xl font-semibold md:text-3xl">{destination.name}</h3>
          {tourCount !== undefined && (
            <p className="mt-1 text-sm text-white/80">{tourCount} {tourCount === 1 ? "tour" : "tours"}</p>
          )}
        </div>
        <span className="grid size-11 place-items-center rounded-full bg-white/15 backdrop-blur transition group-hover:bg-saffron group-hover:text-ink">
          <ArrowUpRight size={20} />
        </span>
      </div>
    </Link>
  );
}
