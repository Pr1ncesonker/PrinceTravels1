import { SafeImage } from "./SafeImage";

export function AuthShell({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <div className="grid min-h-[calc(100vh-7.5rem)] lg:grid-cols-2">
      <div className="relative hidden lg:block">
        <SafeImage src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=1400&q=80" alt="Alpine lake" sizes="50vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-transparent" />
        <p className="font-display absolute bottom-12 left-12 right-12 text-4xl font-semibold text-white">
          Save trips, track enquiries and travel smarter.
        </p>
      </div>
      <div className="flex items-center justify-center px-5 py-16">
        <div className="w-full max-w-md">
          <h1 className="font-display text-4xl font-semibold">{title}</h1>
          <p className="mt-2 mb-8 text-ink-soft">{text}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
