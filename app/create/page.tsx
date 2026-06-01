import { SiteHeader } from "@/components/SiteHeader";
import { CreateEventForm } from "./CreateEventForm";

export default function CreatePage() {
  return (
    <main className="min-h-screen bg-stone-50 text-stone-950">
      <SiteHeader />
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-800">Create</p>
          <h1 className="mt-3 font-serif text-4xl leading-tight sm:text-6xl">
            Build your event website in minutes.
          </h1>
          <p className="mt-4 text-lg leading-8 text-stone-600">
            Choose a template, add event details, upload images, and receive a shareable invite link.
          </p>
        </div>
        <CreateEventForm />
      </section>
    </main>
  );
}
