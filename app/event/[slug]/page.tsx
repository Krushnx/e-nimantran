import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { connectToDatabase } from "@/lib/mongodb";
import Event from "@/models/Event";
import { EventTemplateView } from "@/components/templates/EventTemplateView";
import type { EventResponse } from "@/types/event";

type EventPageProps = {
  params: Promise<{ slug: string }>;
};

async function getEvent(slug: string) {
  await connectToDatabase();
  const event = await Event.findOne({ slug }).lean<EventResponse>();
  return event;
}

export async function generateMetadata({ params }: EventPageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEvent(slug);

  if (!event) {
    return {
      title: "Event not found",
    };
  }

  return {
    title: event.title,
    description: event.description,
    openGraph: {
      title: event.title,
      description: event.description,
      images: [event.coverImage],
    },
  };
}

export default async function EventPage({ params }: EventPageProps) {
  const { slug } = await params;
  const event = await getEvent(slug);

  if (!event) {
    notFound();
  }

  return <EventTemplateView event={JSON.parse(JSON.stringify(event))} />;
}
