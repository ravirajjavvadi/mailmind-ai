import { NextResponse } from 'next/server';
import Groq from 'groq-sdk';

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: Request) {
  try {
    const { prompt, type } = await req.json();

    if (!prompt) {
      return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
    }

    let systemPrompt = 'You are an expert AI email marketer.';
    
    if (type === 'writer') {
      systemPrompt = 'You are a professional conversion-focused email writer. Write a concise, engaging, and personalized email based on the context provided. Use a modern and professional tone.';
    } else if (type === 'subject') {
      systemPrompt = 'Generate 3 high-converting, catchy email subject lines for the following context. Return them as a comma-separated list.';
    } else if (type === 'personalize') {
      systemPrompt = 'Analyze the user data and generate a personalized sentence to include in an email. Make it feel human and genuine.';
    }

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: prompt },
      ],
      model: 'llama-3.3-70b-versatile',
      temperature: 0.7,
      max_tokens: 1024,
    });

    const content = chatCompletion.choices[0]?.message?.content || '';

    return NextResponse.json({ result: content });
  } catch (error: any) {
    console.error('Groq API Error:', error);
    return NextResponse.json({ error: 'Failed to generate content' }, { status: 500 });
  }
}
