import { db } from "./index";
import { users, apps } from "./schema";
import { v4 as uuidv4 } from "uuid";

async function seed() {
  console.log("Seeding database...");

  // 1. Create a Test User
  const [user] = await db.insert(users).values({
    id: uuidv4(),
    email: "test@mailmind.ai",
    name: "Test User",
  }).returning();

  console.log(`Created user: ${user.email}`);

  // 2. Create a Test App with an API Key
  const apiKey = `mm_live_${Math.random().toString(36).substring(2, 15)}`;
  const [app] = await db.insert(apps).values({
    userId: user.id,
    name: "My Student IDE",
    domain: "ide.student.edu",
    apiKey: apiKey,
  }).returning();

  console.log("-----------------------------------------");
  console.log("SEED COMPLETED SUCCESSFULLY!");
  console.log(`App Name: ${app.name}`);
  console.log(`API KEY:  ${app.apiKey}`);
  console.log("-----------------------------------------");
  console.log("Use this API Key in your x-api-key header to test the API.");
}

seed().catch((e) => {
  console.error("Seed failed:", e);
  process.exit(1);
});
