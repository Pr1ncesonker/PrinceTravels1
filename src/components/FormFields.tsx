"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2 } from "lucide-react";
import { getBrowserClient } from "@/lib/supabase/browser";

export function Field({ label, name, ...rest }: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <input id={name} name={name} className="field" {...rest} />
    </div>
  );
}

export function Area({ label, name, rows = 4, defaultValue, hint }: { label: string; name: string; rows?: number; defaultValue?: string | null; hint?: string }) {
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <textarea id={name} name={name} rows={rows} defaultValue={defaultValue ?? ""} className="field" />
      {hint && <p className="mt-1 text-xs text-ink-soft">{hint}</p>}
    </div>
  );
}

// Uploads a picture to the site's own storage (Supabase "media" bucket) and
// returns its public link. Only admins are allowed to upload.
async function uploadImage(file: File, folder: string) {
  if (file.size > 5 * 1024 * 1024) throw new Error("Pictures must be under 5 MB.");
  if (!file.type.startsWith("image/")) throw new Error("Choose a JPG, PNG or WebP picture.");
  const supabase = getBrowserClient();
  const ext = (file.name.split(".").pop() || "jpg").toLowerCase().replace(/[^a-z0-9]/g, "");
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const { error } = await supabase.storage.from("media").upload(path, file, { cacheControl: "31536000", contentType: file.type });
  if (error) throw new Error(error.message);
  return supabase.storage.from("media").getPublicUrl(path).data.publicUrl as string;
}

function UploadButton({ folder, multiple, onUploaded }: { folder: string; multiple?: boolean; onUploaded: (urls: string[]) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  return (
    <span className="inline-flex flex-col">
      <button type="button" disabled={busy} onClick={() => input.current?.click()} className="btn btn-ghost !px-4 !py-2 text-sm text-ink">
        {busy ? <Loader2 size={16} className="animate-spin" /> : <ImagePlus size={16} />} {busy ? "Uploading…" : "Upload"}
      </button>
      <input
        ref={input}
        type="file"
        accept="image/*"
        multiple={multiple}
        hidden
        onChange={async (e) => {
          const files = Array.from(e.target.files ?? []);
          if (!files.length) return;
          setBusy(true);
          setError("");
          try {
            const urls: string[] = [];
            for (const f of files) urls.push(await uploadImage(f, folder));
            onUploaded(urls);
          } catch (err) {
            setError((err as Error).message);
          } finally {
            setBusy(false);
            e.target.value = "";
          }
        }}
      />
      {error && <span className="mt-1 text-xs font-semibold text-red-700">{error}</span>}
    </span>
  );
}

export function ImageField({ label, name, defaultValue, folder }: { label: string; name: string; defaultValue?: string | null; folder: string }) {
  const [value, setValue] = useState(defaultValue ?? "");
  return (
    <div>
      <label className="label" htmlFor={name}>{label}</label>
      <div className="flex items-start gap-3">
        {value && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="size-12 shrink-0 rounded-xl object-cover" />
        )}
        <input id={name} name={name} value={value} onChange={(e) => setValue(e.target.value)} placeholder="Upload or paste a link" className="field" />
        <UploadButton folder={folder} onUploaded={(urls) => setValue(urls[0])} />
      </div>
    </div>
  );
}

export function GalleryField({ label, name, defaultValue, folder }: { label: string; name: string; defaultValue?: string; folder: string }) {
  const [value, setValue] = useState(defaultValue ?? "");
  return (
    <div>
      <div className="flex items-end justify-between gap-3">
        <label className="label" htmlFor={name}>{label}</label>
        <UploadButton folder={folder} multiple onUploaded={(urls) => setValue((v) => [v.trim(), ...urls].filter(Boolean).join("\n"))} />
      </div>
      <textarea id={name} name={name} rows={4} value={value} onChange={(e) => setValue(e.target.value)} className="field mt-2" />
      <p className="mt-1 text-xs text-ink-soft">One picture link per line. Uploads are added here.</p>
    </div>
  );
}
