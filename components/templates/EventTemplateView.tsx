import Image from "next/image";
import type { EventResponse, EventTemplate } from "@/types/event";

type EventTemplateViewProps = {
  event: EventResponse;
};

const templateStyles: Record<
  EventTemplate,
  {
    shell: string;
    eyebrow: string;
    title: string;
    button: string;
  }
> = {
  traditional: {
    shell: "bg-amber-50 text-red-950",
    eyebrow: "text-red-800",
    title: "text-red-950",
    button: "bg-red-900 text-white hover:bg-red-950",
  },
  modern: {
    shell: "bg-zinc-50 text-zinc-950",
    eyebrow: "text-zinc-500",
    title: "text-zinc-950",
    button: "bg-zinc-950 text-white hover:bg-zinc-800",
  },
  premium: {
    shell: "bg-stone-950 text-stone-50",
    eyebrow: "text-amber-200",
    title: "text-white",
    button: "bg-amber-200 text-stone-950 hover:bg-amber-100",
  },
};

export function EventTemplateView({ event }: EventTemplateViewProps) {
  const styles = templateStyles[event.template] ?? templateStyles.modern;

  return (
    <main className={styles.shell}>
      <section className="relative min-h-screen overflow-hidden">
        <Image
          src={event.coverImage}
          alt={event.title}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/42" />
        <div className="relative z-10 mx-auto flex min-h-screen max-w-5xl flex-col justify-end px-5 pb-16 pt-28 sm:px-8">
          <p className={`text-sm font-semibold uppercase tracking-[0.32em] ${styles.eyebrow}`}>
            {event.eventType.replace("-", " ")}
          </p>
          <h1 className={`mt-4 max-w-4xl font-serif text-5xl leading-tight sm:text-7xl ${styles.title}`}>
            {event.title}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/88">
            {event.description}
          </p>
          <div className="mt-8 grid gap-3 text-sm text-white/90 sm:grid-cols-3">
            <div>
              <span className="block text-white/58">Date</span>
              {event.date}
            </div>
            <div>
              <span className="block text-white/58">Time</span>
              {event.time}
            </div>
            <div>
              <span className="block text-white/58">Venue</span>
              {event.venue}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className={`text-xs font-bold uppercase tracking-[0.28em] ${styles.eyebrow}`}>
              Hosted by
            </p>
            <h2 className="mt-4 font-serif text-4xl">{event.hostNames.join(" & ")}</h2>
            <p className="mt-5 leading-7 opacity-75">{event.description}</p>
            <a
              href={`tel:${event.contactNumber}`}
              className={`mt-8 inline-flex rounded-full px-5 py-3 text-sm font-bold transition ${styles.button}`}
            >
              Contact host
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {event.galleryImages.slice(0, 6).map((image, index) => (
              <Image
                key={image}
                src={image}
                alt={`${event.title} gallery ${index + 1}`}
                width={600}
                height={750}
                sizes="(max-width: 768px) 50vw, 25vw"
                className="aspect-[4/5] w-full rounded-lg object-cover"
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
