import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { AuthLink } from "./AuthLink";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { SITE, whatsappLink } from "@/lib/site";

const LINKS = [
  { href: "/tours", label: "Tours" },
  { href: "/taxi", label: "Taxi" },
  { href: "/destinations", label: "Destinations" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {

  return (
    <header className="sticky top-0 z-40">
      <div className="hidden bg-ink text-sm text-white/80 md:block">
        <div className="container-x flex h-10 items-center justify-between">
          <div className="flex gap-6">
            <a href={SITE.phoneHref} className="flex items-center gap-2 hover:text-saffron"><Phone size={14} /> {SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className="flex items-center gap-2 hover:text-saffron"><Mail size={14} /> {SITE.email}</a>
          </div>
          <p>Haridwar, Uttarakhand · {SITE.hours}</p>
        </div>
      </div>
      <div className="relative border-b border-sand-deep bg-white/95 backdrop-blur">
        <div className="container-x flex h-20 items-center justify-between gap-6">
          <Logo />
          <nav className="hidden items-center gap-6 xl:flex">
            {LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="font-semibold text-ink transition hover:text-lagoon">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="hidden items-center gap-3 xl:flex">
            <AuthLink />
            <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="btn btn-primary">Plan a trip</a>
          </div>
          <MobileMenu links={LINKS} />
        </div>
      </div>
    </header>
  );
}
