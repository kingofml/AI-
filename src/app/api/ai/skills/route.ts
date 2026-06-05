import { NextResponse } from 'next/server';
import { callClaude } from '@/lib/ai/client';
import { SKILLS_SYSTEM_PROMPT } from '@/lib/ai/prompts';

export async function POST(request: Request) {
  try {
    const { title, experiences, existingSkills } = await request.json();

    const parts: string[] = [];
    if (title) parts.push(`职位：${title}`);

    if (experiences && experiences.length > 0) {
      const expLines = experiences
        .filter((e: { company: string; position: string; description: string; bullets: string[] }) =>
          e.company || e.position
        )
        .map((e: { company: string; position: string; description: string; bullets: string[] }) =>
          `- ${e.company} · ${e.position}` +
          (e.description ? ` (${e.description})` : '')
        );
      if (expLines.length) parts.push(`经历：\n${expLines.join('\n')}`);
    }

    if (existingSkills && existingSkills.length > 0) {
      const skillNames = existingSkills
        .filter((s: { name: string }) => s.name?.trim())
        .map((s: { name: string }) => s.name)
        .join('、');
      if (skillNames) parts.push(`已有技能：${skillNames}`);
    }

    const userMessage = parts.length > 0
      ? `请根据以下信息推荐技能：\n\n${parts.join('\n\n')}`
      : '请推荐一份通用的前端开发技能列表。';

    const content = await callClaude(SKILLS_SYSTEM_PROMPT, userMessage);

    // Parse JSON array from response
    const jsonMatch = content.match(/\[\s*\{.*\}\s*\]/s);
    if (!jsonMatch) {
      throw new Error('AI 返回的技能格式无法解析');
    }

    const skills: { name: string; category: string }[] = JSON.parse(jsonMatch[0]);

    if (!Array.isArray(skills) || skills.length === 0) {
      throw new Error('AI 没有返回有效的技能列表');
    }

    return NextResponse.json({ skills });
  } catch (error) {
    const message = error instanceof Error ? error.message : '推荐技能时出错';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
