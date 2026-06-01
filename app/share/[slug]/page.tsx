import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { connectToDatabase } from "@/lib/mongodb";
import Event from "@/models/Event";
import type { EventResponse } from "@/types/event";

type SharePageProps = {
  params: Promise<{ slug: string }>;
};

async function getEvent(slug: string) {
  await connectToDatabase();
  return Event.findOne({ slug }).lean<EventResponse>();
}

export default async function SharePage({ params }: SharePageProps) {
  const { slug } = await params;
  const event = await getEvent(slug);

  if (!event) {
    notFound();
  }

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const eventUrl = `${baseUrl}/event/${event.slug}`;
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=${encodeURIComponent(eventUrl)}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(`You're invited: ${event.title} ${eventUrl}`)}`;

  return (
    <main className="min-h-screen bg-stone-50 text-stone-950">
      <SiteHeader />
      <section className="mx-auto grid min-h-[calc(100vh-4rem)] max-w-6xl items-center gap-8 px-4 py-10 sm:px-6 lg:grid-cols-[1fr_0.8fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-800">Website ready</p>
          <h1 className="mt-3 font-serif text-5xl leading-tight sm:text-7xl">{event.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
            Your event website is live. Share the link, open it for preview, or download the QR code.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/event/${event.slug}`} className="rounded-full bg-stone-950 px-5 py-3 text-sm font-bold text-white hover:bg-rose-900">
              View website
            </Link>
            <a href={whatsappUrl} target="_blank" rel="noreferrer" className="rounded-full border border-stone-300 px-5 py-3 text-sm font-bold text-stone-900 hover:border-stone-950">
              Share on WhatsApp
            </a>
          </div>
          <div className="mt-8 rounded-lg border border-stone-200 bg-white p-4 text-sm text-stone-700 shadow-sm">
            {eventUrl}
          </div>
        </div>

        <div className="rounded-lg border border-stone-200 bg-white p-6 text-center shadow-sm">
          <Image
            src={qrUrl}
            alt={`QR code for ${event.title}`}
            width={320}
            height={320}
            className="mx-auto aspect-square w-64 rounded-md"
          />
          <a
            href={qrUrl}
            download={`${event.slug}-qr.png`}
            className="mt-5 inline-flex rounded-full bg-rose-900 px-5 py-3 text-sm font-bold text-white hover:bg-rose-950"
          >
            Download QR
          </a>
        </div>
      </section>
    </main>
  );
}
