import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-4">
          <Logo light />
          <p className="text-white/70">
            Handcrafted holidays across India and the world — planned by people who have been there.
          </p>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold">Explore</h4>
          <ul className="mt-4 space-y-2 text-white/70">
            <li><Link href="/tours" className="hover:text-saffron">All tours</Link></li>
            <li><Link href="/destinations" className="hover:text-saffron">Destinations</Link></li>
            <li><Link href="/tours?category=honeymoon" className="hover:text-saffron">Honeymoon packages</Link></li>
            <li><Link href="/blog" className="hover:text-saffron">Travel journal</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold">Get in touch</h4>
          <ul className="mt-4 space-y-3 text-white/70">
            <li className="flex gap-2"><MapPin size={18} className="mt-0.5 shrink-0 text-saffron" /> 2nd Floor, Sample Towers, Connaught Place, New Delhi</li>
            <li className="flex gap-2"><Phone size={18} className="shrink-0 text-saffron" /> +91 90000 00000</li>
            <li className="flex gap-2"><Mail size={18} className="shrink-0 text-saffron" /> hello@princetravels.example</li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold">Travel deals in your inbox</h4>
          <p className="mt-4 mb-4 text-white/70">One short email a month. No spam.</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-sm text-white/60 md:flex-row">
          <p>© {new Date().getFullYear()} PrinceTravels. All rights reserved.</p>
          <p>Sample content for demonstration.</p>
        </div>
      </div>
    </footer>
  );
}
