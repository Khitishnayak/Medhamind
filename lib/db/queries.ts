import "server-only";

import {
  and,
  asc,
  count,
  desc,
  eq,
  gt,
  gte,
  inArray,
  lt,
  type SQL,
} from "drizzle-orm";
import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import type { ArtifactKind } from "@/components/artifact";
import type { VisibilityType } from "@/components/visibility-selector";
import { ChatSDKError } from "../errors";
import type { AppUsage } from "../usage";
import { generateUUID } from "../utils";
import {
  type Chat,
  chat,
  type DBMessage,
  type Document,
  document,
  message,
  type Suggestion,
  stream,
  suggestion,
  type User,
  user,
  vote,
} from "./schema";
import { generateHashedPassword } from "./utils";

// In-memory storage for offline / zero-config local development
const memUsers = new Map<string, User>();
const memChats = new Map<string, Chat>();
const memMessages = new Map<string, DBMessage[]>();
const memDocuments = new Map<string, Document[]>();
const memVotes = new Map<string, any[]>();
const memStreams = new Map<string, string>();
const memSuggestions = new Map<string, Suggestion[]>();

const hasPostgres = Boolean(
  process.env.POSTGRES_URL && process.env.POSTGRES_URL.trim() !== ""
);

let db: any = null;
if (hasPostgres) {
  try {
    const client = postgres(process.env.POSTGRES_URL!);
    db = drizzle(client);
  } catch (_e) {
    db = null;
  }
}

export async function getUser(email: string): Promise<User[]> {
  if (db) {
    try {
      return await db.select().from(user).where(eq(user.email, email));
    } catch (_error) {
      // Fall back to in-memory
    }
  }

  const found = Array.from(memUsers.values()).filter((u) => u.email === email);
  return found;
}

export async function createUser(email: string, password: string) {
  const hashedPassword = generateHashedPassword(password);
  const newUser: User = {
    id: generateUUID(),
    email,
    password: hashedPassword,
  };

  if (db) {
    try {
      return await db.insert(user).values({ email, password: hashedPassword });
    } catch (_error) {
      // Fall back to in-memory
    }
  }

  memUsers.set(newUser.id, newUser);
  return [newUser];
}

export async function createGuestUser() {
  const id = generateUUID();
  const email = `guest-${Date.now()}`;
  const password = generateHashedPassword(generateUUID());
  const guest: User = { id, email, password };

  if (db) {
    try {
      return await db.insert(user).values({ email, password }).returning({
        id: user.id,
        email: user.email,
      });
    } catch (_error) {
      // Fall back to in-memory
    }
  }

  memUsers.set(id, guest);
  return [{ id, email }];
}

export async function saveChat({
  id,
  userId,
  title,
  visibility,
}: {
  id: string;
  userId: string;
  title: string;
  visibility: VisibilityType;
}) {
  const newChat: Chat = {
    id,
    createdAt: new Date(),
    userId,
    title,
    visibility,
    lastContext: null,
  };

  if (db) {
    try {
      return await db.insert(chat).values(newChat);
    } catch (_error) {
      // Fall back to in-memory
    }
  }

  memChats.set(id, newChat);
  return [newChat];
}

export async function deleteChatById({ id }: { id: string }) {
  if (db) {
    try {
      await db.delete(vote).where(eq(vote.chatId, id));
      await db.delete(message).where(eq(message.chatId, id));
      await db.delete(stream).where(eq(stream.chatId, id));
      const [chatsDeleted] = await db
        .delete(chat)
        .where(eq(chat.id, id))
        .returning();
      return chatsDeleted;
    } catch (_error) {
      // Fall back
    }
  }

  const existing = memChats.get(id);
  memChats.delete(id);
  memMessages.delete(id);
  memVotes.delete(id);
  memStreams.delete(id);
  return existing;
}

export async function deleteAllChatsByUserId({ userId }: { userId: string }) {
  if (db) {
    try {
      const userChats = await db
        .select({ id: chat.id })
        .from(chat)
        .where(eq(chat.userId, userId));

      if (userChats.length > 0) {
        const chatIds = userChats.map((c: any) => c.id);
        await db.delete(vote).where(inArray(vote.chatId, chatIds));
        await db.delete(message).where(inArray(message.chatId, chatIds));
        await db.delete(stream).where(inArray(stream.chatId, chatIds));
        const deletedChats = await db
          .delete(chat)
          .where(eq(chat.userId, userId))
          .returning();
        return { deletedCount: deletedChats.length };
      }
    } catch (_error) {
      // Fall back
    }
  }

  let countDeleted = 0;
  for (const [cId, c] of memChats.entries()) {
    if (c.userId === userId) {
      memChats.delete(cId);
      memMessages.delete(cId);
      countDeleted++;
    }
  }
  return { deletedCount: countDeleted };
}

export async function getChatsByUserId({
  id,
  limit,
  startingAfter,
  endingBefore,
}: {
  id: string;
  limit: number;
  startingAfter: string | null;
  endingBefore: string | null;
}) {
  if (db) {
    try {
      const extendedLimit = limit + 1;
      const query = (whereCondition?: SQL<any>) =>
        db
          .select()
          .from(chat)
          .where(
            whereCondition
              ? and(whereCondition, eq(chat.userId, id))
              : eq(chat.userId, id)
          )
          .orderBy(desc(chat.createdAt))
          .limit(extendedLimit);

      let filteredChats: Chat[] = [];
      if (startingAfter) {
        const [selectedChat] = await db
          .select()
          .from(chat)
          .where(eq(chat.id, startingAfter))
          .limit(1);
        if (selectedChat) {
          filteredChats = await query(
            gt(chat.createdAt, selectedChat.createdAt)
          );
        }
      } else if (endingBefore) {
        const [selectedChat] = await db
          .select()
          .from(chat)
          .where(eq(chat.id, endingBefore))
          .limit(1);
        if (selectedChat) {
          filteredChats = await query(
            lt(chat.createdAt, selectedChat.createdAt)
          );
        }
      } else {
        filteredChats = await query();
      }

      const hasMore = filteredChats.length > limit;
      return {
        chats: hasMore ? filteredChats.slice(0, limit) : filteredChats,
        hasMore,
      };
    } catch (_error) {
      // Fall back
    }
  }

  const userChats = Array.from(memChats.values())
    .filter((c) => c.userId === id)
    .sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());

  const hasMore = userChats.length > limit;
  return {
    chats: hasMore ? userChats.slice(0, limit) : userChats,
    hasMore,
  };
}

export async function getChatById({ id }: { id: string }) {
  if (db) {
    try {
      const [selectedChat] = await db
        .select()
        .from(chat)
        .where(eq(chat.id, id));
      if (selectedChat) return selectedChat;
    } catch (_error) {
      // Fall back
    }
  }

  return memChats.get(id) ?? null;
}

export async function saveMessages({ messages }: { messages: DBMessage[] }) {
  if (db) {
    try {
      return await db.insert(message).values(messages);
    } catch (_error) {
      // Fall back
    }
  }

  for (const msg of messages) {
    const chatMsgs = memMessages.get(msg.chatId) || [];
    chatMsgs.push(msg);
    memMessages.set(msg.chatId, chatMsgs);
  }
  return messages;
}

export async function getMessagesByChatId({ id }: { id: string }) {
  if (db) {
    try {
      return await db
        .select()
        .from(message)
        .where(eq(message.chatId, id))
        .orderBy(asc(message.createdAt));
    } catch (_error) {
      // Fall back
    }
  }

  return memMessages.get(id) || [];
}

export async function voteMessage({
  chatId,
  messageId,
  type,
}: {
  chatId: string;
  messageId: string;
  type: "up" | "down";
}) {
  if (db) {
    try {
      const [existingVote] = await db
        .select()
        .from(vote)
        .where(and(eq(vote.messageId, messageId)));

      if (existingVote) {
        return await db
          .update(vote)
          .set({ isUpvoted: type === "up" })
          .where(and(eq(vote.messageId, messageId), eq(vote.chatId, chatId)));
      }
      return await db.insert(vote).values({
        chatId,
        messageId,
        isUpvoted: type === "up",
      });
    } catch (_error) {
      // Fall back
    }
  }

  const votes = memVotes.get(chatId) || [];
  const existing = votes.find((v) => v.messageId === messageId);
  if (existing) {
    existing.isUpvoted = type === "up";
  } else {
    votes.push({ chatId, messageId, isUpvoted: type === "up" });
  }
  memVotes.set(chatId, votes);
  return votes;
}

export async function getVotesByChatId({ id }: { id: string }) {
  if (db) {
    try {
      return await db.select().from(vote).where(eq(vote.chatId, id));
    } catch (_error) {
      // Fall back
    }
  }

  return memVotes.get(id) || [];
}

export async function getMessageById({ id }: { id: string }) {
  if (db) {
    try {
      return await db.select().from(message).where(eq(message.id, id));
    } catch (_error) {
      // Fall back
    }
  }

  for (const list of memMessages.values()) {
    const found = list.find((m) => m.id === id);
    if (found) return [found];
  }
  return [];
}

export async function deleteMessagesByChatIdAfterTimestamp({
  chatId,
  timestamp,
}: {
  chatId: string;
  timestamp: Date;
}) {
  if (db) {
    try {
      return await db
        .delete(message)
        .where(
          and(eq(message.chatId, chatId), gte(message.createdAt, timestamp))
        );
    } catch (_error) {
      // Fall back
    }
  }

  const list = memMessages.get(chatId) || [];
  const filtered = list.filter(
    (m) => m.createdAt.getTime() < timestamp.getTime()
  );
  memMessages.set(chatId, filtered);
  return list;
}

export async function updateChatVisibilityById({
  chatId,
  visibility,
}: {
  chatId: string;
  visibility: VisibilityType;
}) {
  if (db) {
    try {
      return await db
        .update(chat)
        .set({ visibility })
        .where(eq(chat.id, chatId));
    } catch (_error) {
      // Fall back
    }
  }

  const c = memChats.get(chatId);
  if (c) c.visibility = visibility;
  return c;
}

export async function updateChatTitleById({
  chatId,
  title,
}: {
  chatId: string;
  title: string;
}) {
  if (db) {
    try {
      return await db.update(chat).set({ title }).where(eq(chat.id, chatId));
    } catch (_error) {
      // Fall back
    }
  }

  const c = memChats.get(chatId);
  if (c) c.title = title;
  return c;
}

export async function updateChatLastContextById({
  chatId,
  context,
}: {
  chatId: string;
  context: AppUsage;
}) {
  if (db) {
    try {
      return await db
        .update(chat)
        .set({ lastContext: context })
        .where(eq(chat.id, chatId));
    } catch (_error) {
      // Fall back
    }
  }

  const c = memChats.get(chatId);
  if (c) c.lastContext = context;
  return c;
}

export async function getDocumentsById({ id }: { id: string }) {
  if (db) {
    try {
      return await db
        .select()
        .from(document)
        .where(eq(document.id, id))
        .orderBy(asc(document.createdAt));
    } catch (_error) {
      // Fall back
    }
  }

  return memDocuments.get(id) || [];
}

export async function getDocumentById({ id }: { id: string }) {
  const docs = await getDocumentsById({ id });
  return docs[0] ?? null;
}

export async function saveDocument({
  id,
  title,
  kind,
  content,
  userId,
}: {
  id: string;
  title: string;
  kind: ArtifactKind;
  content: string;
  userId: string;
}) {
  const newDoc: Document = {
    id,
    title,
    kind,
    content,
    userId,
    createdAt: new Date(),
  };

  if (db) {
    try {
      return await db.insert(document).values(newDoc).returning();
    } catch (_error) {
      // Fall back
    }
  }

  const docs = memDocuments.get(id) || [];
  docs.push(newDoc);
  memDocuments.set(id, docs);
  return [newDoc];
}

export async function deleteDocumentsByIdAfterTimestamp({
  id,
  timestamp,
}: {
  id: string;
  timestamp: Date;
}) {
  if (db) {
    try {
      return await db
        .delete(document)
        .where(and(eq(document.id, id), gt(document.createdAt, timestamp)))
        .returning();
    } catch (_error) {
      // Fall back
    }
  }

  const docs = memDocuments.get(id) || [];
  const kept = docs.filter((d) => d.createdAt.getTime() <= timestamp.getTime());
  memDocuments.set(id, kept);
  return docs;
}

export async function saveSuggestions({
  suggestions: newSuggestions,
}: {
  suggestions: Suggestion[];
}) {
  if (db) {
    try {
      return await db.insert(suggestion).values(newSuggestions);
    } catch (_error) {
      // Fall back
    }
  }

  for (const s of newSuggestions) {
    const list = memSuggestions.get(s.documentId) || [];
    list.push(s);
    memSuggestions.set(s.documentId, list);
  }
  return newSuggestions;
}

export async function getSuggestionsByDocumentId({
  documentId,
}: {
  documentId: string;
}) {
  if (db) {
    try {
      return await db
        .select()
        .from(suggestion)
        .where(eq(suggestion.documentId, documentId));
    } catch (_error) {
      // Fall back
    }
  }

  return memSuggestions.get(documentId) || [];
}

export async function getMessageCountByUserId({
  userId,
  differenceInHours,
}: {
  userId: string;
  differenceInHours: number;
}) {
  if (db) {
    try {
      const [stats] = await db
        .select({ count: count() })
        .from(message)
        .innerJoin(chat, eq(message.chatId, chat.id))
        .where(
          and(
            eq(chat.userId, userId),
            gte(
              message.createdAt,
              new Date(Date.now() - differenceInHours * 60 * 60 * 1000)
            )
          )
        );
      return stats ? Number(stats.count) : 0;
    } catch (_error) {
      // Fall back
    }
  }

  return 0;
}

export async function createStreamId({
  streamId,
  chatId,
}: {
  streamId: string;
  chatId: string;
}) {
  if (db) {
    try {
      return await db
        .insert(stream)
        .values({ id: streamId, chatId, createdAt: new Date() });
    } catch (_error) {
      // Fall back
    }
  }

  memStreams.set(chatId, streamId);
  return [{ id: streamId, chatId }];
}

export async function getStreamIdsByChatId({ chatId }: { chatId: string }) {
  if (db) {
    try {
      return await db
        .select({ id: stream.id })
        .from(stream)
        .where(eq(stream.chatId, chatId));
    } catch (_error) {
      // Fall back
    }
  }

  const sId = memStreams.get(chatId);
  return sId ? [{ id: sId }] : [];
}
