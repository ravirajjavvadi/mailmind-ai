'use server';

import { db } from "@/lib/db";
import { apps, events, workflows, emailLogs, users } from "@/lib/db/schema";
import { eq, desc, count, and } from "drizzle-orm";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { sendEmail } from "@/lib/email";
import { Groq } from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function getDashboardStats() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { totalSent: "0", totalEvents: "0", activeWorkflows: "0", failedEmails: "0" };

  const [allEvents] = await db.select({ value: count() }).from(events).where(eq(events.userId, session.user.id));
  const [allWorkflows] = await db.select({ value: count() }).from(workflows).where(eq(workflows.userId, session.user.id));
  const [totalSentQuery] = await db.select({ value: count() }).from(emailLogs).where(and(eq(emailLogs.userId, session.user.id), eq(emailLogs.status, "sent")));
  const [failedQuery] = await db.select({ value: count() }).from(emailLogs).where(and(eq(emailLogs.userId, session.user.id), eq(emailLogs.status, "failed")));
  const [userApps] = await db.select({ value: count() }).from(apps).where(eq(apps.userId, session.user.id));

  // Trigger high-fidelity welcome email if no apps exist (first entry)
  if (userApps.value === 0 && session.user.email) {
    try {
      const welcomeHtml = `
        <div style="background-color: #05070a; color: #f8fafc; font-family: 'Inter', sans-serif; padding: 40px; border-radius: 20px; border: 1px solid #1e293b; max-width: 600px; margin: 0 auto;">
          <div style="text-align: center; margin-bottom: 30px;">
            <div style="width: 60px; height: 60px; background: linear-gradient(135deg, #6366f1 0%, #a855f7 100%); border-radius: 12px; display: inline-flex; align-items: center; justify-content: center; margin-bottom: 20px;">
              <span style="font-size: 30px;">📧</span>
            </div>
            <h1 style="font-size: 28px; font-weight: 800; background: linear-gradient(to right, #6366f1, #a855f7); -webkit-background-clip: text; -webkit-text-fill-color: transparent; margin: 0;">MailMind AI</h1>
            <p style="color: #94a3b8; font-size: 14px; margin-top: 5px;">Protocol Initialized: Neural Connection Active</p>
          </div>

          <div style="background-color: rgba(255, 255, 255, 0.02); border: 1px solid rgba(255, 255, 255, 0.05); padding: 30px; border-radius: 16px; margin-bottom: 30px;">
            <h2 style="color: #fff; font-size: 24px; margin-top: 0;">Welcome to the Future, ${(session.user.name || 'Visionary').split(' ')[0]}!</h2>
            <p style="color: #cbd5e1; line-height: 1.6;">You've just unlocked <b>Beast Mode</b> for your business communications. MailMind AI is the world's first orchestrator built for the invisible automation of high-impact interactions.</p>
            
            <h3 style="color: #6366f1; font-size: 16px; margin-top: 25px;">What we offer:</h3>
            <ul style="color: #94a3b8; padding-left: 20px; line-height: 1.8;">
              <li><b>AI Content Forging:</b> Hyper-personalized emails using Llama-3.3-70b.</li>
              <li><b>Neural Scrapers:</b> Automated domain analysis for brand voice alignment.</li>
              <li><b>Visual Rule Builder:</b> Drag-and-drop complex automation logic.</li>
              <li><b>Invisible Automation:</b> Hands-free scaling of your communication protocols.</li>
            </ul>
          </div>

          <div style="text-align: center; margin-bottom: 30px;">
            <a href="${process.env.NEXTAUTH_URL}/dashboard" style="background: linear-gradient(135deg, #6366f1 0%, #4338ca 100%); color: #ffffff; padding: 16px 32px; border-radius: 12px; text-decoration: none; font-weight: 700; display: inline-block; box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.3);">Enter Your Control Center</a>
          </div>

          <div style="border-top: 1px solid rgba(255, 255, 255, 0.05); padding-top: 30px; margin-top: 30px;">
            <p style="color: #94a3b8; font-size: 14px; line-height: 1.5;">We're excited to see what you build with MailMind AI. If you need any assistance, the protocols are standing by.</p>
            <div style="margin-top: 20px;">
              <p style="margin: 0; font-weight: 700; color: #ffffff;">Javvadi Ravi Raj</p>
              <p style="margin: 0; color: #6366f1; font-size: 12px; font-weight: 600; text-transform: uppercase;">Founder, MailMind AI</p>
            </div>
          </div>
        </div>
      `;

      await sendEmail(
        session.user.email,
        "Welcome to MailMind AI - Protocol Initialized",
        welcomeHtml
      );
    } catch (err) {
      console.error("Failed to send high-fidelity welcome email:", err);
    }
  }
  
  return {
    totalSent: totalSentQuery.value.toString(),
    totalEvents: allEvents.value.toString(),
    activeWorkflows: allWorkflows.value.toString(),
    failedEmails: failedQuery.value.toString(),
    appCount: Number(userApps.value)
  };
}

export async function getRecentActivities() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return [];

  const activities = await db.select()
    .from(events)
    .where(eq(events.userId, session.user.id))
    .orderBy(desc(events.receivedAt))
    .limit(5);

  return activities.map(a => ({
    type: "Signal",
    target: a.name,
    time: a.receivedAt.toISOString(),
    status: "Received",
  }));
}

export async function getActiveWorkflows() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return [];

  return await db.select()
    .from(workflows)
    .where(eq(workflows.userId, session.user.id))
    .limit(5);
}

export async function getUserApps() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return [];

  return await db.select().from(apps).where(eq(apps.userId, session.user.id));
}

export async function registerApp(name: string, domain: string) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) throw new Error("Unauthorized: session.user.id is missing.");

    const apiKey = `mm_live_${Math.random().toString(36).substring(2, 15)}`;
    
    const [app] = await db.insert(apps).values({
      name,
      domain,
      apiKey,
      userId: session.user.id,
    }).returning();

    return { success: true, app, apiKey };
  } catch (err: any) {
    console.error("registerApp Error:", err);
    return { success: false, error: `${err.message} | Code: ${err.code} | Detail: ${err.detail}` };
  }
}

export async function generateAIContent(prompt: string, context: string) {
  const session = await getServerSession(authOptions);
  if (!session) throw new Error("Unauthorized");

  const completion = await groq.chat.completions.create({
    messages: [
      { role: "system", content: "You are an elite, highly professional email copywriter for MailMind AI. Your ONLY job is to write the raw email body copy. DO NOT include any introductory sentences like 'Here is your email' or 'Subject:'. Output ONLY the pure, finalized email content that will be sent directly to the user. Maintain formatting using plain text paragraphs." },
      { role: "user", content: `Context: ${context}\n\nTask: ${prompt}` }
    ],
    model: "llama-3.3-70b-versatile",
  });

  return completion.choices[0].message.content;
}

export async function saveSmtpConfig(appId: string, data: { smtpHost: string, smtpPort: number, smtpUser: string, smtpPass: string }) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) throw new Error("Unauthorized");

  await db.update(apps)
    .set({
      smtpHost: data.smtpHost,
      smtpPort: data.smtpPort,
      smtpUser: data.smtpUser,
      smtpPass: data.smtpPass,
    })
    .where(and(eq(apps.id, appId), eq(apps.userId, session.user.id)));

  return { success: true };
}

export async function getSmtpConfig(appId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;

  const [app] = await db.select({
    smtpHost: apps.smtpHost,
    smtpPort: apps.smtpPort,
    smtpUser: apps.smtpUser,
    smtpPass: apps.smtpPass,
  }).from(apps).where(and(eq(apps.id, appId), eq(apps.userId, session.user.id)));

  return app || null;
}
