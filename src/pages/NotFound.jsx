import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#fafbf9] px-5 py-12 dark:bg-[#101713]">
      <div className="pointer-events-none absolute -left-32 -top-40 size-96 rounded-full bg-emerald-200/40 blur-3xl dark:bg-emerald-900/20" />
      <div className="pointer-events-none absolute -bottom-48 -right-24 size-120 rounded-full bg-lime-200/30 blur-3xl dark:bg-lime-900/10" />

      <section className="relative w-full max-w-lg text-center">
        <Link
          to="/"
          className="mx-auto inline-flex items-center gap-2 text-sm font-semibold text-stone-700 dark:text-stone-200"
        >
          <span className="grid size-8 place-items-center rounded-lg bg-emerald-800 text-white">
            ✳
          </span>
          Verdant AI
        </Link>

        <p className="mt-14 text-xs font-semibold tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
          PAGE NOT FOUND
        </p>
        <p
          aria-hidden="true"
          className="mt-2 text-8xl font-semibold tracking-tighter text-stone-200 dark:text-white/10 sm:text-9xl"
        >
          404
        </p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-stone-800 dark:text-stone-100 sm:text-3xl">
          Looks like this path has gone off trail.
        </h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-stone-500 dark:text-stone-400">
          The page may have moved, or the address might be misspelled. Let’s get
          you somewhere familiar.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="rounded-lg bg-emerald-800 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
          >
            Back to home
          </Link>
          <Link
            to="/dashboard/chat"
            className="rounded-lg border border-stone-200 bg-white px-4 py-2.5 text-sm font-medium text-stone-700 transition hover:border-emerald-400 dark:border-white/10 dark:bg-[#18221c] dark:text-stone-200 dark:hover:border-emerald-700"
          >
            Open workspace
          </Link>
        </div>
      </section>
    </main>
  );
}
