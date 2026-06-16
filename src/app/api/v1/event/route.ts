import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { events, apps } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import { processWorkflow } from "@/lib/services/workflow-processor";

/**
 * POST /api/v1/event
 * This is the endpoint client websites will call.
 * Headers: x-api-key: mm_live_xxxx
 * Body: { "name": "STUDENT_INACTIVE", "data": { "student_id": "123" } }
 */
export async function POST(request: Request) {
  try {
    const apiKey = request.headers.get("x-api-key");
    if (!apiKey) {
      return NextResponse.json({ error: "Missing API Key" }, { status: 401 });
    }

    // 1. Validate API Key and Find App
    const app = await db.query.apps.findFirst({
      where: eq(apps.apiKey, apiKey),
    });

    if (!app) {
      return NextResponse.json({ error: "Invalid API Key" }, { status: 401 });
    }

    // 2. Parse Event Data
    const body = await request.json();
    const { name, data } = body;

    if (!name) {
      return NextResponse.json({ error: "Event name is required" }, { status: 400 });
    }

    // 3. Store Event in Database
    const [newEvent] = await db.insert(events).values({
      appId: app.id,
      name,
      userId: app.userId,
      data: data || {},
    }).returning();

    console.log(`[MailMind] Received event: ${name} for App: ${app.name}`);
    console.log(`[MailMind] Triggering Workflow Processor...`);

    // 4. Trigger Workflow Processor (Phase 3)
    await processWorkflow(newEvent);
    
    console.log(`[MailMind] Workflow Processor finished.`);

    return NextResponse.json({
      success: true,
      message: "Event received",
      eventId: newEvent.id,
    });
  } catch (error) {
    console.error("[MailMind] API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
