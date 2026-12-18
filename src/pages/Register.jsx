import React from "react";
import { Link } from "react-router-dom";

const Register = () => (
  <main className="grid min-h-screen bg-white dark:bg-[#101713] md:grid-cols-2">
    <section className="relative flex min-h-70 flex-col justify-between overflow-hidden bg-emerald-950 p-7 text-white md:min-h-screen md:p-10">
      <Link to="/" className="relative z-10 flex items-center gap-2 font-bold">
        <span className="grid size-8 place-items-center rounded-lg bg-emerald-700">
          ✳
        </span>{" "}
        verdant<span className="font-medium text-emerald-300">.ai</span>
      </Link>
      <div className="relative z-10 my-auto py-10 md:py-0">
        <span className="mb-6 block text-3xl text-emerald-300">✳</span>
        <p className="text-[10px] font-semibold tracking-[0.18em] text-emerald-300">
          YOUR IDEAS HAVE ROOM HERE
        </p>
        <h1 className="mt-4 text-4xl font-medium leading-tight tracking-tight md:text-5xl">
          Start with a question.
          <br />
          Grow into anything.
        </h1>
        <p className="mt-5 max-w-sm text-sm leading-6 text-emerald-100/75">
          A calmer AI workspace for your projects, your curiosity, and wherever
          your thinking takes you.
        </p>
      </div>
      <p className="relative z-10 text-xs text-emerald-100/60">
        Thoughtful technology for curious minds.
      </p>
      <div className="absolute -right-32 top-1/4 size-125 rounded-full border border-white/10" />
      <div className="absolute -right-16 top-1/3 size-90 rounded-full border border-white/10" />
    </section>

    <section className="grid place-items-center px-6 py-12">
      <div className="w-full max-w-sm">
        <h2 className="text-2xl font-semibold tracking-tight text-stone-800 dark:text-stone-100">
          Create your account
        </h2>
        <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
          Your new workspace is just a few details away.
        </p>
        <div className="mt-7 space-y-4">
          <label className="block text-xs font-medium text-stone-600 dark:text-stone-300">
            Your name
            <input
              type="text"
              placeholder="Jamie Davis"
              className="mt-2 h-11 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm text-stone-800 outline-none placeholder:text-stone-400 focus:border-emerald-600 dark:border-white/10 dark:bg-[#18221c] dark:text-stone-100 dark:placeholder:text-stone-500"
            />
          </label>
          <label className="block text-xs font-medium text-stone-600 dark:text-stone-300">
            Email address
            <input
              type="email"
              placeholder="you@example.com"
              className="mt-2 h-11 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm text-stone-800 outline-none placeholder:text-stone-400 focus:border-emerald-600 dark:border-white/10 dark:bg-[#18221c] dark:text-stone-100 dark:placeholder:text-stone-500"
            />
          </label>
          <label className="block text-xs font-medium text-stone-600 dark:text-stone-300">
            Password
            <input
              type="password"
              placeholder="At least 8 characters"
              className="mt-2 h-11 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm text-stone-800 outline-none placeholder:text-stone-400 focus:border-emerald-600 dark:border-white/10 dark:bg-[#18221c] dark:text-stone-100 dark:placeholder:text-stone-500"
            />
          </label>
        </div>
        <div className="mt-6 flex h-11 items-center justify-center rounded-lg bg-emerald-950 text-sm font-medium text-white">
          Create account ↗
        </div>
        <div className="my-5 flex items-center gap-3 text-[10px] text-stone-400">
          <span className="h-px flex-1 bg-stone-200 dark:bg-white/10" />
          or sign up with
          <span className="h-px flex-1 bg-stone-200 dark:bg-white/10" />
        </div>
        <div className="flex h-11 items-center justify-center rounded-lg border border-stone-200 text-sm text-stone-600 dark:border-white/10 dark:text-stone-300">
          G &nbsp; Continue with Google
        </div>
        <p className="mt-6 text-center text-xs text-stone-500 dark:text-stone-400">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-semibold text-emerald-700 dark:text-emerald-400"
          >
            Log in
          </Link>
        </p>
      </div>
    </section>
  </main>
);

export default Register;
