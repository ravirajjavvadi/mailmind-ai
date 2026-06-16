import { db } from "../db";
import { workflows, emailLogs, events, users, apps } from "../db/schema";
import { eq, and } from "drizzle-orm";
import Groq from "groq-sdk";
import nodemailer from "nodemailer";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export async function processWorkflow(event: typeof events.$inferSelect) {
  try {
    console.log(`[MailMind] Processing workflows for event: ${event.name}`);

    // Fetch the client user's SMTP configuration and App Details
    if (!event.userId) {
      console.log(`[MailMind] Event ${event.id} has no userId. Cannot proceed.`);
      return;
    }

    const [client] = await db.select().from(users).where(eq(users.id, event.userId));
    const [app] = await db.select().from(apps).where(eq(apps.id, event.appId));

    if (!client.smtpHost || !client.smtpUser || !client.smtpPass) {
      console.log(`[MailMind] Client ${client.name} has not configured SMTP credentials. Skipping email delivery.`);
      return;
    }

    // Initialize custom Nodemailer transport for this specific client
    const transporter = nodemailer.createTransport({
      host: client.smtpHost,
      port: client.smtpPort || 587,
      auth: {
        user: client.smtpUser,
        pass: client.smtpPass,
      },
    });

    // 1. Find active workflows for this event and app
    const activeWorkflows = await db.query.workflows.findMany({
      where: and(
        eq(workflows.appId, event.appId),
        eq(workflows.triggerEvent, event.name),
        eq(workflows.isActive, true)
      ),
    });

    for (const workflow of activeWorkflows) {
      // 2. Evaluate Condition (Simplified for now)
      console.log(`[MailMind] Triggering workflow: ${workflow.name}`);

      // 3. Generate Email with AI
      const prompt = `
        You are an AI Email Assistant for a brand called "${app.name}".
        A user/customer event just occurred on their platform: ${event.name}.
        Event Data Payload: ${JSON.stringify(event.data)}
        
        Task: Write a professional, on-brand, and highly personalized email to the user 
        addressing this event. Make it sound like it comes from the ${app.name} team.
        
        Return ONLY the email Subject and Body in strict JSON format:
        { "subject": "...", "body": "..." }
      `;

      const chatCompletion = await groq.chat.completions.create({
        messages: [{ role: "user", content: prompt }],
        model: "llama-3.3-70b-versatile",
        response_format: { type: "json_object" },
      });

      const response = JSON.parse(chatCompletion.choices[0]?.message?.content || "{}");

      // 4. Send Email using Client's SMTP
      const recipient = (event.data as any).email || (event.data as any).userEmail;
      
      if (!recipient) {
         console.log(`[MailMind] No recipient email found in event data for ${event.name}.`);
         continue;
      }

      await transporter.sendMail({
        from: `"${app.name}" <${client.smtpUser}>`,
        to: recipient,
        subject: response.subject,
        text: response.body,
      });

      // 5. Log the action
      await db.insert(emailLogs).values({
        userId: client.id,
        workflowId: workflow.id,
        recipientEmail: recipient,
        subject: response.subject,
        content: response.body,
        status: "sent",
      });

      console.log(`[MailMind] Invisible Automation Success: Email sent to ${recipient} via ${client.smtpUser}`);
    }
  } catch (error) {
    console.error("[MailMind] Workflow Error:", error);
  }
}
