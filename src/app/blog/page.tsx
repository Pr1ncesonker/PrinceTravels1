import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { PageHero } from "@/components/PageHero";
import { SafeImage } from "@/components/SafeImage";

export const metadata: Metadata = { title: "Travel journal" };

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <>
      <PageHero title="Travel journal" subtitle="Guides, packing lists and stories from the road." crumbs={[{ label: "Journal" }]} />
      <div className="container-x grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.id} href={`/blog/${p.slug}`} className="group">
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl">
              <SafeImage src={p.cover_url} alt={p.title} sizes="(min-width: 1024px) 33vw, 100vw" className="transition duration-500 group-hover:scale-105" />
            </div>
            <p className="mt-4 text-sm font-semibold text-lagoon">{formatDate(p.published_at)} · {p.author}</p>
            <h2 className="font-display mt-2 text-2xl font-semibold group-hover:text-lagoon">{p.title}</h2>
            <p className="mt-2 text-ink-soft">{p.excerpt}</p>
          </Link>
        ))}
        {posts.length === 0 && <p className="text-ink-soft">No posts yet.</p>}
      </div>
    </>
  );
}
