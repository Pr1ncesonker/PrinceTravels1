import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPostBySlug } from "@/lib/data";
import { formatDate } from "@/lib/format";
import { PageHero } from "@/components/PageHero";

// Pre-built and refreshed every 5 minutes (admin edits refresh it at once).
export const revalidate = 300;

// Build each page on its first visit, then keep it cached.
export function generateStaticParams() {
  return [];
}

type Params = Promise<{ slug: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const post = await getPostBySlug((await params).slug);
  return { title: post?.title ?? "Blog", description: post?.excerpt ?? undefined };
}

export default async function PostPage({ params }: { params: Params }) {
  const post = await getPostBySlug((await params).slug);
  if (!post) notFound();
  return (
    <>
      <PageHero title={post.title} image={post.cover_url} crumbs={[{ href: "/blog", label: "Blog" }, { label: post.title }]} />
      <article className="container-x max-w-3xl py-16">
        <p className="text-sm font-semibold text-lagoon">{formatDate(post.published_at)} · {post.author}</p>
        <p className="font-display mt-4 text-2xl leading-snug">{post.excerpt}</p>
        <div className="prose-tour mt-8 text-lg leading-relaxed text-ink-soft">
          {(post.content ?? "").split(/\n\s*\n/).map((p, i) => <p key={i}>{p}</p>)}
        </div>
        <Link href="/blog" className="btn btn-ghost mt-12 text-ink">← Back to the blog</Link>
      </article>
    </>
  );
}
