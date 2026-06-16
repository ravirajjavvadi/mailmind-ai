import { db } from "./index";
import { sql } from "drizzle-orm";

async function setup() {
  try {
    console.log("Synchronizing 'user' table schema with SMTP fields...");

    await db.execute(sql`
      DO $$
      BEGIN
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='user' AND column_name='smtp_host') THEN
          ALTER TABLE "user" ADD COLUMN "smtp_host" text;
        END IF;

        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='user' AND column_name='smtp_port') THEN
          ALTER TABLE "user" ADD COLUMN "smtp_port" integer;
        END IF;

        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='user' AND column_name='smtp_user') THEN
          ALTER TABLE "user" ADD COLUMN "smtp_user" text;
        END IF;

        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='user' AND column_name='smtp_pass') THEN
          ALTER TABLE "user" ADD COLUMN "smtp_pass" text;
        END IF;
      END $$;
    `);

    console.log("User table SMTP fields sync complete!");
  } catch (err: any) {
    console.error("SETUP FAILED:", err.message);
  } finally {
    process.exit();
  }
}

setup();
