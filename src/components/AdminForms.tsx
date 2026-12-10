"use client";

import { useActionState } from "react";
import { addReview, importExternalImages, savePost, saveDestination } from "@/app/actions/admin";
import type { Destination, Post, Tour } from "@/lib/types";
import { Area, Field, ImageField } from "./FormFields";
import { FormMessage } from "./FormMessage";
import { SubmitButton } from "./SubmitButton";

export function DestinationForm({ destination }: { destination?: Destination }) {
  const [state, action] = useActionState(saveDestination, undefined);
  return (
    <form action={action} className="space-y-6 rounded-3xl bg-white p-6">
      {destination && <input type="hidden" name="id" value={destination.id} />}
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Name" name="name" defaultValue={destination?.name} required />
        <Field label="URL slug (optional)" name="slug" defaultValue={destination?.slug} />
        <Field label="State / region" name="region" defaultValue={destination?.region ?? "Uttarakhand"} />
        <Field label="Country" name="country" defaultValue={destination?.country ?? "India"} />
      </div>
      <ImageField label="Picture" name="image_url" defaultValue={destination?.image_url} folder="destinations" />
      <Area label="Description" name="description" rows={4} defaultValue={destination?.description} />
      <label className="flex items-center gap-2 font-semibold">
        <input type="checkbox" name="featured" defaultChecked={destination?.featured ?? false} className="size-4 accent-lagoon" /> Show on home page
      </label>
      <FormMessage state={state} />
      <SubmitButton pendingText="Saving…">{destination ? "Save changes" : "Create destination"}</SubmitButton>
    </form>
  );
}

export function PostForm({ post }: { post?: Post }) {
  const [state, action] = useActionState(savePost, undefined);
  return (
    <form action={action} className="space-y-6 rounded-3xl bg-white p-6">
      {post && <input type="hidden" name="id" value={post.id} />}
      <div className="grid gap-4 md:grid-cols-2">
        <Field label="Title" name="title" defaultValue={post?.title} required />
        <Field label="URL slug (optional)" name="slug" defaultValue={post?.slug} />
        <Field label="Author" name="author" defaultValue={post?.author ?? "Shree Yatraa Team"} />
        <Field label="Publish date" name="published_at" type="date" defaultValue={(post?.published_at ?? new Date().toISOString()).slice(0, 10)} />
      </div>
      <ImageField label="Cover picture" name="cover_url" defaultValue={post?.cover_url} folder="blog" />
      <Area label="Short summary" name="excerpt" rows={2} defaultValue={post?.excerpt} />
      <Area label="Article" name="content" rows={14} defaultValue={post?.content} hint="Leave a blank line between paragraphs." />
      <FormMessage state={state} />
      <SubmitButton pendingText="Saving…">{post ? "Save changes" : "Publish post"}</SubmitButton>
    </form>
  );
}

export function AddReviewForm({ tours }: { tours: Pick<Tour, "id" | "title">[] }) {
  const [state, action] = useActionState(addReview, undefined);
  return (
    <form action={action} className="space-y-4 rounded-3xl bg-white p-6">
      <h2 className="font-display text-2xl font-semibold">Add a review</h2>
      <p className="text-sm text-ink-soft">For reviews customers gave you on WhatsApp, Google or in person. Only add real reviews.</p>
      <div className="grid gap-4 md:grid-cols-3">
        <Field label="Customer name" name="name" required />
        <Field label="City" name="location" />
        <div>
          <label className="label" htmlFor="rating">Stars</label>
          <select id="rating" name="rating" defaultValue="5" className="field">
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className="label" htmlFor="tour_id">Trip (optional)</label>
        <select id="tour_id" name="tour_id" defaultValue="" className="field">
          <option value="">General review</option>
          {tours.map((t) => <option key={t.id} value={t.id}>{t.title}</option>)}
        </select>
      </div>
      <Area label="Review" name="quote" rows={3} />
      <FormMessage state={state} />
      <SubmitButton pendingText="Saving…">Add review</SubmitButton>
    </form>
  );
}

export function ImportImagesButton() {
  const [state, action] = useActionState(importExternalImages, undefined);
  return (
    <form action={action} className="space-y-3">
      <SubmitButton className="btn btn-dark" pendingText="Moving pictures… this can take a minute">Move pictures to our storage</SubmitButton>
      <FormMessage state={state} />
    </form>
  );
}
