import type { EventTemplate } from "@/types/event";

type TemplateCardProps = {
  id: EventTemplate;
  name: string;
  description: string;
  accent: string;
};

export function TemplateCard({ id, name, description, accent }: TemplateCardProps) {
  return (
    <div className="group overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className={`h-56 ${accent} p-5`}>
        <div className="flex h-full flex-col justify-between rounded-md border border-white/55 bg-white/82 p-5 shadow-sm backdrop-blur">
          <div className="flex justify-between text-[11px] uppercase tracking-[0.24em] text-stone-500">
            <span>{id}</span>
            <span>2026</span>
          </div>
          <div>
            <p className="font-serif text-3xl text-stone-950">virat & anushka</p>
            <p className="mt-2 text-sm text-stone-600">A celebration of love, family, and forever.</p>
          </div>
          <div className="h-1.5 w-28 rounded-full bg-stone-900" />
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-serif text-2xl text-stone-950">{name}</h3>
        <p className="mt-2 text-sm leading-6 text-stone-600">{description}</p>
      </div>
    </div>
  );
}
