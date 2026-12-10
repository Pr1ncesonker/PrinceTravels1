import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/format";
import type { Booking } from "@/lib/types";
import { StatusBadge } from "@/components/StatusBadge";
import { ImportImagesButton } from "@/components/AdminForms";

export const metadata = { title: "Admin dashboard" };

export default async function AdminHome() {
  const supabase = (await createClient())!;
  const count = async (table: string, filter?: [string, string | boolean]) => {
    let q = supabase.from(table).select("*", { count: "exact", head: true });
    if (filter) q = q.eq(filter[0], filter[1]);
    const { count } = await q;
    return count ?? 0;
  };
  const today = new Date().toISOString().slice(0, 10);
  const [pending, newEnquiries, waitingReviews, tours, customers, subscribers, upcoming, external] = await Promise.all([
    count("bookings", ["status", "pending"]),
    count("enquiries", ["status", "new"]),
    count("testimonials", ["approved", false]),
    count("tours"),
    count("profiles"),
    count("newsletter_subscribers"),
    supabase
      .from("bookings")
      .select("*, tour:tours(title, slug)")
      .in("status", ["pending", "confirmed"])
      .gte("travel_date", today)
      .order("travel_date")
      .limit(8),
    supabase.from("tours").select("id", { count: "exact", head: true }).not("image_url", "like", "%/storage/v1/object/public/media/%"),
  ]);
  const stats = [
    { label: "Pending bookings", value: pending, href: "/admin/bookings?status=pending", hot: pending > 0 },
    { label: "New enquiries", value: newEnquiries, href: "/admin/enquiries?status=new", hot: newEnquiries > 0 },
    { label: "Reviews to approve", value: waitingReviews, href: "/admin/reviews", hot: waitingReviews > 0 },
    { label: "Tours", value: tours, href: "/admin/tours" },
    { label: "Registered users", value: customers, href: "/admin/customers" },
    { label: "Subscribers", value: subscribers, href: "/admin/subscribers" },
  ];
  const trips = (upcoming.data ?? []) as Booking[];

  return (
    <div className="space-y-8">
      <h1 className="font-display text-4xl font-semibold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((s) => (
          <Link key={s.label} href={s.href} className={`rounded-3xl p-6 transition hover:-translate-y-0.5 ${s.hot ? "bg-saffron/20" : "bg-white"}`}>
            <p className="text-sm font-bold uppercase tracking-wider text-ink-soft">{s.label}</p>
            <p className="font-display mt-2 text-4xl font-semibold">{s.value}</p>
          </Link>
        ))}
      </div>
      <section className="rounded-3xl bg-white p-6">
        <div className="flex items-center justify-between">
          <h2 className="font-display text-2xl font-semibold">Upcoming trips</h2>
          <Link href="/admin/bookings" className="font-bold text-lagoon">All bookings</Link>
        </div>
        <ul className="mt-4 divide-y divide-sand-deep">
          {trips.map((b) => (
            <li key={b.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <p className="font-bold">
                  {formatDate(b.travel_date)} · {b.kind === "taxi" ? `Taxi ${b.pickup ?? ""}${b.drop_point ? ` → ${b.drop_point}` : ""}` : b.tour?.title ?? "Tour"}
                </p>
                <p className="text-sm text-ink-soft">{b.name} · {b.phone} · {b.adults + b.children} pax · {b.reference}</p>
              </div>
              <StatusBadge status={b.status} />
            </li>
          ))}
          {trips.length === 0 && <li className="py-3 text-ink-soft">No upcoming trips.</li>}
        </ul>
      </section>
      {(external.count ?? 0) > 0 && (
        <section className="rounded-3xl bg-white p-6">
          <h2 className="font-display text-2xl font-semibold">Pictures on another website</h2>
          <p className="mt-2 text-ink-soft">
            {external.count} tour picture{external.count === 1 ? " is" : "s are"} still loaded from another website (such as the old travelwithbhawani.com).
            Move them into this site&apos;s own storage so they keep working if that site goes away.
          </p>
          <div className="mt-4"><ImportImagesButton /></div>
        </section>
      )}
    </div>
  );
}
