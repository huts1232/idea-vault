import { type IdeaCategory, type IdeaStatus } from "@/lib/data";

export const categoryStyles: Record<IdeaCategory, string> = {
  app: "border-cyan-400/30 bg-cyan-400/12 text-cyan-100",
  website: "border-violet-400/30 bg-violet-400/12 text-violet-100",
  product: "border-amber-300/30 bg-amber-300/12 text-amber-100",
  hardware: "border-emerald-300/30 bg-emerald-300/12 text-emerald-100",
  overig: "border-stone-300/25 bg-stone-300/10 text-stone-100",
};

export const statusStyles: Record<IdeaStatus, string> = {
  inbox: "border-sky-300/30 bg-sky-300/12 text-sky-100",
  uitwerking: "border-orange-300/35 bg-orange-300/14 text-orange-100",
  gebouwd: "border-lime-300/30 bg-lime-300/12 text-lime-100",
  geparkeerd: "border-zinc-300/20 bg-zinc-300/10 text-zinc-200",
};

export function formatIdeaDate(value: string) {
  return new Intl.DateTimeFormat("nl-NL", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}
