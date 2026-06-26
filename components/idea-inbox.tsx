"use client";

import Link from "next/link";
import { FormEvent, useMemo, useState } from "react";
import { categoryOptions, type IdeaCategory } from "@/lib/data";
import { categoryStyles, formatIdeaDate, statusStyles } from "@/components/idea-chrome";
import { useIdeas } from "@/components/ideas-provider";

export function IdeaInbox() {
  const { ideas, addIdea } = useIdeas();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState<IdeaCategory>("app");

  const sortedIdeas = useMemo(
    () =>
      [...ideas].sort(
        (firstIdea, secondIdea) =>
          new Date(secondIdea.createdAt).getTime() -
          new Date(firstIdea.createdAt).getTime(),
      ),
    [ideas],
  );

  function resetForm() {
    setTitle("");
    setDescription("");
    setCategory("app");
  }

  function closeSheet() {
    setIsSheetOpen(false);
    resetForm();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    addIdea({
      title,
      description,
      category,
    });
    closeSheet();
  }

  return (
    <main className="min-h-screen bg-[#08090c] text-zinc-50">
      <div className="mx-auto flex min-h-screen w-full max-w-2xl flex-col px-4 pb-28 pt-5 sm:px-6">
        <header className="sticky top-0 z-10 -mx-4 border-b border-white/8 bg-[#08090c]/92 px-4 pb-4 pt-2 backdrop-blur sm:-mx-6 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-cyan-200/70">
            idea-vault
          </p>
          <div className="mt-3 flex items-end justify-between gap-4">
            <div>
              <h1 className="text-3xl font-semibold tracking-normal text-white">
                Ideeën inbox
              </h1>
              <p className="mt-1 text-sm leading-6 text-zinc-400">
                {sortedIdeas.length} ideeën, nieuwste eerst
              </p>
            </div>
            <div className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm text-zinc-300">
              {sortedIdeas.filter((idea) => idea.status === "inbox").length} inbox
            </div>
          </div>
        </header>

        <section className="mt-5 grid gap-3" aria-label="Alle ideeën">
          {sortedIdeas.map((idea) => (
            <Link
              key={idea.id}
              href={`/ideas/${idea.id}`}
              className="group block rounded-lg border border-white/10 bg-[#12141a] p-4 shadow-[0_18px_50px_rgba(0,0,0,0.22)] transition hover:border-white/18 hover:bg-[#171a22] focus:outline-none focus:ring-2 focus:ring-cyan-300/70"
            >
              <div className="flex items-start justify-between gap-3">
                <h2 className="min-w-0 text-lg font-semibold leading-6 text-white">
                  {idea.title}
                </h2>
                <time
                  className="shrink-0 pt-0.5 text-xs font-medium text-zinc-500"
                  dateTime={idea.createdAt}
                >
                  {formatIdeaDate(idea.createdAt)}
                </time>
              </div>

              <p className="mt-3 overflow-hidden text-sm leading-6 text-zinc-300 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                {idea.description || "Nog geen beschrijving toegevoegd."}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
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
            </Link>
          ))}
        </section>
      </div>

      <button
        type="button"
        onClick={() => setIsSheetOpen(true)}
        className="fixed bottom-5 right-5 z-20 grid h-16 w-16 place-items-center rounded-full bg-cyan-300 text-4xl font-light leading-none text-zinc-950 shadow-[0_18px_45px_rgba(103,232,249,0.28)] transition hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-100 focus:ring-offset-2 focus:ring-offset-[#08090c]"
        aria-label="Nieuw idee toevoegen"
      >
        +
      </button>

      {isSheetOpen ? (
        <div className="fixed inset-0 z-30 flex items-end bg-black/62 px-3 pb-3 backdrop-blur-sm sm:items-center sm:justify-center sm:p-6">
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            onClick={closeSheet}
            aria-label="Sluit nieuw idee formulier"
          />
          <form
            onSubmit={handleSubmit}
            className="relative w-full rounded-t-2xl border border-white/10 bg-[#14171d] p-4 shadow-2xl sm:max-w-md sm:rounded-2xl"
          >
            <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-white/18 sm:hidden" />
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-xl font-semibold text-white">Nieuw idee</h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Leg de kern vast. Uitwerken kan later.
                </p>
              </div>
              <button
                type="button"
                onClick={closeSheet}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/10 text-xl text-zinc-300 transition hover:bg-white/8 focus:outline-none focus:ring-2 focus:ring-cyan-300/70"
                aria-label="Sluiten"
              >
                ×
              </button>
            </div>

            <div className="mt-5 grid gap-4">
              <label className="grid gap-2 text-sm font-medium text-zinc-200">
                Titel
                <input
                  value={title}
                  onChange={(event) => setTitle(event.target.value)}
                  required
                  className="h-12 rounded-lg border border-white/10 bg-black/24 px-3 text-base text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/20"
                  placeholder="Bijv. Sprint Buddy"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-zinc-200">
                Beschrijving
                <textarea
                  value={description}
                  onChange={(event) => setDescription(event.target.value)}
                  rows={5}
                  className="resize-none rounded-lg border border-white/10 bg-black/24 px-3 py-3 text-base leading-6 text-white outline-none transition placeholder:text-zinc-600 focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/20"
                  placeholder="Wat is het, voor wie is het, en waarom nu?"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-zinc-200">
                Categorie
                <select
                  value={category}
                  onChange={(event) => setCategory(event.target.value as IdeaCategory)}
                  className="h-12 rounded-lg border border-white/10 bg-black/24 px-3 text-base text-white outline-none transition focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/20"
                >
                  {categoryOptions.map((option) => (
                    <option key={option} value={option} className="bg-zinc-950">
                      {option}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <button
              type="submit"
              className="mt-6 h-12 w-full rounded-lg bg-cyan-300 px-4 text-base font-semibold text-zinc-950 transition hover:bg-cyan-200 focus:outline-none focus:ring-2 focus:ring-cyan-100 focus:ring-offset-2 focus:ring-offset-[#14171d]"
            >
              Opslaan
            </button>
          </form>
        </div>
      ) : null}
    </main>
  );
}
