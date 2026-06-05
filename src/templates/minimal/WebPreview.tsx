import type { ResumeData, TemplateCustomization } from '@/types/resume';

interface MinimalPreviewProps {
  data: ResumeData;
  customization: TemplateCustomization;
}

function Divider() {
  return <hr className="border-gray-300 my-2" />;
}

function BulletList({ items }: { items: string[] }) {
  const filtered = items.filter(Boolean);
  if (filtered.length === 0) return null;
  return (
    <ul className="space-y-0.5 mt-0.5 ml-2">
      {filtered.map((b, i) => (
        <li key={i} className="text-[11px] text-gray-800 leading-relaxed flex gap-1.5">
          <span>•</span><span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

// ─── Main Component ───

export function MinimalPreview({ data }: MinimalPreviewProps) {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, selfAssessment, hobbies } = data;

  const contactItems = [
    personalInfo.email, personalInfo.phone, personalInfo.location,
    personalInfo.website, personalInfo.linkedin, personalInfo.github,
  ].filter(Boolean);

  const FONT_MAP: Record<string, string> = {
    inter: "'Inter', 'Noto Sans SC', sans-serif",
    lora: "'Lora', 'Noto Serif SC', serif",
    merriweather: "'Merriweather', 'Noto Serif SC', serif",
    roboto: "'Roboto', 'Noto Sans SC', sans-serif",
  };

  return (
    <div
      className="bg-white shadow-2xl mx-auto overflow-hidden print:shadow-none print:w-full print:h-auto"
      style={{ width: '210mm', minHeight: '297mm', fontFamily: FONT_MAP.inter }}
    >
      <div className="px-8 py-7 text-[11px] text-gray-900 leading-relaxed">

        {/* ─── HEADER ─── */}
        <div className="text-center mb-4">
          <h1 className="text-xl font-bold tracking-wide mb-1">{personalInfo.fullName || '姓名'}</h1>
          {personalInfo.title && <p className="text-sm text-gray-600 mb-1.5">{personalInfo.title}</p>}
          {contactItems.length > 0 && (
            <p className="text-[10px] text-gray-600">{contactItems.join('  |  ')}</p>
          )}
        </div>

        <Divider />

        {/* ─── SUMMARY ─── */}
        {summary.content && (
          <>
            <p className="text-gray-800 leading-relaxed">{summary.content}</p>
            <Divider />
          </>
        )}

        {/* ─── EXPERIENCE ─── */}
        {experiences.length > 0 && experiences.some(e => e.company || e.position) && (
          <>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-2">工作经历</h3>
            {experiences.filter(e => e.company || e.position).map((exp) => {
              const dateStr = [exp.startDate, exp.current ? '至今' : exp.endDate].filter(Boolean).join(' — ');
              const subtitle = [exp.position, exp.location, dateStr].filter(Boolean).join('  |  ');
              return (
                <div key={exp.id} className="mb-3">
                  <p className="font-bold">{exp.company}</p>
                  {subtitle && <p className="text-[10px] text-gray-600">{subtitle}</p>}
                  {exp.description && <p className="text-gray-700 mt-0.5">{exp.description}</p>}
                  <BulletList items={exp.bullets} />
                </div>
              );
            })}
            <Divider />
          </>
        )}

        {/* ─── EDUCATION ─── */}
        {education.length > 0 && education.some(e => e.school || e.degree) && (
          <>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-2">教育背景</h3>
            {education.filter(e => e.school).map((edu) => {
              const dateStr = [edu.startDate, edu.endDate].filter(Boolean).join(' — ');
              return (
                <div key={edu.id} className="mb-2">
                  <p><span className="font-bold">{edu.school}</span>{dateStr ? `  |  ${dateStr}` : ''}</p>
                  {(edu.degree || edu.field) && <p className="text-[10px] text-gray-700">{[edu.degree, edu.field].filter(Boolean).join(' · ')}</p>}
                  {edu.gpa && <p className="text-[10px] text-gray-600">GPA: {edu.gpa}</p>}
                  {edu.courses?.length > 0 && <p className="text-[10px] text-gray-600 mt-0.5">课程：{edu.courses.join('、')}</p>}
                  <BulletList items={edu.bullets} />
                </div>
              );
            })}
            <Divider />
          </>
        )}

        {/* ─── CERTIFICATIONS ─── */}
        {certifications.length > 0 && certifications.some(c => c.name) && (
          <>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-2">证书与荣誉</h3>
            {certifications.filter(c => c.name).map((cert) => (
              <p key={cert.id} className="mb-1">
                <span className="font-bold">{cert.name}</span>
                {cert.issuer && <span className="text-gray-600"> — {cert.issuer}</span>}
                {cert.date && <span className="text-gray-500"> ({cert.date})</span>}
                <span className="text-[10px] text-gray-400 ml-1">[{cert.category === 'certificate' ? '证书' : '荣誉'}]</span>
              </p>
            ))}
            <Divider />
          </>
        )}

        {/* ─── SKILLS ─── */}
        {skills.filter(s => s.name.trim()).length > 0 && (
          <>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-2">技能</h3>
            <p className="text-[10px] text-gray-700 leading-relaxed">
              {(() => {
                const grouped = skills.filter(s => s.name.trim()).reduce((acc, s) => {
                  const cat = s.category || '其他';
                  if (!acc[cat]) acc[cat] = [];
                  acc[cat].push(s.name);
                  return acc;
                }, {} as Record<string, string[]>);
                const cats = Object.keys(grouped);
                if (cats.length <= 1) return Object.values(grouped)[0]?.join('、');
                return cats.map(cat => `${cat}：${grouped[cat].join('、')}`).join('  |  ');
              })()}
            </p>
            <Divider />
          </>
        )}

        {/* ─── PROJECTS ─── */}
        {projects.length > 0 && projects.some(p => p.name) && (
          <>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-2">项目经历</h3>
            {projects.filter(p => p.name).map((proj) => (
              <div key={proj.id} className="mb-2">
                <p>
                  <span className="font-bold">{proj.name}</span>
                  {proj.technologies.length > 0 && <span className="text-gray-500"> — {proj.technologies.join('、')}</span>}
                </p>
                {proj.description && <p className="text-[10px] text-gray-600">{proj.description}</p>}
                <BulletList items={proj.bullets} />
              </div>
            ))}
            <Divider />
          </>
        )}

        {/* ─── SELF ASSESSMENT ─── */}
        {selfAssessment && (
          <>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-2">自我评价</h3>
            <p className="text-gray-800 leading-relaxed">{selfAssessment}</p>
            <Divider />
          </>
        )}

        {/* ─── HOBBIES ─── */}
        {hobbies && (
          <>
            <h3 className="text-sm font-bold uppercase tracking-wider mb-2">兴趣爱好</h3>
            <p className="text-gray-600 leading-relaxed">{hobbies}</p>
          </>
        )}
      </div>
    </div>
  );
}
