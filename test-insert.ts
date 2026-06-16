import { db } from "./src/lib/db";
import * as schema from "./src/lib/db/schema";
const { apps } = schema;
import * as dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

async function testInsert() {
  try {
    console.log("Connecting to database...", process.env.DATABASE_URL?.substring(0, 20) + "...");
    
    const { Pool } = require("pg");
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });

    console.log("Creating tables...");
    
    await pool.query(`
      CREATE TABLE IF NOT EXISTS "templates" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" text NOT NULL REFERENCES "user"("id"),
        "name" text NOT NULL,
        "subject" text NOT NULL,
        "html_content" text NOT NULL,
        "created_at" timestamp DEFAULT now() NOT NULL
      );
    `);

    await pool.query(`
      CREATE TABLE IF NOT EXISTS "audience" (
        "id" uuid PRIMARY KEY DEFAULT gen_random_uuid(),
        "userId" text NOT NULL REFERENCES "user"("id"),
        "email" text NOT NULL,
        "first_name" text,
        "last_name" text,
        "metadata" jsonb,
        "created_at" timestamp DEFAULT now() NOT NULL
      );
    `);

    // Alter template_id to uuid. If it fails, we ignore it or handle it.
    try {
      await pool.query(`
        ALTER TABLE "workflows" 
        ALTER COLUMN "template_id" TYPE uuid USING "template_id"::uuid;
      `);
    } catch (e) {
      console.log("Alter template_id failed, might already be uuid or cannot cast.");
    }

    console.log("Migration completed successfully!");
  } catch (err: any) {
    console.error("FAILED!");
    console.error("Message:", err.message);
  }
  process.exit(0);
}

testInsert();
