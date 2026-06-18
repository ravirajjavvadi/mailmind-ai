import { db } from "../db";
import { workflows, emailLogs, events, users, apps, audience } from "../db/schema";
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

    if (!app.smtpHost || !app.smtpUser || !app.smtpPass) {
      console.log(`[MailMind] Project ${app.name} has not configured SMTP credentials. Skipping email delivery.`);
      return;
    }

    // Initialize custom Nodemailer transport for this specific project
    const transporter = nodemailer.createTransport({
      host: app.smtpHost,
      port: app.smtpPort || 587,
      auth: {
        user: app.smtpUser,
        pass: app.smtpPass,
      },
    });

    // 1. Find active workflows for this event and app
    const activeWorkflows = await db.query.workflows.findMany({
      where: and(
        eq(workflows.appId, event.appId),
        eq(workflows.triggerEvent, event.name),
        eq(workflows.isActive, true)
      ),
      with: {
        template: true
      }
    });

    const recipient = (event.data as any).email || (event.data as any).userEmail;

    if (recipient) {
      // 2. Add to Audience CRM automatically
      try {
        await db.insert(audience).values({
          userId: client.id,
          email: recipient,
          firstName: (event.data as any).firstName || (event.data as any).name || null,
          lastName: (event.data as any).lastName || null,
          metadata: event.data,
        });
        console.log(`[MailMind] Added ${recipient} to Audience CRM.`);
      } catch (err) {
        console.log(`[MailMind] Audience CRM insert warning (might already exist):`, err);
      }
    }

    if (!recipient) {
        console.log(`[MailMind] No recipient email found in event data for ${event.name}.`);
        return;
    }

    for (const workflow of activeWorkflows) {
      console.log(`[MailMind] Triggering workflow: ${workflow.name}`);

      let finalSubject = "";
      let finalHtml = "";

      if (workflow.template) {
        // Use Template and replace variables like {{score}} or {{name}}
        finalSubject = workflow.template.subject;
        finalHtml = workflow.template.htmlContent;
        
        for (const [key, value] of Object.entries(event.data as any || {})) {
          const regex = new RegExp(`{{\\s*${key}\\s*}}`, 'gi');
          finalSubject = finalSubject.replace(regex, String(value));
          finalHtml = finalHtml.replace(regex, String(value));
        }
      } else {
        // Fallback: Generate Email with AI dynamically if no template is attached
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
        finalSubject = response.subject;
        finalHtml = response.body;
      }

      // 4. Send Email using Project's SMTP
      try {
        await transporter.sendMail({
          from: `"${app.name}" <${app.smtpUser}>`,
          to: recipient,
          subject: finalSubject,
          html: finalHtml, // Send as HTML!
        });

        // 5. Log the action as successful
        await db.insert(emailLogs).values({
          userId: client.id,
          workflowId: workflow.id,
          recipientEmail: recipient,
          subject: finalSubject,
          content: finalHtml,
          status: "sent",
        });

        console.log(`[MailMind] Invisible Automation Success: Email sent to ${recipient} via ${app.smtpUser}`);
      } catch (sendError) {
        console.error(`[MailMind] SMTP Delivery Failed for ${recipient}:`, sendError);
        
        // Log the failure so it appears on the dashboard
        await db.insert(emailLogs).values({
          userId: client.id,
          workflowId: workflow.id,
          recipientEmail: recipient,
          subject: finalSubject,
          content: finalHtml,
          status: "failed",
        });
      }
    }
  } catch (error) {
    console.error("[MailMind] Workflow Error:", error);
  }
}
