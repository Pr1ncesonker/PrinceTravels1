import Link from "next/link";
import { Clock, MapPin, Users } from "lucide-react";
import type { Tour } from "@/lib/types";
import { formatDuration, formatPrice } from "@/lib/format";
import { SafeImage } from "./SafeImage";
import { Stars } from "./Stars";

export function TourCard({ tour }: { tour: Tour }) {
  const discount = tour.old_price && tour.old_price > tour.price
    ? Math.round(((tour.old_price - tour.price) / tour.old_price) * 100)
    : 0;
  return (
    <Link
      href={`/tours/${tour.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-[0_6px_30px_-12px_rgba(14,36,51,0.25)] transition hover:-translate-y-1 hover:shadow-[0_16px_40px_-14px_rgba(14,36,51,0.35)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <SafeImage
          src={tour.image_url}
          alt={tour.title}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="transition duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-bold capitalize text-ink backdrop-blur">
          {tour.category.replace("-", " ")}
        </span>
        {discount > 0 && (
          <span className="absolute right-4 top-4 rounded-full bg-saffron px-3 py-1 text-xs font-extrabold text-ink">
            {discount}% off
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        {tour.destination && (
          <p className="flex items-center gap-1.5 text-sm font-semibold text-lagoon">
            <MapPin size={15} /> {tour.destination.name}, {tour.destination.region ?? tour.destination.country}
          </p>
        )}
        <h3 className="font-display mt-2 text-xl font-semibold leading-snug text-ink group-hover:text-lagoon">
          {tour.title}
        </h3>
        {(tour.reviews_count ?? 0) > 0 && (
          <div className="mt-2 flex items-center gap-2 text-sm text-ink-soft">
            <Stars value={Number(tour.rating ?? 0)} />
            <span>({tour.reviews_count})</span>
          </div>
        )}
        <div className="mt-auto flex items-end justify-between border-t border-sand-deep pt-4 mt-5">
          <div className="flex gap-4 text-sm text-ink-soft">
            <span className="flex items-center gap-1.5"><Clock size={15} /> {formatDuration(tour.duration_days)}</span>
            {tour.group_size && <span className="flex items-center gap-1.5"><Users size={15} /> {tour.group_size}</span>}
          </div>
          <div className="text-right">
            {discount > 0 && <p className="text-xs text-ink-soft line-through">{formatPrice(tour.old_price)}</p>}
            <p className={tour.price > 0 ? "text-lg font-extrabold text-ink" : "text-sm font-bold text-lagoon"}>{formatPrice(tour.price)}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
