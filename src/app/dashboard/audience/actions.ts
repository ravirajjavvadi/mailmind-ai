'use server';

import { db } from "@/lib/db";
import { audience } from "@/lib/db/schema";
import { eq, desc } from "drizzle-orm";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function getAudience() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return [];

  return await db.select()
    .from(audience)
    .where(eq(audience.userId, session.user.id))
    .orderBy(desc(audience.createdAt));
}
