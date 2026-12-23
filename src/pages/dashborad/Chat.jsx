import React from "react";
import { createConversation } from "../../services/databaseservicejs";
import { useAuth } from "../../context/Authprovider";
import { createMessage } from "../../services/databaseservicejs";

const suggestions = [
  {
    icon: "✧",
    title: "Help me brainstorm",
    text: "Explore ideas for a project",
  },
  { icon: "⌘", title: "Help me write", text: "Find the right words" },
  { icon: "↗", title: "Help me learn", text: "Make a new topic clearer" },
];

const Chat = () => {
  const {user}= useAuth()

  const handlechat = async()=>{
      const conversation = await createMessage({
      conversation_id: "6b2b49df0000d5e5cc4a",
      userId: user.$id,
      role: "user",
      content: "Hello, this is my first saved message!",})
      console.log(conversation)
  }

  return(
  <div className="flex min-h-screen flex-col bg-[#fafbf9] dark:bg-[#101713]">
    <header className="flex h-14 items-center justify-between border-b border-stone-200 bg-white px-5 dark:border-white/10 dark:bg-[#151e18] md:px-8">
      <div className="flex items-center gap-3">
        <span className="rounded-md border border-stone-200 px-2 py-1.5 text-[11px] text-stone-600 dark:border-white/10 dark:text-stone-300">
          ✳ &nbsp; Verdant Pro⌄
        </span>
        <span className="text-xs font-medium text-stone-700 dark:text-stone-200">
          New conversation
        </span>
      </div>
      <div className="flex gap-2">
        <span className="rounded-md bg-emerald-50 px-2.5 py-1.5 text-[11px] text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
          Share
        </span>
        <span className="px-2 py-1 text-stone-400">⋯</span>
      </div>
    </header>

    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center px-5 pb-8">
      <div className="mb-8 text-center">
        <span className="mx-auto mb-5 grid size-12 place-items-center rounded-2xl bg-emerald-800 text-2xl text-white shadow-lg shadow-emerald-900/15">
          ✳
        </span>
        <h1 className="text-2xl font-semibold tracking-tight text-stone-800 dark:text-stone-100">
          What’s on your mind?
        </h1>
        <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
          A little space to think, explore, and make something meaningful.
        </p>
      </div>

      <div className="mb-5 grid gap-3 sm:grid-cols-3">
        {suggestions.map((item) => (
          <div
            key={item.title}
            className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm dark:border-white/10 dark:bg-[#18221c]"
          >
            <span className="text-lg text-emerald-700 dark:text-emerald-400">
              {item.icon}
            </span>
            <p className="mt-3 text-xs font-semibold text-stone-700 dark:text-stone-200">
              {item.title}
            </p>
            <p className="mt-1 text-[11px] text-stone-400 dark:text-stone-500">
              {item.text}
            </p>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-stone-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-[#18221c]">
        <div className="min-h-12 px-2 pt-1 text-sm text-stone-400 dark:text-stone-500">
          Message Verdant...
        </div>
        <div className="flex items-center justify-between pt-2">
          <span className="text-[10px] text-stone-400 dark:text-stone-500">
            ✧ &nbsp; Verdant Pro
          </span>
          <div className="flex gap-2 text-stone-400 dark:text-stone-500">
            <span className="grid size-7 place-items-center rounded-md">
              ＋
            </span>
            <span className="grid size-7 place-items-center rounded-md">◖</span>
            <button className="grid size-7 place-items-center rounded-md bg-emerald-800 text-white" onClick={handlechat}>
              ↑
            </button>
          </div>
        </div>
      </div>
      <p className="mt-3 text-center text-[10px] text-stone-400 dark:text-stone-500">
        Your personal AI workspace
      </p>
    </main>
  </div>
)};

export default Chat;
