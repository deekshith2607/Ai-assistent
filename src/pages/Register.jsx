import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/Authprovider";

const Register = () => {
  const { register, loading, error,user } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

useEffect(()=>{
    if(user) navigate("/dashboard/chat")
  },[user])

  const handleRegister = async (event) => {
    event.preventDefault();
    try {
      await register(name, email, password);
      navigate("/dashboard/chat");
    } catch {
      // The auth provider exposes the message through `error`.
    }
  };

  return (
    <main className="grid min-h-screen bg-white dark:bg-[#101713] md:grid-cols-2">
      <section className="relative flex min-h-70 flex-col justify-between overflow-hidden bg-emerald-950 p-7 text-white md:min-h-screen md:p-10">
        <Link
          to="/"
          className="relative z-10 flex items-center gap-2 font-bold"
        >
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
            A calmer AI workspace for your projects, your curiosity, and
            wherever your thinking takes you.
          </p>
        </div>
        <p className="relative z-10 text-xs text-emerald-100/60">
          Thoughtful technology for curious minds.
        </p>
        <div className="absolute -right-32 top-1/4 size-125 rounded-full border border-white/10" />
        <div className="absolute -right-16 top-1/3 size-90 rounded-full border border-white/10" />
      </section>

      <section className="grid place-items-center px-6 py-12">
        <form className="w-full max-w-sm" onSubmit={handleRegister}>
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
                autoComplete="name"
                required
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder="Jamie Davis"
                className="mt-2 h-11 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm text-stone-800 outline-none placeholder:text-stone-400 focus:border-emerald-600 dark:border-white/10 dark:bg-[#18221c] dark:text-stone-100 dark:placeholder:text-stone-500"
              />
            </label>
            <label className="block text-xs font-medium text-stone-600 dark:text-stone-300">
              Email address
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@example.com"
                className="mt-2 h-11 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm text-stone-800 outline-none placeholder:text-stone-400 focus:border-emerald-600 dark:border-white/10 dark:bg-[#18221c] dark:text-stone-100 dark:placeholder:text-stone-500"
              />
            </label>
            <label className="block text-xs font-medium text-stone-600 dark:text-stone-300">
              Password
              <input
                type="password"
                autoComplete="new-password"
                minLength={8}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="At least 8 characters"
                className="mt-2 h-11 w-full rounded-lg border border-stone-200 bg-white px-3 text-sm text-stone-800 outline-none placeholder:text-stone-400 focus:border-emerald-600 dark:border-white/10 dark:bg-[#18221c] dark:text-stone-100 dark:placeholder:text-stone-500"
              />
            </label>
          </div>
          {error && (
            <p role="alert" className="mt-4 text-sm text-red-600">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="mt-6 flex h-11 w-full items-center justify-center rounded-lg bg-emerald-950 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating account…" : "Create account ↗"}
          </button>
         
          
          <p className="mt-6 text-center text-xs text-stone-500 dark:text-stone-400">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-semibold text-emerald-700 dark:text-emerald-400"
            >
              Log in
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
};

export default Register;
