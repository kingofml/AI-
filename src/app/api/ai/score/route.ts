import { NextResponse } from 'next/server';
import { callClaude } from '@/lib/ai/client';
import { SCORE_SYSTEM_PROMPT } from '@/lib/ai/prompts';

export async function POST(request: Request) {
  try {
    const { resume } = await request.json();

    if (!resume) {
      return NextResponse.json(
        { error: '请提供简历数据' },
        { status: 400 }
      );
    }

    // 将简历数据序列化为可读文本
    const parts: string[] = [];

    const { personalInfo, summary, experiences, education, skills, projects, certifications, selfAssessment, hobbies } = resume;

    // 个人信息
    const infoFields: string[] = [];
    if (personalInfo?.fullName) infoFields.push(`姓名：${personalInfo.fullName}`);
    if (personalInfo?.title) infoFields.push(`职位：${personalInfo.title}`);
    if (personalInfo?.email) infoFields.push(`邮箱：${personalInfo.email}`);
    if (personalInfo?.phone) infoFields.push(`电话：${personalInfo.phone}`);
    if (personalInfo?.location) infoFields.push(`所在地：${personalInfo.location}`);
    if (personalInfo?.website) infoFields.push(`网站：${personalInfo.website}`);
    if (personalInfo?.linkedin) infoFields.push(`LinkedIn：${personalInfo.linkedin}`);
    if (personalInfo?.github) infoFields.push(`GitHub：${personalInfo.github}`);
    parts.push(`【个人信息】\n${infoFields.join('\n') || '（未填写）'}`);

    // 职业摘要
    parts.push(`【职业摘要】\n${summary?.content || '（未填写）'}`);

    // 工作经历
    if (experiences && experiences.length > 0) {
      const expLines = experiences.map((e: { company: string; position: string; location: string; startDate: string; endDate: string; current: boolean; description: string; bullets: string[] }, i: number) => {
        const lines: string[] = [];
        lines.push(`\n--- 工作 ${i + 1} ---`);
        if (e.company) lines.push(`公司：${e.company}`);
        if (e.position) lines.push(`职位：${e.position}`);
        if (e.location) lines.push(`地点：${e.location}`);
        const date = e.startDate || e.endDate ? `${e.startDate || '?'} — ${e.current ? '至今' : e.endDate || '?'}` : '';
        if (date) lines.push(`时间：${date}`);
        if (e.description) lines.push(`描述：${e.description}`);
        if (e.bullets?.filter(Boolean).length) lines.push(`要点：\n${e.bullets.filter(Boolean).map((b: string) => `  • ${b}`).join('\n')}`);
        return lines.join('\n');
      });
      parts.push(`【工作经历】\n${expLines.join('\n')}`);
    } else {
      parts.push('【工作经历】\n（未填写）');
    }

    // 教育背景
    if (education && education.length > 0) {
      const eduLines = education.map((e: { school: string; degree: string; field: string; startDate: string; endDate: string; gpa: string; courses: string[]; bullets: string[] }, i: number) => {
        const lines: string[] = [];
        lines.push(`\n--- 教育 ${i + 1} ---`);
        if (e.school) lines.push(`学校：${e.school}`);
        if (e.degree) lines.push(`学位：${e.degree}`);
        if (e.field) lines.push(`专业：${e.field}`);
        const date = [e.startDate, e.endDate].filter(Boolean).join(' — ');
        if (date) lines.push(`时间：${date}`);
        if (e.gpa) lines.push(`GPA：${e.gpa}`);
        if (e.courses?.length) lines.push(`课程：${e.courses.join('、')}`);
        if (e.bullets?.filter(Boolean).length) lines.push(`荣誉：${e.bullets.filter(Boolean).join('、')}`);
        return lines.join('\n');
      });
      parts.push(`【教育背景】\n${eduLines.join('\n')}`);
    } else {
      parts.push('【教育背景】\n（未填写）');
    }

    // 技能
    if (skills && skills.length > 0) {
      const skillLines = skills.filter((s: { name: string; category: string; level: string }) => s.name?.trim())
        .map((s: { name: string; category: string; level: string }) => `${s.name}${s.category ? ` (${s.category})` : ''}${s.level ? ` - ${s.level}` : ''}`);
      parts.push(`【技能】\n${skillLines.join('、') || '（未填写）'}`);
    } else {
      parts.push('【技能】\n（未填写）');
    }

    // 项目经历
    if (projects && projects.length > 0) {
      const projLines = projects.filter((p: { name: string; description: string; bullets: string[]; technologies: string[] }) => p.name || p.description || p.bullets?.some(Boolean))
        .map((p: { name: string; url: string; description: string; technologies: string[]; bullets: string[] }, i: number) => {
          const lines: string[] = [];
          lines.push(`\n--- 项目 ${i + 1} ---`);
          if (p.name) lines.push(`名称：${p.name}`);
          if (p.url) lines.push(`链接：${p.url}`);
          if (p.technologies?.length) lines.push(`技术栈：${p.technologies.join('、')}`);
          if (p.description) lines.push(`描述：${p.description}`);
          if (p.bullets?.filter(Boolean).length) lines.push(`要点：\n${p.bullets.filter(Boolean).map((b: string) => `  • ${b}`).join('\n')}`);
          return lines.join('\n');
        });
      parts.push(`【项目经历】\n${projLines.join('\n')}`);
    } else {
      parts.push('【项目经历】\n（未填写）');
    }

    // 证书与荣誉
    if (certifications && certifications.length > 0) {
      const certLines = certifications.filter((c: { name: string; issuer: string; date: string; category: string }) => c.name)
        .map((c: { name: string; issuer: string; date: string; category: string }) => {
          const type = c.category === 'award' ? '荣誉' : '证书';
          return `• [${type}] ${c.name}${c.issuer ? ` — ${c.issuer}` : ''}${c.date ? ` (${c.date})` : ''}`;
        });
      parts.push(`【证书与荣誉】\n${certLines.join('\n') || '（未填写）'}`);
    } else {
      parts.push('【证书与荣誉】\n（未填写）');
    }

    // 自我评价
    parts.push(`【自我评价】\n${selfAssessment || '（未填写）'}`);

    // 兴趣爱好
    parts.push(`【兴趣爱好】\n${hobbies || '（未填写）'}`);

    const userMessage = `请以资深大厂 HR 的身份，严格地对以下简历进行评分。\n\n${parts.join('\n\n')}`;

    const content = await callClaude(SCORE_SYSTEM_PROMPT, userMessage);

    // 解析 JSON
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      throw new Error('AI 返回的评分结果无法解析');
    }

    const result = JSON.parse(jsonMatch[0]);

    return NextResponse.json(result);
  } catch (error) {
    const message = error instanceof Error ? error.message : '评分失败';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
