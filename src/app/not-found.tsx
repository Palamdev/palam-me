import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
      <h1 className="font-sans text-8xl md:text-[12rem] font-semibold tracking-display text-gradient-animated leading-none">
        404
      </h1>
      <p className="text-muted text-lg mt-4 mb-8">
        Cette page n&apos;existe pas.
      </p>
      <Link
        href="/"
        className="bg-foreground text-background px-6 py-2.5 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
      >
        Retour à l&apos;accueil
      </Link>
    </div>
  );
}
