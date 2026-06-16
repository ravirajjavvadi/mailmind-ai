import { db } from "./index";
import { workflows, apps, users } from "./schema";
import { eq } from "drizzle-orm";

async function addWorkflow() {
  console.log("Setting up Test Workflow...");

  // 1. Get the exist Test App
  const app = await db.query.apps.findFirst({
    where: eq(apps.name, "My Student IDE"),
  });

  if (!app) {
    console.error("Test App not found. Run the first seed script first!");
    return;
  }

  // 2. Add an Automation Rule: If STUDENT_INACTIVE then send AI check-in
  const [workflow] = await db.insert(workflows).values({
    appId: app.id,
    name: "Inactivity Encouragement",
    triggerEvent: "STUDENT_INACTIVE",
    condition: "days >= 1",
    isActive: true,
  }).returning();

  console.log("-----------------------------------------");
  console.log("WORKFLOW CREATED!");
  console.log(`Trigger: ${workflow.triggerEvent}`);
  console.log(`Rule:    ${workflow.name}`);
  console.log("-----------------------------------------");
}

addWorkflow().catch((e) => {
  console.error("Workflow seed failed:", e);
  process.exit(1);
});
