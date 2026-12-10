import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { NewsletterForm } from "./NewsletterForm";
import { SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-auto bg-ink text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="space-y-4">
          <Logo light />
          <p className="text-white/70">
            Chardham Yatra, Uttarakhand tours and taxi services from Haridwar — with our own fleet and over 11 years of experience.
          </p>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold">Explore</h4>
          <ul className="mt-4 space-y-2 text-white/70">
            <li><Link href="/tours" className="hover:text-saffron">All tours</Link></li>
            <li><Link href="/destinations" className="hover:text-saffron">Destinations</Link></li>
            <li><Link href="/tours?category=pilgrimage" className="hover:text-saffron">Pilgrimage tours</Link></li>
            <li><Link href="/tours?category=day-trip" className="hover:text-saffron">Day trips</Link></li>
            <li><Link href="/gallery" className="hover:text-saffron">Gallery</Link></li>
            <li><Link href="/blog" className="hover:text-saffron">Travel blog</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold">Help</h4>
          <ul className="mt-4 space-y-2 text-white/70">
            <li><Link href="/taxi" className="hover:text-saffron">Taxi &amp; Tempo Traveller</Link></li>
            <li><Link href="/services" className="hover:text-saffron">Our services</Link></li>
            <li><Link href="/faq" className="hover:text-saffron">FAQ</Link></li>
            <li><Link href="/about" className="hover:text-saffron">About us</Link></li>
            <li><Link href="/terms" className="hover:text-saffron">Terms &amp; conditions</Link></li>
            <li><Link href="/cancellation-policy" className="hover:text-saffron">Cancellation &amp; refunds</Link></li>
            <li><Link href="/privacy" className="hover:text-saffron">Privacy policy</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold">Get in touch</h4>
          <ul className="mt-4 space-y-3 text-white/70">
            <li className="flex gap-2"><MapPin size={18} className="mt-0.5 shrink-0 text-saffron" /> {SITE.address}</li>
            <li className="flex gap-2"><Phone size={18} className="shrink-0 text-saffron" /> <a href={SITE.phoneHref} className="hover:text-saffron">{SITE.phone}</a></li>
            <li className="flex gap-2"><Mail size={18} className="shrink-0 text-saffron" /> <a href={`mailto:${SITE.email}`} className="break-all hover:text-saffron">{SITE.email}</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-lg font-semibold">Yatra updates in your inbox</h4>
          <p className="mt-4 mb-4 text-white/70">One short email a month. No spam.</p>
          <NewsletterForm />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col justify-between gap-2 py-6 text-sm text-white/60 md:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name} by {SITE.legalName}. All rights reserved.</p>
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="pb-16 hover:text-saffron md:pb-0">Instagram @bhawanitravels_</a>
        </div>
      </div>
    </footer>
  );
}
