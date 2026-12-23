import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./Authprovider";
import {
  createConversation,
  createMessages,
  deleteConversation as deleteConversationFromDb,
  loadConversations,
  loadMessages,
  updateConversationTitle,
} from "../services/databaseservice.js";
import { askAi } from "../services/aiservice.js";

const ChatContext = createContext(null);

export function ChatProvider({ children }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [chatLoading, setChatLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");
  const userId = user?.$id;

  const refreshConversations = useCallback(async () => {
    if (!userId) return;
    try {
      setChatLoading(true);
      setError("");
      setConversations(await loadConversations(userId));
    } catch (err) {
      setError(err.message || "Unable to load conversations.");
    } finally {
      setChatLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    const fetchConversations = async () => {
      await refreshConversations();
    };
    fetchConversations();
  }, [refreshConversations]);

  const createChat = async () => {
    if (!userId) throw new Error("Sign in to start a conversation.");
    setError("");
    const chat = await createConversation(userId);
    setConversations((items) => [chat, ...items]);
    setActiveConversation(chat.$id);
    setMessages([]);
    navigate(`/dashboard/chat/${chat.$id}`);
    return chat.$id;
  };

  const getMessages = async (id) => {
    if (!userId || !id) return;
    try {
      setChatLoading(true);
      setError("");
      setActiveConversation(id);
      setMessages(await loadMessages(userId, id));
    } catch (err) {
      setError(err.message || "Unable to load messages.");
    } finally {
      setChatLoading(false);
    }
  };

  const renameConversation = async (id, title) => {
    const cleanTitle = title?.trim();

    const updatedConversation = await updateConversationTitle(id, cleanTitle);
    setConversations((items) =>
      items.map((item) => (item.$id === id ? updatedConversation : item)),
    );
    return updatedConversation;
  };

  const deleteConversation = async (id) => {
    if (!userId) throw new Error("Sign in to delete a conversation.");
    await deleteConversationFromDb(id, userId);
    setConversations((items) => items.filter((item) => item.$id !== id));
    if (activeConversation === id) {
      setActiveConversation(null);
      setMessages([]);
      navigate("/dashboard/chat");
    }
  };

  const createMessage = async ({ conversation_id, content }) => {
    const text = content?.trim();
    if (!text) return;
    if (!userId) throw new Error("Sign in to send a message.");
    setSending(true);
    setError("");
    try {
      const isNewConversation = !conversation_id;
      const conversationId = conversation_id || (await createChat());
      const conversation = conversations.find(
        (item) => item.$id === conversationId,
      );
      if (isNewConversation || conversation?.title === "New chat") {
        const title = text.replace(/\s+/g, " ").slice(0, 60);
        const updatedConversation = await updateConversationTitle(
          conversationId,
          title,
        );
        setConversations((items) =>
          items.map((item) =>
            item.$id === conversationId ? updatedConversation : item,
          ),
        );
      }
      const userMessages = await createMessages({
        conversation_id: conversationId,
        userId,
        content: text,
        role: "user",
      });
      setMessages((items) => [...items, ...userMessages]);

      const conversationMessages = [
        ...messages.map((message) => ({
          role: message.role === "ai" ? "assistant" : "user",
          content: message.content,
        })),
        { role: "user", content: text },
      ];

      const reply = await askAi(conversationMessages);
      const assistantMessages = await createMessages({
        conversation_id: conversationId,
        userId,
        content: reply,
        role: "ai",
      });
      setMessages((items) => [...items, ...assistantMessages]);
      await refreshConversations();
    } catch (err) {
      setError(err.message || "Unable to send your message.");
      throw err;
    } finally {
      setSending(false);
    }
  };

  return (
    <ChatContext.Provider
      value={{
        conversations,
        messages,
        activeConversation,
        chatLoading,
        sending,
        error,
        createChat,
        createMessage,
        getMessages,
        refreshConversations,
        renameConversation,
        deleteConversation,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export const useChat = () => {
  const value = useContext(ChatContext);
  if (!value) throw new Error("useChat must be used inside ChatProvider.");
  return value;
};

export default ChatProvider;
