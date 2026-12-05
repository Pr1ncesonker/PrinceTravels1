import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-32 text-center">
      <p className="eyebrow justify-center">Error 404</p>
      <h1 className="font-display mt-4 text-5xl font-semibold">This trail doesn&apos;t lead anywhere</h1>
      <p className="mt-4 text-ink-soft">The page you&apos;re after may have moved.</p>
      <Link href="/" className="btn btn-primary mt-8">Back home</Link>
    </div>
  );
}
