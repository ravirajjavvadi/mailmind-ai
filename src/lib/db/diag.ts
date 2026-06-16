import { db } from "./index";
import { users, accounts, sessions } from "./schema";
import { sql } from "drizzle-orm";

async function diagnose() {
  try {
    console.log("Checking database connection...");
    const result = await db.execute(sql`SELECT 1`);
    console.log("Connection successful!", result);

    console.log("Checking 'user' table...");
    const userCount = await db.select().from(users).limit(1);
    console.log("'user' table exists, current rows:", userCount.length);

    console.log("Checking 'account' table...");
    const accountCount = await db.select().from(accounts).limit(1);
    console.log("'account' table exists, current rows:", accountCount.length);

    console.log("Checking 'session' table...");
    const sessionCount = await db.select().from(sessions).limit(1);
    console.log("'session' table exists, current rows:", sessionCount.length);

  } catch (err: any) {
    console.error("DIAGNOSTIC FAILED:", err.message);
    if (err.detail) console.error("Detail:", err.detail);
    if (err.hint) console.error("Hint:", err.hint);
  } finally {
    process.exit();
  }
}

diagnose();
