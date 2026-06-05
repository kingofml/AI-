import { NextResponse } from 'next/server';
import { callClaude } from '@/lib/ai/client';
import { SUMMARY_SYSTEM_PROMPT } from '@/lib/ai/prompts';

export async function POST(request: Request) {
  try {
    const { title, experiences, skills, selfAssessment } = await request.json();

    // Build context for the AI
    const parts: string[] = [];

    if (title) parts.push(`职位：${title}`);
    if (selfAssessment) parts.push(`自我评价：${selfAssessment}`);

    if (experiences && experiences.length > 0) {
      const expLines = experiences
        .filter((e: { company: string; position: string; bullets: string[] }) =>
          e.company || e.position || e.bullets?.some(Boolean)
        )
        .map((e: { company: string; position: string; bullets: string[] }) =>
          `- ${e.company} · ${e.position}` +
          (e.bullets?.length ? `：${e.bullets.filter(Boolean).join('；')}` : '')
        );
      if (expLines.length) parts.push(`工作经历：\n${expLines.join('\n')}`);
    }

    if (skills && skills.length > 0) {
      const skillNames = skills
        .filter((s: { name: string }) => s.name?.trim())
        .map((s: { name: string }) => s.name)
        .join('、');
      if (skillNames) parts.push(`技能：${skillNames}`);
    }

    const userMessage = parts.length > 0
      ? `请根据以下信息生成职业摘要：\n\n${parts.join('\n\n')}`
      : '请根据常见情况生成一份通用的职业摘要模板。';

    const content = await callClaude(SUMMARY_SYSTEM_PROMPT, userMessage);

    return NextResponse.json({ content: content.trim() });
  } catch (error) {
    const message = error instanceof Error ? error.message : '生成摘要时出错';
    const status = message.includes('ANTHROPIC_API_KEY') ? 500 : 500;
    return NextResponse.json({ error: message }, { status });
  }
}
