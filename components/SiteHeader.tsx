import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="font-serif text-xl font-semibold text-stone-950">
          VowInvite
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-stone-600 sm:flex">
          <Link href="/#templates" className="hover:text-stone-950">
            Templates
          </Link>
          <Link href="/#how" className="hover:text-stone-950">
            How it works
          </Link>
          <Link href="/#pricing" className="hover:text-stone-950">
            Pricing
          </Link>
        </nav>
        <Link
          href="/create"
          className="rounded-full bg-stone-950 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-900"
        >
          Create
        </Link>
      </div>
    </header>
  );
}
