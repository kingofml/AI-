import { NextResponse } from 'next/server';
import { callClaude } from '@/lib/ai/client';
import { BULLETS_SYSTEM_PROMPT } from '@/lib/ai/prompts';

export async function POST(request: Request) {
  try {
    const { company, position, bullets } = await request.json();

    if (!bullets || bullets.length === 0) {
      return NextResponse.json(
        { error: '请先填写至少一个要点' },
        { status: 400 }
      );
    }

    const existingBullets = bullets.filter(Boolean);
    const context = [company, position].filter(Boolean).join(' · ');
    const contextLine = context ? `\n公司/职位：${context}` : '';

    const userMessage = `请优化以下工作要点，使其更有冲击力：${contextLine}\n\n${
      existingBullets.map((b: string, i: number) => `${i + 1}. ${b}`).join('\n')
    }`;

    const content = await callClaude(BULLETS_SYSTEM_PROMPT, userMessage);

    // Parse the response: extract bullet lines starting with "- "
    const improvedBullets = content
      .split('\n')
      .map((line) => line.replace(/^-\s*/, '').trim())
      .filter(Boolean);

    // Fallback: if parsing fails, return the raw content
    if (improvedBullets.length === 0) {
      return NextResponse.json({ bullets: [content.trim()] });
    }

    return NextResponse.json({ bullets: improvedBullets });
  } catch (error) {
    const message = error instanceof Error ? error.message : '优化要点时出错';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
