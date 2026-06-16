import { db } from "./index";
import { sql } from "drizzle-orm";

async function setup() {
  try {
    console.log("Initializing Beast Mode Database Schema...");

    // Create User Table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS "user" (
        "id" text PRIMARY KEY NOT NULL,
        "name" text,
        "email" text NOT NULL,
        "emailVerified" timestamp with time zone,
        "image" text
      );
    `);

    // Create Account Table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS "account" (
        "userId" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
        "type" text NOT NULL,
        "provider" text NOT NULL,
        "providerAccountId" text NOT NULL,
        "refresh_token" text,
        "access_token" text,
        "expires_at" integer,
        "token_type" text,
        "scope" text,
        "id_token" text,
        "session_state" text,
        PRIMARY KEY ("provider", "providerAccountId")
      );
    `);

    // Create Session Table
    await db.execute(sql`
      CREATE TABLE IF NOT EXISTS "session" (
        "sessionToken" text PRIMARY KEY NOT NULL,
        "userId" text NOT NULL REFERENCES "user"("id") ON DELETE CASCADE,
        "expires" timestamp with time zone NOT NULL
      );
    `);

    // Add userId to apps, events, workflows if missing
    // (Ignoring errors if columns already exist)
    try { await db.execute(sql`ALTER TABLE "apps" ADD COLUMN "userId" text REFERENCES "user"("id")`); } catch(e) {}
    try { await db.execute(sql`ALTER TABLE "events" ADD COLUMN "userId" text REFERENCES "user"("id")`); } catch(e) {}
    try { await db.execute(sql`ALTER TABLE "workflows" ADD COLUMN "userId" text REFERENCES "user"("id")`); } catch(e) {}
    try { await db.execute(sql`ALTER TABLE "email_logs" ADD COLUMN "userId" text REFERENCES "user"("id")`); } catch(e) {}

    console.log("Schema sync complete!");
  } catch (err: any) {
    console.error("SETUP FAILED:", err.message);
  } finally {
    process.exit();
  }
}

setup();
