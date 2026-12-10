import { PostForm } from "@/components/AdminForms";

export const metadata = { title: "New post" };

export default function NewPost() {
  return (
    <div className="space-y-6">
      <h1 className="font-display text-4xl font-semibold">New blog post</h1>
      <PostForm />
    </div>
  );
}
