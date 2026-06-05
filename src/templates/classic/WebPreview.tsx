import type { ResumeData, TemplateCustomization } from '@/types/resume';

interface ClassicPreviewProps {
  data: ResumeData;
  customization: TemplateCustomization;
}

// ─── Icon Helpers (lightweight inline SVGs) ───

function MailIcon() {
  return (
    <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <rect width="20" height="16" x="2" y="4" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}
function PhoneIcon() {
  return (
    <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}
function MapPinIcon() {
  return (
    <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M20 10c0 8-8 12-8 12s-8-4-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" />
    </svg>
  );
}
function GlobeIcon() {
  return (
    <svg width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <circle cx="12" cy="12" r="10" /><line x1="2" x2="22" y1="12" y2="12" /><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

// ─── Sub-components ───

function SectionHeading({ title, color }: { title: string; color: string }) {
  return (
    <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 mb-2 mt-4 first:mt-0" style={{ color }}>
      <span className="w-1 h-4 rounded-full shrink-0" style={{ backgroundColor: color }} />
      {title}
    </h3>
  );
}

function BulletList({ items, color }: { items: string[]; color: string }) {
  const filtered = items.filter(Boolean);
  if (filtered.length === 0) return null;
  return (
    <ul className="space-y-0.5 mt-1">
      {filtered.map((b, i) => (
        <li key={i} className="text-[11px] text-gray-600 leading-relaxed flex gap-1.5">
          <span className="mt-[1px] shrink-0" style={{ color }}>•</span>
          <span>{b}</span>
        </li>
      ))}
    </ul>
  );
}

function ContactBar({ personalInfo, color }: { personalInfo: ResumeData['personalInfo']; color: string }) {
  const items: { icon: React.ReactNode; text: string; href?: string }[] = [];
  if (personalInfo.email) items.push({ icon: <MailIcon />, text: personalInfo.email, href: `mailto:${personalInfo.email}` });
  if (personalInfo.phone) items.push({ icon: <PhoneIcon />, text: personalInfo.phone });
  if (personalInfo.location) items.push({ icon: <MapPinIcon />, text: personalInfo.location });
  if (personalInfo.website) items.push({ icon: <GlobeIcon />, text: personalInfo.website, href: personalInfo.website?.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}` });
  if (personalInfo.linkedin) items.push({ icon: <GlobeIcon />, text: personalInfo.linkedin });
  if (personalInfo.github) items.push({ icon: <GlobeIcon />, text: personalInfo.github });

  if (items.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-x-3 gap-y-0.5 text-[10px] text-gray-500 mb-3">
      {items.map((item, i) => (
        <span key={i} className="inline-flex items-center gap-1">
          {item.icon}
          {item.href ? (
            <a href={item.href} target="_blank" rel="noopener noreferrer" className="hover:underline" style={{ color }}>{item.text}</a>
          ) : (
            <span>{item.text}</span>
          )}
        </span>
      ))}
    </div>
  );
}

function ExperienceItem({ company, position, location, startDate, endDate, current, description, bullets, color }: {
  company: string; position: string; location: string; startDate: string; endDate: string;
  current: boolean; description: string; bullets: string[]; color: string;
}) {
  const dateStr = startDate || endDate
    ? `${startDate || '?'} — ${current ? '至今' : endDate || '?'}`
    : '';
  const subtitle = [location, dateStr].filter(Boolean).join(' | ');

  return (
    <div className="mb-3">
      <div className="flex justify-between items-baseline flex-wrap gap-1">
        <h4 className="text-sm font-bold text-gray-800">{company || '公司'}</h4>
        {subtitle && <span className="text-[10px] text-gray-400 shrink-0">{subtitle}</span>}
      </div>
      {position && <p className="text-xs font-semibold text-gray-600">{position}</p>}
      {description && <p className="text-[11px] text-gray-600 mt-0.5 leading-relaxed">{description}</p>}
      <BulletList items={bullets} color={color} />
    </div>
  );
}

function EducationItem({ school, degree, field, startDate, endDate, gpa, bullets, courses }: {
  school: string; degree: string; field: string; startDate: string; endDate: string;
  gpa: string; bullets: string[]; courses: string[];
}) {
  const dateStr = startDate || endDate ? `${startDate || '?'} — ${endDate || '?'}` : '';
  return (
    <div className="mb-3">
      <div className="flex justify-between items-baseline flex-wrap gap-1">
        <h4 className="text-sm font-bold text-gray-800">{school || '学校'}</h4>
        {dateStr && <span className="text-[10px] text-gray-400 shrink-0">{dateStr}</span>}
      </div>
      {(degree || field) && <p className="text-xs font-semibold text-gray-600">{[degree, field].filter(Boolean).join(' · ')}</p>}
      {gpa && <p className="text-[11px] text-gray-500 mt-0.5">GPA: {gpa}</p>}
      {courses && courses.length > 0 && (
        <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">
          <span className="font-medium">课程：</span>{courses.join('、')}
        </p>
      )}
      <BulletList items={bullets} color="#6b7280" />
    </div>
  );
}

function CertificationItem({ name, issuer, date, category, color }: {
  name: string; issuer: string; date: string; category: string; color: string;
}) {
  const label = category === 'certificate' ? '证书' : '荣誉';
  return (
    <div className="mb-2">
      <div className="flex items-center gap-2 mb-0.5">
        <span className="text-[10px] px-1.5 py-0.5 rounded border border-current opacity-60" style={{ color }}>{label}</span>
        <h4 className="text-sm font-bold text-gray-800">{name || '证书名称'}</h4>
      </div>
      {(issuer || date) && (
        <p className="text-[11px] text-gray-500">{[issuer, date].filter(Boolean).join(' · ')}</p>
      )}
    </div>
  );
}

// ─── Main Component ───

export function ClassicPreview({ data, customization }: ClassicPreviewProps) {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, selfAssessment, hobbies } = data;
  const { primaryColor } = customization;

  const groupedSkills = skills.filter(s => s.name.trim()).reduce((acc, skill) => {
    const cat = skill.category || '其他';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  const FONT_MAP: Record<string, string> = {
    inter: "'Inter', 'Noto Sans SC', sans-serif",
    lora: "'Lora', 'Noto Serif SC', serif",
    merriweather: "'Merriweather', 'Noto Serif SC', serif",
    roboto: "'Roboto', 'Noto Sans SC', sans-serif",
  };

  const SIZE_MAP = { small: 'text-[9px]', medium: 'text-[11px]', large: 'text-[13px]' };

  const spacingClass =
    customization.sectionSpacing === 'compact' ? 'space-y-1'
    : customization.sectionSpacing === 'spacious' ? 'space-y-4'
    : 'space-y-2';

  return (
    <div
      className="bg-white shadow-2xl mx-auto overflow-hidden print:shadow-none print:w-full print:h-auto"
      style={{ width: '210mm', minHeight: '297mm', fontFamily: FONT_MAP[customization.fontFamily] || FONT_MAP.inter }}
    >
      <div className={`px-8 py-7 ${SIZE_MAP[customization.fontSize]} ${spacingClass}`}>

        {/* ─── HEADER ─── */}
        <div className="mb-4">
          {customization.showPhoto && (
            <div className="flex justify-start mb-3">
              {personalInfo.photo ? (
                <img src={personalInfo.photo} alt="照片" className="w-14 h-14 rounded-full object-cover border-2 border-gray-200" />
              ) : (
                <div className="w-14 h-14 rounded-full bg-gray-100 border-2 border-gray-200 flex items-center justify-center">
                  <span className="text-gray-400 text-[10px]">照片</span>
                </div>
              )}
            </div>
          )}
          <h1 className="text-2xl font-bold text-gray-900 mb-1" style={{ color: primaryColor }}>
            {personalInfo.fullName || '姓名'}
          </h1>
          {personalInfo.title && (
            <p className="text-sm font-medium text-gray-500 mb-2">{personalInfo.title}</p>
          )}
          <ContactBar personalInfo={personalInfo} color={primaryColor} />
        </div>

        {/* Divider */}
        <hr className="border-gray-200 mb-3" />

        {/* ─── SUMMARY ─── */}
        {summary.content && (
          <section>
            <SectionHeading title="职业摘要" color={primaryColor} />
            <p className="text-gray-700 leading-relaxed">{summary.content}</p>
          </section>
        )}

        {/* ─── EXPERIENCE ─── */}
        {experiences.length > 0 && experiences.some(e => e.company || e.position || e.bullets.some(Boolean)) && (
          <section>
            <SectionHeading title="工作经历" color={primaryColor} />
            {experiences.map(exp => <ExperienceItem key={exp.id} {...exp} color={primaryColor} />)}
          </section>
        )}

        {/* ─── EDUCATION ─── */}
        {education.length > 0 && education.some(e => e.school || e.degree || e.field) && (
          <section>
            <SectionHeading title="教育背景" color={primaryColor} />
            {education.map(edu => <EducationItem key={edu.id} {...edu} />)}
          </section>
        )}

        {/* ─── CERTIFICATIONS ─── */}
        {certifications.length > 0 && certifications.some(c => c.name) && (
          <section>
            <SectionHeading title="证书与荣誉" color={primaryColor} />
            {certifications.map(cert => <CertificationItem key={cert.id} {...cert} color={primaryColor} />)}
          </section>
        )}

        {/* ─── SKILLS ─── */}
        {Object.keys(groupedSkills).length > 0 && (
          <section>
            <SectionHeading title="技能" color={primaryColor} />
            {Object.keys(groupedSkills).length > 1 ? (
              Object.entries(groupedSkills).map(([cat, catSkills]) => (
                <div key={cat} className="mb-2 last:mb-0">
                  <p className="text-[10px] font-medium text-gray-500 mb-1">{cat}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {catSkills.map(s => (
                      <span key={s.id} className="inline-block text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">{s.name}</span>
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {Object.values(groupedSkills)[0].map(s => (
                  <span key={s.id} className="inline-block text-[10px] bg-gray-100 text-gray-700 px-2 py-0.5 rounded-full">{s.name}</span>
                ))}
              </div>
            )}
          </section>
        )}

        {/* ─── PROJECTS ─── */}
        {projects.length > 0 && projects.some(p => p.name || p.description || p.bullets.some(Boolean)) && (
          <section>
            <SectionHeading title="项目经历" color={primaryColor} />
            {projects.map(proj => (
              <ExperienceItem
                key={proj.id}
                company={proj.name}
                position={proj.technologies.join(' · ')}
                location="" startDate="" endDate="" current={false}
                description={proj.description}
                bullets={proj.bullets}
                color={primaryColor}
              />
            ))}
          </section>
        )}

        {/* ─── SELF ASSESSMENT ─── */}
        {selfAssessment && (
          <section>
            <SectionHeading title="自我评价" color={primaryColor} />
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">{selfAssessment}</p>
          </section>
        )}

        {/* ─── HOBBIES ─── */}
        {hobbies && (
          <section>
            <SectionHeading title="兴趣爱好" color={primaryColor} />
            <p className="text-gray-500 leading-relaxed whitespace-pre-line">{hobbies}</p>
          </section>
        )}
      </div>
    </div>
  );
}
