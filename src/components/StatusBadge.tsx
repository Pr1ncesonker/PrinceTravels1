const STYLES: Record<string, string> = {
  new: "bg-saffron/20 text-saffron-dark",
  contacted: "bg-lagoon-light text-lagoon",
  closed: "bg-ink/10 text-ink-soft",
};

export function StatusBadge({ status }: { status: string }) {
  return <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${STYLES[status] ?? STYLES.closed}`}>{status}</span>;
}
