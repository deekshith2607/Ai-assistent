import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <header className="mx-auto flex h-19 max-w-6xl items-center justify-between border-b border-stone-200 px-5 md:px-10 dark:border-white/10">
    <Link
      to="/"
      className="flex items-center gap-2 font-bold tracking-tight text-emerald-950 dark:text-emerald-100"
    >
      <span className="grid size-8 place-items-center rounded-lg bg-emerald-800 text-lg text-white">
        ✳
      </span>
      <span>
        verdant
        <span className="font-medium text-emerald-700 dark:text-emerald-400">
          .ai
        </span>
      </span>
    </Link>
    <nav className="hidden items-center gap-8 text-sm text-stone-500 dark:text-stone-400 md:flex">
      <a
        href="#features"
        className="hover:text-emerald-800 dark:hover:text-emerald-300"
      >
        Features
      </a>
      <a
        href="#workspace"
        className="hover:text-emerald-800 dark:hover:text-emerald-300"
      >
        Workspace
      </a>
      <a
        href="#about"
        className="hover:text-emerald-800 dark:hover:text-emerald-300"
      >
        About
      </a>
    </nav>
    <div className="flex items-center gap-4 text-sm">
      <Link
        to="/login"
        className="text-stone-700 hover:text-emerald-800 dark:text-stone-200 dark:hover:text-emerald-300"
      >
        Log in
      </Link>
      <Link
        to="/register"
        className="rounded-lg bg-emerald-950 px-4 py-2.5 font-medium text-white hover:bg-emerald-800"
      >
        Get started ↗
      </Link>
    </div>
  </header>
);

export default Navbar;
