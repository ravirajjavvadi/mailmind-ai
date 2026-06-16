import Groq from "groq-sdk";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

/**
 * AI Scraper Service
 * This service "visits" a URL, extracts key information, and uses AI to build a Brand Profile.
 */
export async function analyzeWebsite(url: string) {
  try {
    console.log(`[MailMind] Analyzing website: ${url}`);

    // 1. Fetch the HTML (Simplified for now - in production use a library like Playwright/Puppeteer)
    const response = await fetch(url);
    const html = await response.text();

    // 2. Extract visible text (basic regex for meta tags and body)
    const title = html.match(/<title>(.*?)<\/title>/)?.[1] || "";
    const description = html.match(/<meta name="description" content="(.*?)"/)?.[1] || "";
    
    // 3. Ask AI to synthesize the brand identity
    const prompt = `
      Analyze this website metadata and describe the brand's Tone of Voice, 
      Target Audience, and Core Mission in 3 short bullet points.
      
      URL: ${url}
      Title: ${title}
      Description: ${description}
      
      Return ONLY the 3 bullet points.
    `;

    const chatCompletion = await groq.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "llama-3.3-70b-versatile",
    });

    const analysis = chatCompletion.choices[0]?.message?.content || "Could not analyze brand.";
    
    return {
      title,
      description,
      analysis,
    };
  } catch (error) {
    console.error("[MailMind] Scraper Error:", error);
    throw error;
  }
}
