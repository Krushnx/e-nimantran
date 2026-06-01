"use client";

import { FormEvent, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { eventTemplates, eventTypes, type EventTemplate, type EventType } from "@/types/event";

type UploadResponse = {
  images: { url: string; publicId: string }[];
};

const templateLabels: Record<EventTemplate, string> = {
  traditional: "Traditional",
  modern: "Modern",
  premium: "Premium",
};

export function CreateEventForm() {
  const router = useRouter();
  const [template, setTemplate] = useState<EventTemplate>("traditional");
  const [eventType, setEventType] = useState<EventType>("wedding");
  const [coverImage, setCoverImage] = useState<File | null>(null);
  const [galleryImages, setGalleryImages] = useState<File[]>([]);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const today = useMemo(() => new Date().toISOString().slice(0, 10), []);

  async function uploadImages(files: File[], folder: string) {
    const formData = new FormData();
    files.forEach((file) => formData.append("images", file));
    formData.append("folder", folder);

    const response = await fetch("/api/upload", {
      method: "POST",
      body: formData,
    });

    const data = (await response.json()) as Partial<UploadResponse> & { error?: string };

    if (!response.ok || !data.images) {
      throw new Error(data.error || "Image upload failed.");
    }

    return data.images.map((image) => image.url);
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!coverImage) {
      setError("Please select a cover image.");
      return;
    }

    const form = new FormData(event.currentTarget);
    setIsSubmitting(true);
    setError("");

    try {
      setStatus("Uploading cover image");
      const [coverUrl] = await uploadImages([coverImage], "event-websites/covers");

      setStatus("Uploading gallery");
      const galleryUrls = galleryImages.length
        ? await uploadImages(galleryImages, "event-websites/gallery")
        : [];

      setStatus("Creating website");
      const response = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.get("title"),
          eventType,
          template,
          hostNames: String(form.get("hostNames") || "")
            .split(",")
            .map((name) => name.trim())
            .filter(Boolean),
          date: form.get("date"),
          time: form.get("time"),
          venue: form.get("venue"),
          description: form.get("description"),
          coverImage: coverUrl,
          galleryImages: galleryUrls,
          contactNumber: form.get("contactNumber"),
          email: form.get("email"),
          instagram: form.get("instagram"),
          facebook: form.get("facebook"),
        }),
      });

      const data = (await response.json()) as { event?: { slug: string }; error?: string };

      if (!response.ok || !data.event) {
        throw new Error(data.error || "Could not create event.");
      }

      router.push(`/share/${data.event.slug}`);
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Something went wrong.");
      setStatus("");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-8 lg:grid-cols-[0.78fr_1.22fr]">
      <aside className="lg:sticky lg:top-24 lg:h-fit">
        <div className="rounded-lg border border-stone-200 bg-white p-4 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-[0.24em] text-stone-500">Template</p>
          <div className="mt-4 grid gap-3">
            {eventTemplates.map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setTemplate(item)}
                className={`rounded-md border p-4 text-left transition ${
                  template === item
                    ? "border-stone-950 bg-stone-950 text-white"
                    : "border-stone-200 bg-white text-stone-800 hover:border-stone-400"
                }`}
              >
                <span className="block font-serif text-2xl">{templateLabels[item]}</span>
                <span className="mt-1 block text-sm opacity-70">
                  {item === "traditional" && "Warm, Indian-inspired invitation layout."}
                  {item === "modern" && "Clean, minimal, and highly readable."}
                  {item === "premium" && "Luxury mood with rich contrast."}
                </span>
              </button>
            ))}
          </div>
        </div>
      </aside>

      <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span>Event name</span>
            <input name="title" required placeholder="virat & anushka Wedding" />
          </label>
          <label>
            <span>Event type</span>
            <select value={eventType} onChange={(event) => setEventType(event.target.value as EventType)}>
              {eventTypes.map((item) => (
                <option key={item} value={item}>
                  {item.replace("-", " ")}
                </option>
              ))}
            </select>
          </label>
          <label>
            <span>Host names</span>
            <input name="hostNames" required placeholder="virat, anushka" />
          </label>
          <label>
            <span>Date</span>
            <input name="date" type="date" min={today} required />
          </label>
          <label>
            <span>Time</span>
            <input name="time" type="time" required />
          </label>
          <label className="sm:col-span-2">
            <span>Venue</span>
            <input name="venue" required placeholder="Taj Convention Hall, Hyderabad" />
          </label>
          <label className="sm:col-span-2">
            <span>Description</span>
            <textarea name="description" required rows={4} placeholder="Join us for an evening of blessings, joy, and celebration." />
          </label>
          <label>
            <span>Contact number</span>
            <input name="contactNumber" required placeholder="+91 98765 43210" />
          </label>
          <label>
            <span>Email</span>
            <input name="email" type="email" required placeholder="hello@example.com" />
          </label>
          <label>
            <span>Instagram</span>
            <input name="instagram" placeholder="https://instagram.com/..." />
          </label>
          <label>
            <span>Facebook</span>
            <input name="facebook" placeholder="https://facebook.com/..." />
          </label>
          <label>
            <span>Cover image</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              required
              onChange={(event) => setCoverImage(event.target.files?.[0] ?? null)}
            />
          </label>
          <label>
            <span>Gallery images</span>
            <input
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              multiple
              onChange={(event) => setGalleryImages(Array.from(event.target.files ?? []))}
            />
          </label>
        </div>

        {error && <p className="mt-5 rounded-md bg-red-50 px-4 py-3 text-sm font-medium text-red-700">{error}</p>}
        {status && <p className="mt-5 rounded-md bg-amber-50 px-4 py-3 text-sm font-medium text-amber-800">{status}...</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-8 w-full rounded-full bg-stone-950 px-6 py-4 text-sm font-bold text-white transition hover:bg-rose-900 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Creating website" : "Create event website"}
        </button>
      </div>
    </form>
  );
}
