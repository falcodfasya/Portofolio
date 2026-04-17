"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function markMessageRead(id: string) {
  await prisma.message.update({
    where: { id },
    data: { read: true },
  });
  revalidatePath("/admin/dashboard/messages");
  return { success: true };
}

export async function deleteMessage(id: string) {
  await prisma.message.delete({
    where: { id },
  });
  revalidatePath("/admin/dashboard/messages");
  return { success: true };
}

export async function getChatMessages(sessionId: string) {
  return await prisma.message.findMany({
    where: { sessionId },
    orderBy: { createdAt: "asc" },
  });
}

export async function sendMessage(formData: FormData) {
  const sessionId = formData.get("sessionId") as string;
  const message = formData.get("message") as string;
  const isAdminStr = formData.get("isAdmin");
  const isAdmin = isAdminStr === "true";
  
  // Optional visitor info
  const name = formData.get("name") as string || null;
  const email = formData.get("email") as string || null;

  if (!sessionId || !message.trim()) {
    return { success: false, error: "Missing required fields" };
  }

  await prisma.message.create({
    data: {
      sessionId,
      message,
      isAdmin,
      name,
      email,
      read: isAdmin ? true : false,
    },
  });

  revalidatePath("/admin/dashboard/messages");
  return { success: true };
}

export async function getAdminChatSessions() {
  // Get all unique sessions with their latest message
  // Prisma doesn't have a direct DISTINCT ON like Postgres, so we fetch grouped or all and map.
  
  const messages = await prisma.message.findMany({
    orderBy: { createdAt: "desc" },
  });
  
  const sessionsMap = new Map();
  
  for (const msg of messages) {
    if (!sessionsMap.has(msg.sessionId)) {
      sessionsMap.set(msg.sessionId, {
        sessionId: msg.sessionId,
        name: msg.name || "Anonymous",
        email: msg.email || "",
        lastMessage: msg.message,
        time: msg.createdAt,
        unreadCount: (msg.isAdmin || msg.read) ? 0 : 1,
        // we'll accumulate unread below
      });
    } else {
      const existing = sessionsMap.get(msg.sessionId);
      if (!msg.isAdmin && !msg.read) {
        existing.unreadCount += 1;
      }
      if (msg.name && existing.name === "Anonymous") {
        existing.name = msg.name;
      }
      if (msg.email && existing.email === "") {
        existing.email = msg.email;
      }
    }
  }

  return Array.from(sessionsMap.values());
}
