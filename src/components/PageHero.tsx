import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { SafeImage } from "./SafeImage";

export function PageHero({
  title,
  subtitle,
  image,
  crumbs = [],
}: {
  title: string;
  subtitle?: string;
  image?: string | null;
  crumbs?: { href?: string; label: string }[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-ink">
      <div className="absolute inset-0 -z-10 opacity-60">
        <SafeImage src={image ?? "https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=2000&q=80"} alt="" priority />
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/70 to-ink/20" />
      <div className="container-x py-20 text-white md:py-28">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-white/70">
          <Link href="/" className="hover:text-saffron">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronRight size={14} />
              {c.href ? <Link href={c.href} className="hover:text-saffron">{c.label}</Link> : <span className="text-saffron">{c.label}</span>}
            </span>
          ))}
        </nav>
        <h1 className="font-display mt-4 max-w-3xl text-4xl font-semibold leading-tight md:text-6xl">{title}</h1>
        {subtitle && <p className="mt-4 max-w-2xl text-lg text-white/80">{subtitle}</p>}
      </div>
    </section>
  );
}
