import Link from "next/link";
import { Plus } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/format";
import type { Post } from "@/lib/types";

export const metadata = { title: "Manage blog" };

export default async function AdminPosts() {
  const supabase = (await createClient())!;
  const { data } = await supabase.from("posts").select("*").order("published_at", { ascending: false });
  const posts = (data ?? []) as Post[];
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-4xl font-semibold">Blog</h1>
        <Link href="/admin/posts/new" className="btn btn-primary"><Plus size={18} /> New post</Link>
      </div>
      <ul className="divide-y divide-sand-deep rounded-3xl bg-white">
        {posts.map((p) => (
          <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 p-5">
            <div>
              <p className="font-bold">{p.title}</p>
              <p className="text-sm text-ink-soft">{formatDate(p.published_at)} · {p.author}{new Date(p.published_at) > new Date() && " · Scheduled"}</p>
            </div>
            <Link href={`/admin/posts/${p.id}`} className="font-bold text-lagoon">Edit</Link>
          </li>
        ))}
        {posts.length === 0 && <li className="p-6 text-ink-soft">No posts yet.</li>}
      </ul>
    </div>
  );
}
