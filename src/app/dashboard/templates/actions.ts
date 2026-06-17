'use server';

import { db } from "@/lib/db";
import { templates } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getUserTemplates() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return [];

  return await db.select()
    .from(templates)
    .where(eq(templates.userId, session.user.id))
    .orderBy(desc(templates.createdAt));
}

export async function deleteTemplate(id: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  await db.delete(templates)
    .where(eq(templates.id, id));

  return { success: true };
}

export async function createTemplate(name: string, subject: string, htmlContent: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  const [template] = await db.insert(templates).values({
    name,
    subject,
    htmlContent,
    userId: session.user.id,
  }).returning();

  return template;
}

export async function updateTemplate(id: string, name: string, subject: string, htmlContent: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  const [template] = await db.update(templates)
    .set({ name, subject, htmlContent })
    .where(eq(templates.id, id))
    .returning();

  return template;
}
