"use client";

import Image from "next/image";
import { useState } from "react";

type Props = {
  src: string | null | undefined;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

/** Fills its (relatively positioned) parent. Falls back to a gradient if the image fails. */
export function SafeImage({ src, alt, className = "", priority, sizes = "100vw" }: Props) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div
        aria-label={alt}
        role="img"
        className={`absolute inset-0 bg-gradient-to-br from-lagoon via-ink to-saffron-dark ${className}`}
      />
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  );
}
