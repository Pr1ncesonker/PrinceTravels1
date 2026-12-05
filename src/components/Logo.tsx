import Link from "next/link";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5" aria-label="PrinceTravels home">
      <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
        <circle cx="17" cy="17" r="17" fill="#e9962e" />
        <path d="M8 22.5 11 12l4 5 2-7 2 7 4-5 3 10.5z" fill="#0e2433" />
        <rect x="8" y="23.5" width="18" height="2.5" rx="1.25" fill="#0e2433" />
      </svg>
      <span className={`font-display text-2xl font-semibold tracking-tight ${light ? "text-white" : "text-ink"}`}>
        Prince<span className="text-saffron">Travels</span>
      </span>
    </Link>
  );
}
