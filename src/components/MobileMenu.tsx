"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuthLink } from "./useAuthLink";

export function MobileMenu({ links }: { links: { href: string; label: string }[] }) {
  const [open, setOpen] = useState(false);
  const authLink = useAuthLink();
  return (
    <div className="lg:hidden">
      <button aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} className="grid size-10 place-items-center rounded-full bg-ink text-white">
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full border-t border-sand-deep bg-white shadow-xl">
          <nav className="container-x flex flex-col py-4">
            {[...links, authLink].map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="border-b border-sand py-3 font-semibold text-ink">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </div>
  );
}
