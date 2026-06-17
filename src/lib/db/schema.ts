import { pgTable, text, timestamp, uuid, jsonb, boolean, integer, primaryKey } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import type { AdapterAccount } from "next-auth/adapters";

// --- NextAuth Tables ---
export const users = pgTable("user", {
  id: text("id").notNull().primaryKey(),
  name: text("name"),
  email: text("email").notNull(),
  emailVerified: timestamp("emailVerified", { mode: "date" }),
  image: text("image"),
  // Deprecated Global SMTP Configuration
  smtpHost: text("smtp_host"),
  smtpPort: integer("smtp_port"),
  smtpUser: text("smtp_user"),
  smtpPass: text("smtp_pass"),
});

export const accounts = pgTable(
  "account",
  {
    userId: text("userId")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    type: text("type").$type<AdapterAccount["type"]>().notNull(),
    provider: text("provider").notNull(),
    providerAccountId: text("providerAccountId").notNull(),
    refresh_token: text("refresh_token"),
    access_token: text("access_token"),
    expires_at: integer("expires_at"),
    token_type: text("token_type"),
    scope: text("scope"),
    id_token: text("id_token"),
    session_state: text("session_state"),
  },
  (account) => ({
    compoundKey: primaryKey({ columns: [account.provider, account.providerAccountId] }),
  })
);

export const sessions = pgTable("session", {
  sessionToken: text("sessionToken").notNull().primaryKey(),
  userId: text("userId")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
  "verificationToken",
  {
    identifier: text("identifier").notNull(),
    token: text("token").notNull(),
    expires: timestamp("expires", { mode: "date" }).notNull(),
  },
  (vt) => ({
    compoundKey: primaryKey({ columns: [vt.identifier, vt.token] }),
  })
);

// 2. Apps (Client websites)
export const apps = pgTable("apps", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("userId").references(() => users.id),
  name: text("name").notNull(),
  domain: text("domain").notNull(),
  apiKey: text("api_key").notNull().unique(), // Format: mm_live_xxxx
  createdAt: timestamp("created_at").defaultNow().notNull(),
  
  // Per-Project SMTP Configuration
  smtpHost: text("smtp_host"),
  smtpPort: integer("smtp_port"),
  smtpUser: text("smtp_user"),
  smtpPass: text("smtp_pass"),
});

export const appsRelations = relations(apps, ({ many }) => ({
  workflows: many(workflows),
  events: many(events),
}));

// 3. Events (Signals from external sites)
export const events = pgTable("events", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("userId").references(() => users.id),
  appId: uuid("app_id").references(() => apps.id).notNull(),
  name: text("name").notNull(), // e.g., "STUDENT_INACTIVE", "TEST_SCORED"
  data: jsonb("data").notNull(), // Stores metadata like { score: 85 }
  receivedAt: timestamp("received_at").defaultNow().notNull(),
});

// 4. Templates (Email Designs)
export const templates = pgTable("templates", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("userId").references(() => users.id).notNull(),
  name: text("name").notNull(),
  subject: text("subject").notNull(),
  htmlContent: text("html_content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const templatesRelations = relations(templates, ({ many }) => ({
  workflows: many(workflows),
}));

// 5. Workflows (The automation rules)
export const workflows = pgTable("workflows", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("userId").references(() => users.id),
  appId: uuid("app_id").references(() => apps.id).notNull(),
  name: text("name").notNull(),
  triggerEvent: text("trigger_event").notNull(), // Matches event name
  condition: text("condition"), // e.g., "data.marks > 70"
  templateId: uuid("template_id").references(() => templates.id), // AI template to use
  isActive: boolean("is_active").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const workflowsRelations = relations(workflows, ({ one, many }) => ({
  app: one(apps, { fields: [workflows.appId], references: [apps.id] }),
  template: one(templates, { fields: [workflows.templateId], references: [templates.id] }),
  emailLogs: many(emailLogs),
}));

// 6. Audience (CRM)
export const audience = pgTable("audience", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("userId").references(() => users.id).notNull(),
  email: text("email").notNull(),
  firstName: text("first_name"),
  lastName: text("last_name"),
  metadata: jsonb("metadata"), // Arbitrary data collected from events
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// 7. Email Logs (History)
export const emailLogs = pgTable("email_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: text("userId").references(() => users.id),
  workflowId: uuid("workflow_id").references(() => workflows.id),
  recipientEmail: text("recipient_email").notNull(),
  subject: text("subject").notNull(),
  content: text("content").notNull(),
  status: text("status").notNull(), // "sent", "failed"
  sentAt: timestamp("sent_at").defaultNow().notNull(),
});

export const emailLogsRelations = relations(emailLogs, ({ one }) => ({
  workflow: one(workflows, { fields: [emailLogs.workflowId], references: [workflows.id] }),
}));
