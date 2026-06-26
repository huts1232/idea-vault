"use client";

import Link from "next/link";
import { categoryStyles, formatIdeaDate, statusStyles } from "@/components/idea-chrome";
import { useIdeas } from "@/components/ideas-provider";

export function IdeaDetail({ id }: { id: string }) {
  const { ideas, updateIdeaStatus } = useIdeas();
  const idea = ideas.find((currentIdea) => currentIdea.id === id);

  if (!idea) {
    return (
      <main className="grid min-h-screen place-items-center bg-[#08090c] px-4 text-zinc-50">
        <div className="w-full max-w-md rounded-lg border border-white/10 bg-[#12141a] p-5">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-200/70">
            idea-vault
          </p>
          <h1 className="mt-4 text-2xl font-semibold">Idee niet gevonden</h1>
          <p className="mt-2 text-sm leading-6 text-zinc-400">
            Dit idee bestaat niet in de huidige lokale sessie.
          </p>
          <Link
            href="/"
            className="mt-5 inline-flex h-11 items-center rounded-lg bg-cyan-300 px-4 text-sm font-semibold text-zinc-950 transition hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-100"
          >
            Terug naar inbox
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#08090c] text-zinc-50">
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 pb-8 pt-5 sm:px-6">
        <header className="border-b border-white/8 pb-5">
          <Link
            href="/"
            className="inline-flex h-10 items-center rounded-lg border border-white/10 px-3 text-sm font-medium text-zinc-300 transition hover:bg-white/8 focus:outline-none focus:ring-2 focus:ring-cyan-300/70"
          >
            Terug
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200/70">
            idee detail
          </p>
          <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-normal text-white">
            {idea.title}
          </h1>
        </header>

        <section className="mt-5 rounded-lg border border-white/10 bg-[#12141a] p-4">
          <div className="flex flex-wrap gap-2">
            <span
              className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${categoryStyles[idea.category]}`}
            >
              {idea.category}
            </span>
            <span
              className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${statusStyles[idea.status]}`}
            >
              {idea.status}
            </span>
          </div>

          <dl className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-lg border border-white/8 bg-black/18 p-3">
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
                Categorie
              </dt>
              <dd className="mt-2 font-semibold text-zinc-100">{idea.category}</dd>
            </div>
            <div className="rounded-lg border border-white/8 bg-black/18 p-3">
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
                Status
              </dt>
              <dd className="mt-2 font-semibold text-zinc-100">{idea.status}</dd>
            </div>
            <div className="col-span-2 rounded-lg border border-white/8 bg-black/18 p-3">
              <dt className="text-xs font-medium uppercase tracking-[0.14em] text-zinc-500">
                Aangemaakt
              </dt>
              <dd className="mt-2 font-semibold text-zinc-100">
                <time dateTime={idea.createdAt}>{formatIdeaDate(idea.createdAt)}</time>
              </dd>
            </div>
          </dl>

          <div className="mt-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Beschrijving
            </h2>
            <p className="mt-3 whitespace-pre-wrap text-base leading-7 text-zinc-200">
              {idea.description || "Nog geen beschrijving toegevoegd."}
            </p>
          </div>
        </section>

        <button
          type="button"
          onClick={() => updateIdeaStatus(idea.id, "uitwerking")}
          disabled={idea.status === "uitwerking"}
          className="mt-5 h-12 rounded-lg bg-cyan-300 px-4 text-base font-semibold text-zinc-950 transition hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-100 focus:ring-offset-2 focus:ring-offset-[#08090c] disabled:cursor-not-allowed disabled:bg-zinc-700 disabled:text-zinc-400"
        >
          {idea.status === "uitwerking" ? "In uitwerking" : "Uitwerken"}
        </button>
      </div>
    </main>
  );
}
