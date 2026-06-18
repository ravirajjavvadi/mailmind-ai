'use server';

import { db } from "@/lib/db";
import { workflows, emailLogs } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getAllWorkflows() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return [];

  // In Drizzle, joining is a bit more verbose, but we can just fetch raw workflows and we'll manually attach app and template names on client or do a relational query.
  // Using Drizzle's relational query API since we defined relations in schema.ts!
  return await db.query.workflows.findMany({
    where: eq(workflows.userId, session.user.id),
    orderBy: [desc(workflows.createdAt)],
    with: {
      app: true,
      template: true,
    }
  });
}

export async function createWorkflow(data: { name: string, appId: string, triggerEvent: string, templateId: string, condition?: string }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  const [workflow] = await db.insert(workflows).values({
    userId: session.user.id,
    name: data.name,
    appId: data.appId,
    triggerEvent: data.triggerEvent,
    templateId: data.templateId,
    condition: data.condition || null,
  }).returning();

  return workflow;
}

export async function deleteWorkflow(id: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  // Remove the foreign key constraint issue by nullifying the relation in history first
  await db.update(emailLogs)
    .set({ workflowId: null })
    .where(eq(emailLogs.workflowId, id));

  await db.delete(workflows).where(eq(workflows.id, id));
  return { success: true };
}
