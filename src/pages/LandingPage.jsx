import React from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

const LandingPage = () => (
  <main className="overflow-hidden bg-stone-50 dark:bg-[#101713]">
    <Navbar />

    <section className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-10 md:py-20">
      <div>
        <p className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
          <span className="size-2 rounded-full bg-emerald-500" /> YOUR THOUGHTS,
          IN FULL BLOOM
        </p>
        <h1 className="text-5xl font-medium leading-[1.08] tracking-tight text-emerald-950 dark:text-emerald-50 sm:text-6xl">
          Make room for{" "}
          <span className="font-serif italic text-emerald-700 dark:text-emerald-400">
            brilliant
          </span>{" "}
          thinking.
        </h1>
        <p className="mt-6 max-w-lg text-base leading-7 text-stone-500 dark:text-stone-400">
          A calmer, more thoughtful AI workspace for the ideas you’re growing.
          Ask better questions, find your flow, and make something meaningful.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link
            to="/register"
            className="rounded-lg bg-emerald-950 px-5 py-3 text-sm font-medium text-white hover:bg-emerald-800"
          >
            Start creating ↗
          </Link>
          <Link
            to="/dashboard/chat"
            className="text-sm font-medium text-stone-600 hover:text-emerald-800 dark:text-stone-300 dark:hover:text-emerald-300"
          >
            Explore the workspace →
          </Link>
        </div>
        <div className="mt-12 flex items-center gap-3 text-xs text-stone-600 dark:text-stone-300">
          <div className="flex -space-x-2">
            <span className="grid size-8 place-items-center rounded-full border-2 border-stone-50 bg-emerald-700 text-white dark:border-[#101713]">
              J
            </span>
            <span className="grid size-8 place-items-center rounded-full border-2 border-stone-50 bg-amber-700 text-white dark:border-[#101713]">
              M
            </span>
            <span className="grid size-8 place-items-center rounded-full border-2 border-stone-50 bg-violet-700 text-white dark:border-[#101713]">
              A
            </span>
          </div>
          <div>
            <strong className="block font-semibold">
              A little more clarity, every day.
            </strong>
            <span className="mt-1 block text-stone-400 dark:text-stone-500">
              Made for curious minds and big ideas
            </span>
          </div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-lg py-8">
        <div className="absolute inset-6 rounded-full bg-emerald-100 blur-3xl dark:bg-emerald-950/60" />
        <div className="relative -rotate-2deg overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl shadow-emerald-950/10 dark:border-white/10 dark:bg-[#18221c]">
          <div className="flex h-12 items-center justify-between border-b border-stone-100 px-4 dark:border-white/10">
            <span className="flex items-center gap-2 text-xs font-semibold text-emerald-950 dark:text-emerald-100">
              <span className="grid size-6 place-items-center rounded-md bg-emerald-800 text-white">
                ✳
              </span>{" "}
              Verdant AI
            </span>
            <span className="text-[10px] text-stone-400">
              New conversation　　···
            </span>
          </div>
          <div className="px-6 py-9 sm:px-9">
            <p className="text-[10px] font-medium text-emerald-700 dark:text-emerald-400">
              A FRESH SPACE TO THINK
            </p>
            <h2 className="mt-2 text-xl font-medium tracking-tight text-stone-800 dark:text-stone-100">
              What would you like to explore?
            </h2>
            <p className="mt-2 text-xs leading-5 text-stone-400 dark:text-stone-500">
              Bring a question, a thought, or a brand new idea.
            </p>
            <div className="mt-6 rounded-xl border border-stone-200 p-3 text-xs text-stone-400 dark:border-white/10 dark:text-stone-500">
              Start a conversation...
              <div className="mt-5 flex justify-between">
                <span>✧ &nbsp; Verdant Pro</span>
                <span className="grid size-6 place-items-center rounded-md bg-emerald-800 text-white">
                  ↑
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -bottom-1 right-0 rounded-xl border border-stone-100 bg-white p-4 shadow-lg dark:border-white/10 dark:bg-[#202b24] sm:-right-3">
          <p className="text-sm font-semibold text-stone-700 dark:text-stone-100">
            ✦ &nbsp; Ideas, meet momentum.
          </p>
          <p className="mt-1 text-xs text-stone-400 dark:text-stone-500">
            A better kind of conversation
          </p>
        </div>
      </div>
    </section>

    <section
      id="features"
      className="mx-auto grid max-w-5xl gap-6 border-y border-stone-200 px-6 py-8 dark:border-white/10 sm:grid-cols-3 md:px-10"
    >
      <div>
        <span className="text-lg text-emerald-700 dark:text-emerald-400">
          ✧
        </span>
        <h2 className="mt-2 text-sm font-semibold text-stone-800 dark:text-stone-100">
          Thoughtful by design
        </h2>
        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
          A clear space to focus and explore.
        </p>
      </div>
      <div>
        <span className="text-lg text-emerald-700 dark:text-emerald-400">
          ⌘
        </span>
        <h2 className="mt-2 text-sm font-semibold text-stone-800 dark:text-stone-100">
          Ideas in one place
        </h2>
        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
          Pick up right where inspiration left off.
        </p>
      </div>
      <div>
        <span className="text-lg text-emerald-700 dark:text-emerald-400">
          ↗
        </span>
        <h2 className="mt-2 text-sm font-semibold text-stone-800 dark:text-stone-100">
          Room to grow
        </h2>
        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
          From first question to finished work.
        </p>
      </div>
    </section>

    <section
      id="workspace"
      className="mx-auto my-12 flex max-w-5xl flex-col gap-6 rounded-2xl bg-emerald-950 px-7 py-8 text-white sm:flex-row sm:items-center sm:justify-between md:px-11"
    >
      <div>
        <p className="text-xs font-semibold tracking-widest text-emerald-300">
          A FRESH PERSPECTIVE
        </p>
        <h2 className="mt-3 text-2xl font-medium">
          Good things grow from a good conversation.
        </h2>
      </div>
      <Link
        to="/register"
        className="w-fit rounded-lg bg-white px-5 py-3 text-sm font-semibold text-emerald-950 hover:bg-emerald-50"
      >
        Find your flow ↗
      </Link>
    </section>

    <footer
      id="about"
      className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-xs text-stone-400 dark:text-stone-500 md:px-10"
    >
      <Link to="/" className="font-bold text-emerald-900 dark:text-emerald-300">
        ✳ verdant.ai
      </Link>
      <span>Thoughtful technology for curious minds.</span>
      <span>© 2025 Verdant AI</span>
    </footer>
  </main>
);

export default LandingPage;
