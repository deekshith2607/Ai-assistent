import React, { useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/Authprovider";
import { loadConversations } from "../services/databaseservicejs";
import { useState } from "react";
import { loadMessages } from "../services/databaseservicejs";


const Sidebar = () => {
  const {user}=useAuth()
  const [chats, setchats] = useState([])

  useEffect(()=>{

    const load = async() => {
    const conversations = await loadMessages(user.$id)
      console.log(conversations)
    setchats(conversations)
    }

    load()
  },[])

  return(
  <aside className="fixed inset-y-0 left-0 z-10 flex w-64 flex-col bg-[#101a14] px-3 py-4 text-stone-300 max-sm:w-16 max-sm:px-2">
    <div className="mb-5 flex items-center justify-between px-2">
      <Link to="/" className="flex items-center gap-2 font-semibold text-white">
        <span className="grid size-7 place-items-center rounded-md bg-emerald-700 text-white">
          ✳
        </span>
        <span className="max-sm:hidden">Verdant AI</span>
      </Link>
      <span className="text-xs text-stone-500 max-sm:hidden">◧</span>
    </div>

    <NavLink
      to="/dashboard/chat"
      className="flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-700 text-sm font-medium text-white hover:bg-emerald-600"
    >
      <span className="text-lg">＋</span>
      <span className="max-sm:hidden">New chat</span>
    </NavLink>
    <div className="my-4 flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-xs text-stone-500 max-sm:hidden">
      <span>⌕</span>
      <span>Search chats...</span>
      <span className="ml-auto">⌘ K</span>
    </div>

    <div className="mb-2 mt-3 flex items-center justify-between px-2 text-[10px] font-semibold uppercase tracking-wider text-stone-500 max-sm:hidden">
      <span>Recent chats</span>
      <span>⋯</span>
    </div>
    <nav className="space-y-1">
      {chats.map((chat, index) => (
        <NavLink
          key={chat.$id}
          to={ `/dashboard/chat/${chat.$id}`}
          className={({ isActive }) =>
            `block truncate rounded-md px-2 py-2 text-xs ${isActive && index === 0 ? "bg-white/10 text-white" : "text-stone-400 hover:bg-white/5 hover:text-stone-200"} max-sm:hidden`
          }
        >
          {chat.$id}
        </NavLink>
      ))}
      <NavLink
        to="/dashboard/chat"
        aria-label="Open chat"
        className="hidden rounded-md py-2 text-center text-xs text-stone-400 hover:bg-white/10 max-sm:block"
      >
        ◦
      </NavLink>
    </nav>

    <div className="mt-auto flex items-center gap-3 border-t border-white/10 px-2 pt-4">
      <span className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-200 text-xs font-semibold text-emerald-950">
        JD
      </span>
      <div className="min-w-0 max-sm:hidden">
        <p className="text-xs font-medium text-white">Jamie Davis</p>
        <p className="mt-0.5 text-[10px] text-stone-500">Free plan</p>
      </div>
      <Link
        to="/dashboard/settings"
        className="ml-auto text-stone-400 hover:text-white max-sm:hidden"
        aria-label="Settings"
      >
        ⚙
      </Link>
    </div>
  </aside>)
}

export default Sidebar;
