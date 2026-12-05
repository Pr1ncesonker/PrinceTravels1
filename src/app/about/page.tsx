import type { Metadata } from "next";
import Link from "next/link";
import { Award, Globe2, Leaf, Users } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SafeImage } from "@/components/SafeImage";
import { SectionHeading } from "@/components/SectionHeading";

export const metadata: Metadata = { title: "About us" };

const VALUES = [
  { icon: Users, title: "Small groups", text: "Most departures cap at 16 guests so every guide knows your name." },
  { icon: Leaf, title: "Travel lightly", text: "We favour locally owned stays and guides, and offset every flight we book." },
  { icon: Globe2, title: "Local experts", text: "Partners in every destination who know the back roads and the best chai." },
  { icon: Award, title: "Award-worthy service", text: "A single trip designer from first call to your ride home." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero title="About PrinceTravels" subtitle="A small team of travellers planning big, beautiful trips." crumbs={[{ label: "About" }]} />
      <section className="container-x grid items-center gap-12 py-20 lg:grid-cols-2">
        <div className="relative aspect-[5/4] overflow-hidden rounded-[2.5rem]">
          <SafeImage src="https://images.unsplash.com/photo-1530521954074-e64f6810b32d?auto=format&fit=crop&w=1200&q=80" alt="Travellers with backpacks" sizes="(min-width: 1024px) 50vw, 100vw" />
        </div>
        <div>
          <SectionHeading eyebrow="Our story" title="Started with one road trip, now thousands" />
          <div className="prose-tour mt-6 text-lg text-ink-soft">
            <p>PrinceTravels began when a group of friends planned a Rajasthan road trip so well that other people started asking us to plan theirs.</p>
            <p>Today we design holidays across India, South-East Asia, the Middle East and Europe — but we still plan each one as if we were going ourselves.</p>
          </div>
          <Link href="/tours" className="btn btn-primary mt-8">See our tours</Link>
        </div>
      </section>
      <section className="bg-sand py-20">
        <div className="container-x">
          <SectionHeading center eyebrow="What we believe" title="How we travel" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }) => (
              <div key={title} className="rounded-3xl bg-white p-7">
                <Icon className="text-lagoon" size={30} />
                <h3 className="mt-4 text-lg font-bold">{title}</h3>
                <p className="mt-2 text-ink-soft">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
