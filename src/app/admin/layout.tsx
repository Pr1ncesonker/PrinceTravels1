import Link from "next/link";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/data";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/bookings", label: "Bookings" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/tours", label: "Tours" },
  { href: "/admin/destinations", label: "Destinations" },
  { href: "/admin/posts", label: "Blog" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/customers", label: "Customers" },
  { href: "/admin/subscribers", label: "Subscribers" },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) redirect("/login?next=/admin");
  if (session.profile?.role !== "admin") {
    return (
      <div className="container-x py-32 text-center">
        <h1 className="font-display text-4xl font-semibold">Admins only</h1>
        <p className="mt-3 text-ink-soft">Your account doesn&apos;t have access to the admin panel.</p>
        <Link href="/account" className="btn btn-primary mt-6">Go to my account</Link>
      </div>
    );
  }
  return (
    <div className="bg-sand/50">
      <div className="container-x grid gap-8 py-10 lg:grid-cols-[14rem_1fr]">
        <aside>
          <p className="eyebrow">Admin</p>
          <nav className="mt-4 flex gap-2 overflow-x-auto lg:flex-col">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} className="whitespace-nowrap rounded-xl bg-white px-4 py-3 font-semibold hover:bg-ink hover:text-white">
                {n.label}
              </Link>
            ))}
          </nav>
        </aside>
        <div className="min-w-0">{children}</div>
      </div>
    </div>
  );
}
