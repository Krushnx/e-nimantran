export const eventTemplates = ["traditional", "modern", "premium"] as const;

export const eventTypes = [
  "wedding",
  "engagement",
  "birthday",
  "housewarming",
  "baby-shower",
  "reunion",
  "trek",
  "corporate",
] as const;

export type EventTemplate = (typeof eventTemplates)[number];
export type EventType = (typeof eventTypes)[number];

export type EventPayload = {
  title: string;
  eventType: EventType;
  template: EventTemplate;
  hostNames: string[];
  date: string;
  time: string;
  venue: string;
  description: string;
  coverImage: string;
  galleryImages: string[];
  contactNumber: string;
  email: string;
  instagram?: string;
  facebook?: string;
};

export type EventResponse = EventPayload & {
  _id: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
};
