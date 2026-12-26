import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../context/Authprovider";
import { useConversations } from "../context/chatProvider.jsx";
import ConfirmDialog from "./ConfirmDialog";

const Sidebar = ({ collapsed, onToggle, mobileOpen = false, onMobileClose }) => {
  const { user } = useAuth();
  const { conversations, renameConversation, deleteConversation } =
    useConversations();
  const [openMenu, setOpenMenu] = useState(null);
  const [actionError, setActionError] = useState("");
  const [search, setSearch] = useState("");
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const isCollapsed = collapsed && !mobileOpen;
  const filteredConversations = conversations.filter((chat) =>
    (chat.title || "New chat")
      .toLowerCase()
      .includes(search.trim().toLowerCase()),
  );

  const handleRename = async (chat) => {
    setOpenMenu(null);
    const title = window.prompt(
      "Rename conversation",
      chat.title || "New chat",
    );
    if (title === null || !title.trim()) return;
    try {
      setActionError("");
      await renameConversation(chat.$id, title);
    } catch (error) {
      setActionError(error.message || "Unable to rename conversation.");
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      setActionError("");
      await deleteConversation(deleteTarget.$id);
      setDeleteTarget(null);
    } catch (error) {
      setActionError(error.message || "Unable to delete conversation.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <>
      <aside className={`fixed inset-y-0 left-0 z-30 flex flex-col border-r border-stone-200 bg-white py-4 text-stone-600 transition-[width,padding,transform] duration-200 dark:border-white/10 dark:bg-[#101a14] dark:text-stone-300 ${isCollapsed ? "w-16 px-2" : "w-64 px-3"} sm:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full sm:translate-x-0"}`}>
        <div className="mb-5 flex items-center justify-between px-2">
          <Link
            to="/"
            className="flex items-center gap-2 font-semibold text-stone-800 dark:text-white"
          >
            <span className="grid size-7 place-items-center rounded-md bg-emerald-700 text-white">
              ✳
            </span>
            {!isCollapsed && <span>Verdant AI</span>}
          </Link>
          <button
            type="button"
            onClick={onMobileClose}
            aria-label="Close navigation"
            className="grid size-8 place-items-center rounded-md text-lg text-stone-400 hover:bg-stone-100 dark:hover:bg-white/10 sm:hidden"
          >
            ×
          </button>
          <button
            type="button"
            onClick={onToggle}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-expanded={!isCollapsed}
            className="grid size-7 shrink-0 place-items-center rounded-md text-stone-400 hover:bg-stone-100 hover:text-stone-800 dark:hover:bg-white/10 dark:hover:text-white max-sm:hidden"
          >
            ◧
          </button>
        </div>

        <NavLink
          to="/dashboard/chat"
          onClick={onMobileClose}
          className="flex h-10 items-center justify-center gap-2 rounded-lg bg-emerald-700 text-sm font-medium text-white hover:bg-emerald-600"
        >
          <span className="text-lg">＋</span>
          {!isCollapsed && <span>New chat</span>}
        </NavLink>
        {!isCollapsed && <div className="my-4 flex items-center gap-2 rounded-lg border border-stone-200 px-3 py-2 text-xs text-stone-500 dark:border-white/10 dark:text-stone-500">
          <label
            htmlFor="conversation-search"
            aria-label="Search conversations"
          >
            ⌕
          </label>
          <input
            id="conversation-search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search chats..."
            className="min-w-0 flex-1 bg-transparent text-xs text-stone-700 outline-none placeholder:text-stone-400 dark:text-stone-200 dark:placeholder:text-stone-500"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
              className="text-stone-400 hover:text-stone-800 dark:hover:text-white"
            >
              ×
            </button>
          )}
        </div>}

        {!isCollapsed && <div className="mb-2 mt-3 flex items-center justify-between px-2 text-[10px] font-semibold uppercase tracking-wider text-stone-500">
          <span>Recent chats</span>
          
        </div>}
        <nav className="space-y-1">
          {filteredConversations.map((chat) => (
            <div
              key={chat.$id}
              className={`group relative flex items-center rounded-md hover:bg-stone-100 dark:hover:bg-white/5 ${isCollapsed ? "justify-center" : ""}`}
            >
              <NavLink
                to={`/dashboard/chat/${chat.$id}`}
                className={({ isActive }) =>
                  `min-w-0 truncate rounded-md px-2 py-2 text-xs ${isCollapsed ? "w-full text-center" : "flex-1"} ${isActive ? "bg-stone-100 text-stone-800 dark:bg-white/10 dark:text-white" : "text-stone-500 hover:text-stone-800 dark:text-stone-400 dark:hover:text-stone-200"}`
                }
                onClick={onMobileClose}
              >
                {isCollapsed ? (chat.title || "New chat").slice(0, 1).toUpperCase() : (chat.title || "New chat")}
              </NavLink>
              {!isCollapsed && <>
              <button
                type="button"
                aria-label={`Options for ${chat.title || "New chat"}`}
                aria-expanded={openMenu === chat.$id}
                onClick={() =>
                  setOpenMenu(openMenu === chat.$id ? null : chat.$id)
                }
                className="mr-1 grid size-7 shrink-0 place-items-center rounded text-stone-400 hover:bg-stone-200 hover:text-stone-800 dark:hover:bg-white/10 dark:hover:text-white"
              >
                ⋯
              </button>
              {openMenu === chat.$id && (
                <div
                  className="absolute right-1 top-9 z-30 w-32 rounded-lg border border-stone-200 bg-white p-1 shadow-xl dark:border-white/10 dark:bg-[#1b2920]"
                  role="menu"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleRename(chat)}
                    className="block w-full rounded px-3 py-2 text-left text-xs text-stone-700 hover:bg-stone-100 dark:text-stone-200 dark:hover:bg-white/10"
                  >
                    Rename
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setOpenMenu(null);
                      setDeleteTarget(chat);
                    }}
                    className="block w-full rounded px-3 py-2 text-left text-xs text-red-600 hover:bg-stone-100 dark:text-red-300 dark:hover:bg-white/10"
                  >
                    Delete
                  </button>
                </div>
              )}
              </>}
            </div>
          ))}
          {!isCollapsed && search && filteredConversations.length === 0 && (
            <p className="px-2 py-3 text-xs text-stone-500">
              No conversations found.
            </p>
          )}
          {actionError && (
            <p role="alert" className="px-2 py-2 text-[10px] text-red-600 dark:text-red-300">
              {actionError}
            </p>
          )}
        </nav>

        <div className="mt-auto flex items-center gap-3 border-t border-stone-200 px-2 pt-4 dark:border-white/10">
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-emerald-200 text-xs font-semibold text-emerald-950">
            JD
          </span>
          <div className={`min-w-0 ${isCollapsed ? "hidden" : ""}`}>
            <p className="truncate text-xs font-medium text-stone-800 dark:text-white">
              {user?.name || user?.email || "Your account"}
            </p>
            <p className="mt-0.5 text-[10px] text-stone-500">Free plan</p>
          </div>
          <Link
            to="/dashboard/settings"
            onClick={onMobileClose}
            className={`ml-auto text-stone-400 hover:text-stone-800 dark:hover:text-white ${isCollapsed ? "hidden" : ""}`}
            aria-label="Settings"
          >
            ⚙
          </Link>
        </div>
      </aside>
      {deleteTarget && (
        <ConfirmDialog
          title="Delete conversation?"
          description={`“${deleteTarget.title || "New chat"}” and all its messages will be permanently deleted.`}
          confirmLabel="Delete conversation"
          busy={deleting}
          onCancel={() => setDeleteTarget(null)}
          onConfirm={handleDelete}
        />
      )}
    </>
  );
};

export default Sidebar;
