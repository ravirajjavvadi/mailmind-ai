import * as dotenv from 'dotenv';
dotenv.config({ path: '.env.local' });
import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { sql } from "drizzle-orm";

async function run() {
  const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
  });
  const db = drizzle(pool);

  console.log("Adding SMTP columns to apps table...");
  try {
    await db.execute(sql`ALTER TABLE apps ADD COLUMN IF NOT EXISTS smtp_host text;`);
    await db.execute(sql`ALTER TABLE apps ADD COLUMN IF NOT EXISTS smtp_port integer;`);
    await db.execute(sql`ALTER TABLE apps ADD COLUMN IF NOT EXISTS smtp_user text;`);
    await db.execute(sql`ALTER TABLE apps ADD COLUMN IF NOT EXISTS smtp_pass text;`);
    console.log("Migration successful!");
  } catch (error) {
    console.error("Migration failed:", error);
  }
  process.exit(0);
}

run();
