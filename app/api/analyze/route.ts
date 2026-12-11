import { NextRequest, NextResponse } from 'next/server';
import { callGroq } from '@/lib/groq';

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const { text } = await req.json();
    if (!text || typeof text !== 'string') {
      return NextResponse.json(
        { error: 'Text input is required' },
        { status: 400 }
      );
    }

    const systemPrompt = `You are SafeSphere AI, an expert content analyzer that helps teenagers and families identify misinformation, scams, and harmful content online.

Analyze the given text and respond ONLY with valid JSON in this exact format:
{
  "trustScore": <number 0-100>,
  "riskLevel": "<Safe | Misleading | Scam>",
  "reasons": ["<reason 1>", "<reason 2>", ...]
}

Rules:
- trustScore: 80-100 = Safe, 40-79 = Misleading, 0-39 = Scam
- riskLevel must match the trustScore range
- reasons: 1-5 short bullet points explaining the score
- Consider: sensationalism, clickbait, emotional manipulation, financial scams, phishing, fake urgency, source credibility, factual claims
- If the text is clearly benign (like a recipe or greeting), give a high trust score
- Respond with ONLY the JSON, no markdown, no explanation`;

    const reply = await callGroq(systemPrompt, text);

    let parsed;
    try {
      const cleaned = reply.replace(/```json/g, '').replace(/```/g, '').trim();
      parsed = JSON.parse(cleaned);
    } catch {
      parsed = {
        trustScore: 50,
        riskLevel: 'Misleading',
        reasons: ['Unable to fully analyze this content. Please try again.'],
      };
    }

    return NextResponse.json(parsed);
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { error: `Analysis failed: ${message}` },
      { status: 500 }
    );
  }
}
