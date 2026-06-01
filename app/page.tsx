import Link from "next/link";
import Image from "next/image";
import { SiteHeader } from "@/components/SiteHeader";
import { TemplateCard } from "@/components/TemplateCard";

const demoImages = [
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1523438885200-e635ba2c371e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80",
];

export default function Home() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-950">
      <SiteHeader />

      <section className="relative overflow-hidden bg-white">
        <Image
          src={demoImages[0]}
          alt="Elegant decorated wedding dining table"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-stone-950/54" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-6xl flex-col justify-center px-4 py-20 sm:px-6">
          <div className="max-w-3xl text-white">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-amber-200">
              Event websites in 5 minutes
            </p>
            <h1 className="mt-5 font-serif text-5xl leading-[1.02] sm:text-7xl">
              Create a beautiful event website guests can open instantly.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/84">
              Choose a premium template, add your details and photos, then share a live link with a QR code.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href="/create"
                className="rounded-full bg-white px-6 py-3 text-sm font-bold text-stone-950 transition hover:bg-amber-100"
              >
                Start creating
              </Link>
              <a
                href="#templates"
                className="rounded-full border border-white/60 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10"
              >
                View templates
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="templates" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-800">Templates</p>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl">Pick the mood, keep the flow fast.</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          <TemplateCard
            id="traditional"
            name="Traditional"
            description="Warm, festive, and ideal for weddings, engagements, and family celebrations."
            accent="bg-[linear-gradient(135deg,#7f1d1d,#f59e0b)]"
          />
          <TemplateCard
            id="modern"
            name="Modern"
            description="Minimal layouts for birthdays, corporate events, reunions, and clean invites."
            accent="bg-[linear-gradient(135deg,#18181b,#d4d4d8)]"
          />
          <TemplateCard
            id="premium"
            name="Premium"
            description="A luxury look for high-touch celebrations with bold photography."
            accent="bg-[linear-gradient(135deg,#1c1917,#f5d78e)]"
          />
        </div>
      </section>

      <section id="how" className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-800">How it works</p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl">From form to invite link without a dashboard.</h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {["Choose template", "Fill event details", "Upload photos", "Share QR code"].map((step, index) => (
                <div key={step} className="rounded-lg border border-stone-200 p-5">
                  <span className="text-sm font-bold text-rose-800">0{index + 1}</span>
                  <h3 className="mt-8 font-serif text-2xl">{step}</h3>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid gap-5 md:grid-cols-3">
          {demoImages.map((image, index) => (
            <Image
              key={image}
              src={image}
              alt={`Event website demo ${index + 1}`}
              width={700}
              height={875}
              sizes="(max-width: 768px) 100vw, 33vw"
              className="aspect-[4/5] w-full rounded-lg object-cover shadow-sm"
            />
          ))}
        </div>
      </section>

      <section id="pricing" className="bg-stone-950 px-4 py-16 text-white sm:px-6 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-amber-200">MVP pricing</p>
            <h2 className="mt-3 font-serif text-4xl">Launch your event page today.</h2>
          </div>
          <Link
            href="/create"
            className="w-fit rounded-full bg-white px-6 py-3 text-sm font-bold text-stone-950 transition hover:bg-amber-100"
          >
            Create now
          </Link>
        </div>
      </section>
    </main>
  );
}
