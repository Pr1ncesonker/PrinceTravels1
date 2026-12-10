const STYLES: Record<string, string> = {
  new: "bg-saffron/20 text-saffron-dark",
  contacted: "bg-lagoon-light text-lagoon",
  closed: "bg-ink/10 text-ink-soft",
  pending: "bg-saffron/20 text-saffron-dark",
  confirmed: "bg-lagoon-light text-lagoon",
  completed: "bg-emerald-100 text-emerald-800",
  cancelled: "bg-red-50 text-red-700",
  approved: "bg-lagoon-light text-lagoon",
  waiting: "bg-saffron/20 text-saffron-dark",
};

export function StatusBadge({ status }: { status: string }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${STYLES[status] ?? STYLES.closed}`}>{status}</span>;
}
