import Link from "next/link";
import { Mail, Phone, UserRound } from "lucide-react";
import { getSession } from "@/lib/data";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/tours", label: "Tours" },
  { href: "/destinations", label: "Destinations" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export async function SiteHeader() {
  const session = await getSession();
  const isAdmin = session?.profile?.role === "admin";
  const authLink = session
    ? { href: isAdmin ? "/admin" : "/account", label: isAdmin ? "Admin" : "My account" }
    : { href: "/login", label: "Sign in" };

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-ink text-sm text-white/80 md:block">
        <div className="container-x flex h-10 items-center justify-between">
          <div className="flex gap-6">
            <a href="tel:+919000000000" className="flex items-center gap-2 hover:text-saffron"><Phone size={14} /> +91 90000 00000</a>
            <a href="mailto:hello@princetravels.example" className="flex items-center gap-2 hover:text-saffron"><Mail size={14} /> hello@princetravels.example</a>
          </div>
          <p>Mon – Sat, 9:00 am to 7:00 pm IST</p>
        </div>
      </div>
      <div className="relative border-b border-sand-deep bg-white/95 backdrop-blur">
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="font-semibold text-ink transition hover:text-lagoon">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 lg:flex">
            <Link href={authLink.href} className="flex items-center gap-2 font-semibold text-ink hover:text-lagoon">
              <UserRound size={18} /> {authLink.label}
            </Link>
            <Link href="/tours" className="btn btn-primary">Plan a trip</Link>
          </div>
          <MobileMenu links={LINKS} authLink={authLink} />
        </div>
      </div>
    </header>
  );
}
