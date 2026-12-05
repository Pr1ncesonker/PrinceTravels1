"use client";

import { Heart } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toggleWishlist } from "@/app/actions/site";

export function WishlistButton({ tourId, path, initial }: { tourId: string; path: string; initial: boolean }) {
  const [saved, setSaved] = useState(initial);
  const [pending, start] = useTransition();
  const router = useRouter();
  return (
    <button
      type="button"
      disabled={pending}
      onClick={() =>
        start(async () => {
          const res = await toggleWishlist(tourId, path);
          if ("error" in res && res.error === "login") router.push(`/login?next=${encodeURIComponent(path)}`);
          else if ("saved" in res) setSaved(Boolean(res.saved));
        })
      }
      className="btn btn-ghost w-full text-ink"
    >
      <Heart size={18} className={saved ? "fill-red-500 text-red-500" : ""} />
      {saved ? "Saved to wishlist" : "Add to wishlist"}
    </button>
  );
}
