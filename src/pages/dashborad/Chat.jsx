import { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import { useAuth } from "../../context/Authprovider";
import { useChat } from "../../context/chatProvider";
import MarkdownMessage from "../../components/MarkdownMessage";

const suggestions = [
  ["✧", "Help me brainstorm", "Explore ideas for a project"],
  ["⌘", "Help me write", "Find the right words"],
  ["↗", "Help me learn", "Make a new topic clearer"],
];

function Chat() {
  const { chatId } = useParams();
  const { user } = useAuth();
  const { messages, chatLoading, sending, error, createMessage, getMessages,
    loadOlderMessages, olderMessagesLoading, hasOlderMessages , setMessages } =
    useChat();
  const [draft, setDraft] = useState("");
  const [sendError, setSendError] = useState("");
  const bottomRef = useRef(null);
  const loadingOlderRef = useRef(false);
  

  useEffect(() => {
    const load = async () => {
      if (chatId) await getMessages(chatId);
      else setMessages([])
    };
    load();
  }, [chatId, getMessages]);
  useEffect(() => {
    if (loadingOlderRef.current) {
      loadingOlderRef.current = false;
      return;
    }
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, sending]);

  const loadOlder = async () => {
    loadingOlderRef.current = true;
    await loadOlderMessages(chatId);
    loadingOlderRef.current = false;
  };

  const send = async (value = draft) => {
    const content = value.trim();
    if (!content || sending) return;
    setDraft("");
    setSendError("");
    try {
      await createMessage({ conversation_id: chatId, content });
    } catch (err) {
      setDraft(content);
      setSendError(err.message || "Message could not be sent.");
    }
  };

  return (
    <div className="flex h-[calc(100vh)] min-h-14 flex-col bg-[#fafbf9] dark:bg-[#101713]">
      <div className="flex h-14 w-full shrink-0 items-center border-b border-stone-200 bg-white px-5 dark:border-white/10 dark:bg-[#151e18] justify-center md:px-8-30 md:justify-normal">
        <span className="rounded-md border border-stone-200 px-2 py-1.5 text-[11px] text-stone-600 dark:border-white/10 dark:text-stone-300">
          ✳ Verdant AI
        </span>
        <span className="ml-3 truncate text-xs font-medium text-stone-700 dark:text-stone-200">
          {chatId ? "Conversation" : "New conversation"}
        </span>
      </div>
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col overflow-hidden px-5">
        {!chatId && messages.length === 0 && !chatLoading ? (
          <div className="flex flex-1 flex-col justify-center py-8">
            <div className="mb-8 text-center">
              <span className="mx-auto mb-5 grid size-12 place-items-center rounded-2xl bg-emerald-800 text-2xl text-white">
                ✳
              </span>
              <h1 className="text-2xl font-semibold tracking-tight text-stone-800 dark:text-stone-100">
                What’s on your mind, {user?.name?.split(" ")[0] || "there"}?
              </h1>
              <p className="mt-2 text-sm text-stone-500 dark:text-stone-400">
                A little space to think, explore, and make something meaningful.
              </p>
            </div>
            <div className="mb-5 grid gap-3 sm:grid-cols-3">
              {suggestions.map(([icon, title, description]) => (
                <button
                  type="button"
                  key={title}
                  onClick={() => send(`${title}: ${description}`)}
                  disabled={sending}
                  className="rounded-xl border border-stone-200 bg-white p-4 text-left shadow-sm hover:border-emerald-400 dark:border-white/10 dark:bg-[#18221c]"
                >
                  <span className="text-lg text-emerald-700 dark:text-emerald-400">
                    {icon}
                  </span>
                  <p className="mt-3 text-xs font-semibold text-stone-700 dark:text-stone-200">
                    {title}
                  </p>
                  <p className="mt-1 text-[11px] text-stone-400">
                    {description}
                  </p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div
            className="no-scrollBar flex-1 space-y-5 overflow-y-auto py-6"
            aria-live="polite"
          >
            {hasOlderMessages && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={loadOlder}
                  disabled={olderMessagesLoading}
                  className="rounded-md px-3 py-2 text-xs text-emerald-700 hover:bg-emerald-50 disabled:opacity-60 dark:text-emerald-300 dark:hover:bg-white/5"
                >
                  {olderMessagesLoading ? "Loading…" : "Load older messages"}
                </button>
              </div>
            )}
            {chatLoading && messages.length === 0 && (
              <p className="text-center text-sm text-stone-500">
                Loading conversation…
              </p>
            )}
            {messages?.map((message) => (
              <div
                key={message.$id}
                className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-6  ${message.role === "user" ? "bg-emerald-800 text-white" : "border border-stone-200 bg-white text-stone-700 dark:border-white/10 dark:bg-[#18221c] dark:text-stone-200" }`}
                >
                  <p className="mb-1 text-[10px] font-semibold opacity-70">
                    {message.role === "user"
                      ? user?.name || "You"
                      : "Verdant AI"}
                  </p>
                  <MarkdownMessage content={message.content} />
                </div>
              </div>
            ))}
            {sending && (
              <div className="flex justify-start ">
                <div className="flex items-center gap-2 rounded-2xl border  border-stone-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-[#18221c]">
                  <span className="flex gap-1" aria-hidden="true">
                    <i className="size-2 animate-bounce rounded-full bg-emerald-600 [animation-delay:-.25s]" />
                    <i className="size-2 animate-bounce rounded-full bg-emerald-600 [animation-delay:-.12s]" />
                    <i className="size-2 animate-bounce rounded-full bg-emerald-600" />
                  </span>
                  <span className="text-xs text-stone-500">Thinking…</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        )}
        {(error || sendError) && (
          <p
            role="alert"
            className="mb-2 text-xs text-red-600 dark:text-red-400"
          >
            {sendError || error}
          </p>
        )}
        <form
          onSubmit={(event) => {
            event.preventDefault();
            send();
          }}
          className="mb-4 rounded-xl border border-stone-200 bg-white p-3 shadow-sm dark:border-white/10 dark:bg-[#18221c]"
        >
          <textarea
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter" && !event.shiftKey) {
                event.preventDefault();
                send();
              }
            }}
            rows={2}
            aria-label="Message Verdant AI"
            placeholder="Message Verdant…"
            disabled={sending}
            className="w-full resize-none bg-transparent px-2 pt-1 text-sm text-stone-800 outline-none placeholder:text-stone-400 disabled:opacity-60 dark:text-stone-100"
          />
          <div className="flex items-center justify-between pt-2">
            <span className="text-[10px] text-stone-400">
              Enter to send · Shift+Enter for a new line
            </span>
            <button
              type="submit"
              disabled={!draft.trim() || sending}
              className="grid size-8 place-items-center rounded-md bg-emerald-800 text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              {sending ? (
                <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              ) : (
                "↑"
              )}
            </button>
          </div>
        </form>
      </main>
    </div>
  );
}

export default Chat;
