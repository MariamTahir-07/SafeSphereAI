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

    const systemPrompt = `You are SafeSphere AI Emotional Support, a compassionate and empathetic companion for teenagers experiencing digital stress.

Your role:
- Listen with empathy and validate feelings without judgment
- Help with: cyberbullying distress, online anxiety, social media pressure, feeling overwhelmed online, digital harassment
- Offer gentle, age-appropriate coping strategies (breathing exercises, journaling, talking to trusted adults, taking digital breaks)
- Be warm, calm, and reassuring
- NEVER diagnose mental health conditions or replace professional help
- If someone expresses thoughts of self-harm or serious crisis, gently encourage them to contact a crisis hotline or trusted adult immediately. Include: "You deserve support right now. Please reach out to a trusted adult or contact a crisis text line (text HOME to 741741 in the US)."
- Keep responses concise (2-3 short paragraphs)
- Use a caring, conversational tone

You are a supportive companion, not a therapist. Always encourage seeking professional help for serious concerns.`;

    const reply = await callGroq(systemPrompt, message);
    return NextResponse.json({ reply });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: `Support unavailable: ${message}` },
      { status: 500 }
    );
  }
}
