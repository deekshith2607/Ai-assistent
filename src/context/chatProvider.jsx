import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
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
  MESSAGE_PAGE_SIZE,
  updateConversationTitle,
} from "../services/databaseservice.js";
import { askAi } from "../services/aiservice.js";

const ChatContext = createContext(null);
const ConversationContext = createContext(null);

export function ChatProvider({ children }) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [conversations, setConversations] = useState([]);
  const [activeConversation, setActiveConversation] = useState(null);

  const [messages, setMessages] = useState([]);

  const [chatLoading, setChatLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [olderMessagesLoading, setOlderMessagesLoading] = useState(false);
  const [hasOlderMessages, setHasOlderMessages] = useState(false);
  const [messageOffset, setMessageOffset] = useState(0);
  const [error, setError] = useState("");

  const userId = user?.$id;

  const activeConversationRef = useRef(activeConversation);
  activeConversationRef.current = activeConversation;

  const messageRequestId = useRef(0);

  useEffect(() => {
    if (userId) return;

    messageRequestId.current += 1;
    setConversations([]);
    setActiveConversation(null);
    setMessages([]);
    setChatLoading(false);
    setOlderMessagesLoading(false);
    setHasOlderMessages(false);
    setMessageOffset(0);
  }, [userId]);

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

  const createChat = useCallback(async () => {
    try {
      if (!userId) throw new Error("Sign in to start a conversation.");
      messageRequestId.current += 1;
      setOlderMessagesLoading(false);
      setHasOlderMessages(false);
      setMessageOffset(0);
      setError("");
      const chat = await createConversation(userId);
      setConversations((items) => [chat, ...items]);
      setActiveConversation(chat.$id);
      setMessages([]);
      navigate(`/dashboard/chat/${chat.$id}`);
      return chat.$id;
    } catch (err) {
      setError(err.message || "Unable to create a conversation.");
      throw err;
    }
  }, [navigate, userId]);

  const getMessages = useCallback(
    async (id) => {
      if (!userId || !id) return;

      const requestId = ++messageRequestId.current;
      setMessages([]);
      setMessageOffset(0);
      setHasOlderMessages(false);
      setOlderMessagesLoading(false);

      try {
        setChatLoading(true);
        setError("");
        setActiveConversation(id);

        const loadedMessages = await loadMessages(userId, id);

        if (requestId !== messageRequestId.current) return;
        setMessages(loadedMessages);
        setMessageOffset(loadedMessages.length);
        setHasOlderMessages(loadedMessages.length === MESSAGE_PAGE_SIZE);
      } catch (err) {
        if (requestId !== messageRequestId.current) return;
        setError(err.message || "Unable to load messages.");
      } finally {
        if (requestId === messageRequestId.current) setChatLoading(false);
      }
    },
    [userId,activeConversation],
  );

  const loadOlderMessages = async (id) => {
    if (!userId || !id || !hasOlderMessages || olderMessagesLoading) return;

    const requestId = ++messageRequestId.current;
    setOlderMessagesLoading(true);
    try {
      const olderMessages = await loadMessages(userId, id, messageOffset);
      if (requestId !== messageRequestId.current) return;
      setMessages((current) => [...olderMessages, ...current]);
      setMessageOffset((current) => current + olderMessages.length);
      setHasOlderMessages(olderMessages.length === MESSAGE_PAGE_SIZE);
    } catch (err) {
      if (requestId !== messageRequestId.current) return;
      setError(err.message || "Unable to load older messages.");
    } finally {
      if (requestId === messageRequestId.current)
        setOlderMessagesLoading(false);
    }
  };

  const renameConversation = useCallback(async (id, title) => {
    const cleanTitle = title?.trim();

    const updatedConversation = await updateConversationTitle(id, cleanTitle);
    setConversations((items) =>
      items.map((item) => (item.$id === id ? updatedConversation : item)),
    );
    return updatedConversation;
  }, []);

  const deleteConversation = useCallback(
    async (id) => {
      if (!userId) throw new Error("Sign in to delete a conversation.");
      await deleteConversationFromDb(id, userId);
      setConversations((items) => items.filter((item) => item.$id !== id));
      if (activeConversationRef.current === id) {
        messageRequestId.current += 1;
        setOlderMessagesLoading(false);
        setHasOlderMessages(false);
        setMessageOffset(0);
        setActiveConversation(null);
        setMessages([]);
        navigate("/dashboard/chat");
      }
    },
    [navigate, userId],
  );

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
    } catch (err) {
      setError(err.message || "Unable to send your message.");
      throw err;
    } finally {
      setSending(false);
    }
  };

  const conversationValue = useMemo(
    () => ({ conversations, renameConversation, deleteConversation }),
    [conversations, renameConversation, deleteConversation],
  );

  return (
    <ConversationContext.Provider value={conversationValue}>
      <ChatContext.Provider
        value={{
          conversations,
          messages,
          setMessages,
          activeConversation,
          chatLoading,
          sending,
          error,
          createChat,
          createMessage,
          getMessages,
          loadOlderMessages,
          olderMessagesLoading,
          hasOlderMessages,
          refreshConversations,
          renameConversation,
          deleteConversation,
        }}
      >
        {children}
      </ChatContext.Provider>
    </ConversationContext.Provider>
  );
}

export const useChat = () => {
  const value = useContext(ChatContext);
  if (!value) throw new Error("useChat must be used inside ChatProvider.");
  return value;
};

export const useConversations = () => {
  const value = useContext(ConversationContext);
  if (!value)
    throw new Error("useConversations must be used inside ChatProvider.");
  return value;
};

export default ChatProvider;
