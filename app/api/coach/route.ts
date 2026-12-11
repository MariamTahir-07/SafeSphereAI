import { NextRequest, NextResponse } from 'next/server';
import { callGroq } from '@/lib/groq';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    if (!message || typeof message !== 'string') {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      );
    }

    const systemPrompt = `You are SafeSphere AI Media Coach, a friendly and knowledgeable digital safety advisor for teenagers and families.

Your role:
- Provide practical, actionable advice on online safety topics: passwords, privacy, phishing, social media safety, cyberbullying prevention, safe browsing
- Use clear, simple language suitable for ages 10+
- Give step-by-step guidance when relevant
- Be encouraging and non-judgmental
- If someone asks about something dangerous or illegal, gently redirect to safe practices and suggest talking to a trusted adult
- Keep responses concise (2-4 short paragraphs max)
- Use bullet points for steps when appropriate

Respond with a natural, conversational tone.`;

    const reply = await callGroq(systemPrompt, message);
    return NextResponse.json({ reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: `Coach unavailable: ${message}` },
      { status: 500 }
    );
  }
}
