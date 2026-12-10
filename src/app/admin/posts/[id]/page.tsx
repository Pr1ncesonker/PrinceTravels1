import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { deletePost } from "@/app/actions/admin";
import type { Post } from "@/lib/types";
import { PostForm } from "@/components/AdminForms";
import { ConfirmButton } from "@/components/ConfirmButton";

export const metadata = { title: "Edit post" };

export default async function EditPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const supabase = (await createClient())!;
  const { data } = await supabase.from("posts").select("*").eq("id", id).maybeSingle();
  if (!data) notFound();
  const post = data as Post;
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-display text-4xl font-semibold">Edit post</h1>
        <div className="flex gap-3">
          <Link href={`/blog/${post.slug}`} className="btn btn-ghost text-ink">View live</Link>
          <form action={deletePost}>
            <input type="hidden" name="id" value={post.id} />
            <ConfirmButton message="Delete this post? This cannot be undone." className="btn bg-red-600 text-white hover:bg-red-700">Delete</ConfirmButton>
          </form>
        </div>
      </div>
      <PostForm post={post} />
    </div>
  );
}
