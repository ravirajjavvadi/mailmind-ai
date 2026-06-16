import { db } from "./index";
import { sql } from "drizzle-orm";

async function setup() {
  try {
    console.log("Synchronizing 'apps' table schema...");

    // Ensure apps table has the correct structure for multi-tenancy
    await db.execute(sql`
      DO $$
      BEGIN
        -- Add userId column if it doesn't exist
        IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='apps' AND column_name='userId') THEN
          ALTER TABLE "apps" ADD COLUMN "userId" text REFERENCES "user"("id");
        END IF;

        -- Ensure apiKey unique constraint exists
        IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'apps_api_key_unique') THEN
          -- Check if column exists with different case
          IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name='apps' AND column_name='api_key') THEN
             ALTER TABLE "apps" ADD CONSTRAINT "apps_api_key_unique" UNIQUE ("api_key");
          END IF;
        END IF;
      END $$;
    `);

    console.log("Apps table sync complete!");
  } catch (err: any) {
    console.error("SETUP FAILED:", err.message);
  } finally {
    process.exit();
  }
}

setup();
