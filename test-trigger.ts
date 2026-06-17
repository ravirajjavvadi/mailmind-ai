// test-trigger.ts
// Run this with: npx tsx test-trigger.ts

async function testMailMind() {
  // Replace this with the actual API key you copied from your Dashboard for 'aiapp'
  const API_KEY = "mm_live_YOUR_API_KEY_HERE"; 

  // Replace this with the email you want to send the test to
  const TARGET_EMAIL = "your.email@gmail.com"; 

  console.log(`🚀 Firing 'user_authenticated' event to MailMind...`);

  try {
    const response = await fetch("http://localhost:3000/api/v1/event", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
      },
      body: JSON.stringify({
        name: "user_authenticated", 
        data: {
          email: TARGET_EMAIL,
          firstName: "Raviraj",
          score: 99
        }
      })
    });

    const result = await response.json();
    
    if (response.ok) {
      console.log("✅ Success! Event processed by MailMind.");
      console.log("Response:", result);
      console.log("\n👉 Now check your email inbox and your MailMind CRM (Audience Tab)!");
    } else {
      console.error("❌ Failed!");
      console.error("Error:", result);
    }
  } catch (err) {
    console.error("❌ Connection failed. Make sure your MailMind server is running (npm run dev).", err);
  }
}

testMailMind();
