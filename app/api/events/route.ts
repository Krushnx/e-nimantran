import { connectToDatabase } from "@/lib/mongodb";
import Event from "@/models/Event";
import {
  eventTemplates,
  eventTypes,
  type EventPayload,
} from "@/types/event";
import { createSlugCandidate } from "@/utils/slug";

export const runtime = "nodejs";

function badRequest(message: string) {
  return Response.json({ error: message }, { status: 400 });
}

function isValidString(value: unknown) {
  return typeof value === "string" && value.trim().length > 0;
}

function isStringArray(value: unknown) {
  return (
    Array.isArray(value) &&
    value.length > 0 &&
    value.every((item) => typeof item === "string" && item.trim().length > 0)
  );
}

function isOptionalStringArray(value: unknown) {
  return (
    value === undefined ||
    (Array.isArray(value) &&
      value.every((item) => typeof item === "string" && item.trim().length > 0))
  );
}

function validatePayload(payload: Partial<EventPayload>) {
  if (!isValidString(payload.title)) return "Event title is required.";
  if (!eventTypes.includes(payload.eventType!)) return "Valid event type is required.";
  if (!eventTemplates.includes(payload.template!)) return "Valid template is required.";
  if (!isStringArray(payload.hostNames)) return "At least one host name is required.";
  if (!isValidString(payload.date)) return "Event date is required.";
  if (!isValidString(payload.time)) return "Event time is required.";
  if (!isValidString(payload.venue)) return "Venue is required.";
  if (!isValidString(payload.description)) return "Description is required.";
  if (!isValidString(payload.coverImage)) return "Cover image URL is required.";
  if (!isOptionalStringArray(payload.galleryImages)) return "Gallery images must be URLs.";
  if (!isValidString(payload.contactNumber)) return "Contact number is required.";
  if (!isValidString(payload.email)) return "Email is required.";

  return null;
}

async function createUniqueSlug(title: string, hostNames: string[]) {
  const baseSlug = createSlugCandidate(title, hostNames);
  let slug = baseSlug;
  let counter = 1;

  while (await Event.exists({ slug })) {
    counter += 1;
    slug = `${baseSlug}-${counter}`;
  }

  return slug;
}

export async function POST(request: Request) {
  try {
    const payload = (await request.json()) as Partial<EventPayload>;
    const validationError = validatePayload(payload);

    if (validationError) {
      return badRequest(validationError);
    }

    await connectToDatabase();

    const hostNames = payload.hostNames!.map((name) => name.trim());
    const slug = await createUniqueSlug(payload.title!.trim(), hostNames);

    const event = await Event.create({
      title: payload.title!.trim(),
      slug,
      eventType: payload.eventType,
      template: payload.template,
      hostNames,
      date: payload.date!.trim(),
      time: payload.time!.trim(),
      venue: payload.venue!.trim(),
      description: payload.description!.trim(),
      coverImage: payload.coverImage!.trim(),
      galleryImages: payload.galleryImages ?? [],
      contactNumber: payload.contactNumber!.trim(),
      email: payload.email!.trim(),
      instagram: payload.instagram?.trim() ?? "",
      facebook: payload.facebook?.trim() ?? "",
    });

    return Response.json(
      {
        event,
        url: `/event/${event.slug}`,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Failed to create event", error);
    return Response.json(
      { error: "Failed to create event. Please try again." },
      { status: 500 }
    );
  }
}
