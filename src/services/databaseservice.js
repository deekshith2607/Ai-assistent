import { Databases, ID, Permission, Query, Role, TablesDB } from "appwrite";
import { client } from "./appwrite";

export const db = new TablesDB(client);

export const db_id = import.meta.env.VITE_APPWRITE_DATABASE_ID;
export const conversation_id = import.meta.env.VITE_APPWRITE_CONVERSATIONS_TABLE_ID;
export const messages_id = import.meta.env.VITE_APPWRITE_MESSAGES_TABLE_ID;

// funtion for creating coversation

export const createConversation = async (userId) => {
  try {
    const conversation = await db.createRow({
      databaseId: db_id,
      tableId: conversation_id,
      rowId: ID.unique(),

      data: {
        userid: userId,
        title: "New chat",
      },

      permissions: [
        Permission.read(Role.user(userId)),
        Permission.update(Role.user(userId)),
        Permission.delete(Role.user(userId)),
      ],
    });
    return conversation;
  } catch (err) {
    console.error("Create conversation error:", err);
    throw err;
  }
};

//function to crate messages

export const createMessages = async ({
  conversation_id,
  userId,
  content,
  role,
}) => {
  try {
    const chunks = [];
    const characters = Array.from(content || "");
    for (let index = 0; index < characters.length; index += 10000) {
      chunks.push(characters.slice(index, index + 10000).join(""));
    }

    const savedMessages = [];
    for (const chunk of chunks) {
      const message = await db.createRow({
        databaseId: db_id,
        tableId: messages_id,
        rowId: ID.unique(),
        data: { conversationid: conversation_id, userid: userId, role, content: chunk },
        permissions: [
          Permission.read(Role.user(userId)),
          Permission.update(Role.user(userId)),
          Permission.delete(Role.user(userId)),
        ],
      });
      savedMessages.push(message);
    }
    return savedMessages;
  } catch (error) {
    console.error("Save message error:", error);
    throw error;
  }
};

//funtion to load conversations

export const loadConversations = async (userId) => {
  try {
    const conversations = await db.listRows({
      databaseId: db_id,
      tableId: conversation_id,

      queries: [
        Query.equal("userid", userId),
        Query.orderDesc("$updatedAt"),
        Query.limit(100),
      ],
    });
   
    return conversations.rows;
  } catch (error) {
    console.error("Load conversations error:", error);
    throw error;
  }
};

// function for loading messages

export const MESSAGE_PAGE_SIZE = 30;

export const loadMessages = async (userId, chatId, offset = 0) => {
  try {
    const message = await db.listRows({
      databaseId: db_id,
      tableId: messages_id,

      queries: [
        Query.equal("userid", userId),
        Query.equal("conversationid", chatId),
        Query.orderDesc("$createdAt"),
        Query.limit(MESSAGE_PAGE_SIZE),
        Query.offset(offset),
      ],
    });

    return message.rows.reverse();
  } catch (error) {
    console.error("Load messages error:", error);
    throw error;
  }
};

//update the conversation title

export async function updateConversationTitle(conversationId, title) {
  return db.updateRow({
    databaseId: db_id,
    tableId: conversation_id,
    rowId: conversationId,
    data: { title },
  });
}

export async function deleteConversation(conversationId, userId) {
  const messages = await loadMessages(userId, conversationId);
  await Promise.all(
    messages.map((message) =>
      db.deleteRow({
        databaseId: db_id,
        tableId: messages_id,
        rowId: message.$id,
      }),
    ),
  );
  return db.deleteRow({
    databaseId: db_id,
    tableId: conversation_id,
    rowId: conversationId,
  });
}
