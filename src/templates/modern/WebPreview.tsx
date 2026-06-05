import type { ResumeData, TemplateCustomization } from '@/types/resume';

interface ModernPreviewProps {
  data: ResumeData;
  customization: TemplateCustomization;
}

function DotIcon({ color, size }: { color: string; size?: number }) {
  return (
    <svg
      width={size || 16}
      height={size || 16}
      viewBox="0 0 24 24"
      fill="none"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <circle cx="12" cy="12" r="4" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <rect width="20" height="16" x="2" y="4" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  );
}

function PhoneIcon() {
  return (
    <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M20 10c0 8-8 12-8 12s-8-4-8-12a8 8 0 0 1 16 0Z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <circle cx="12" cy="12" r="10" />
      <line x1="2" x2="22" y1="12" y2="12" />
      <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

function LinkIcon() {
  return (
    <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function GitIcon() {
  return (
    <svg width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <line x1="6" x2="6" y1="3" y2="15" />
      <circle cx="18" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <path d="M18 9a9 9 0 0 1-9 9" />
    </svg>
  );
}

function BriefcaseIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <rect width="20" height="14" x="2" y="7" rx="2" ry="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  );
}

function GradIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c3 3 9 3 12 0v-5" />
    </svg>
  );
}

function FolderIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}

function AwardIcon({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      <circle cx="12" cy="8" r="7" /><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88" />
    </svg>
  );
}

// ─── Sub-components ───

function SectionHeading({
  title,
  color,
  Icon,
}: {
  title: string;
  color: string;
  Icon: React.ComponentType<{ size: number }>;
}) {
  return (
    <div className="flex items-center gap-2 mb-3 mt-5 first:mt-0">
      <Icon size={16} />
      <h3 className="text-base font-bold uppercase tracking-wider" style={{ color }}>
        {title}
      </h3>
      <div className="flex-1 h-px opacity-20" style={{ backgroundColor: color }} />
    </div>
  );
}

function SidebarSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-5">
      <h4 className="text-xs font-semibold uppercase tracking-widest mb-2 text-white/70">{title}</h4>
      {children}
    </div>
  );
}

function ContactItem({ Icon, text, href }: { Icon: React.ComponentType; text: string; href?: string }) {
  if (!text) return null;
  const content = (
    <div className="flex items-center gap-2 text-xs text-white/90 mb-1.5">
      <Icon />
      <span className="break-all leading-relaxed">{text}</span>
    </div>
  );
  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className="hover:underline">{content}</a>;
  }
  return content;
}

function SkillTag({ name }: { name: string }) {
  if (!name.trim()) return null;
  return (
    <span className="inline-block text-[10px] bg-white/15 text-white px-2 py-0.5 rounded-full mb-1 mr-1">
      {name.trim()}
    </span>
  );
}

function ExperienceItem({
  company, position, location, startDate, endDate, current, description, bullets, color,
}: {
  company: string; position: string; location: string; startDate: string; endDate: string;
  current: boolean; description: string; bullets: string[]; color: string;
}) {
  const dateStr = startDate || endDate
    ? `${startDate || '?'} — ${current ? '至今' : endDate || '?'}`
    : '';
  const subtitle = [location, dateStr].filter(Boolean).join(' | ');

  return (
    <div className="mb-4">
      <div className="flex justify-between items-baseline flex-wrap gap-1">
        <h4 className="text-sm font-bold text-gray-800">{company || '公司'}</h4>
        {subtitle && <span className="text-[10px] text-gray-400 shrink-0">{subtitle}</span>}
      </div>
      {position && <p className="text-xs font-semibold text-gray-600 mb-1">{position}</p>}
      {description && <p className="text-[11px] text-gray-600 mb-1.5 leading-relaxed">{description}</p>}
      {bullets.filter(Boolean).length > 0 && (
        <ul className="space-y-0.5">
          {bullets.filter(Boolean).map((bullet, i) => (
            <li key={i} className="text-[11px] text-gray-600 leading-relaxed flex gap-1.5">
              <span className="mt-[1px] shrink-0" style={{ color }}>•</span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function EducationItem({
  school, degree, field, startDate, endDate, gpa, bullets, courses,
}: {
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
      {gpa && <p className="text-[11px] text-gray-500">GPA: {gpa}</p>}
      {courses && courses.length > 0 && (
        <p className="text-[10px] text-gray-500 mt-0.5 leading-relaxed">
          <span className="font-medium">课程：</span>{courses.join('、')}
        </p>
      )}
      {bullets.filter(Boolean).length > 0 && (
        <ul className="space-y-0.5 mt-1">
          {bullets.filter(Boolean).map((bullet, i) => (
            <li key={i} className="text-[11px] text-gray-600 flex gap-1.5">
              <span className="mt-[1px] shrink-0">•</span><span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function CertificationItem({
  name, issuer, date, category,
}: {
  name: string; issuer: string; date: string; category: string;
}) {
  const label = category === 'certificate' ? '证书' : '荣誉';
  return (
    <div className="mb-2">
      <div className="flex items-center gap-2 mb-0.5">
        <span className="text-[10px] px-1.5 py-0.5 rounded border border-current opacity-60">{label}</span>
        <h4 className="text-sm font-bold text-gray-800">{name || '证书名称'}</h4>
      </div>
      {(issuer || date) && (
        <p className="text-[11px] text-gray-500 ml-0">{[issuer, date].filter(Boolean).join(' · ')}</p>
      )}
    </div>
  );
}

// ─── Main Component ───

export function ModernPreview({ data, customization }: ModernPreviewProps) {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, selfAssessment, hobbies } = data;
  const { primaryColor } = customization;

  const spacingClass =
    customization.sectionSpacing === 'compact' ? 'space-y-1'
    : customization.sectionSpacing === 'spacious' ? 'space-y-4'
    : 'space-y-2';

  const groupedSkills = skills.reduce((acc, skill) => {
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

  return (
    <div
      className="bg-white shadow-2xl mx-auto overflow-hidden print:shadow-none print:w-full print:h-auto"
      style={{ width: '210mm', minHeight: '297mm', fontFamily: FONT_MAP[customization.fontFamily] || FONT_MAP.inter }}
    >
      <div className="flex h-full min-h-[297mm]">
        {/* Left Sidebar */}
        <aside className="w-[30%] p-5 text-white flex flex-col" style={{ backgroundColor: primaryColor }}>
          <div className="mb-6">
            {customization.showPhoto && personalInfo.photo ? (
              <img
                src={personalInfo.photo}
                alt="照片"
                className="w-16 h-20 object-cover rounded-lg mb-2 border-2 border-white/30"
              />
            ) : customization.showPhoto ? (
              <div className="w-16 h-20 bg-white/20 rounded-lg mb-2 flex items-center justify-center border-2 border-white/30">
                <span className="text-white/50 text-[10px]">照片</span>
              </div>
            ) : null}
            <h1 className="text-xl font-bold leading-tight mb-1">{personalInfo.fullName || '姓名'}</h1>
            {personalInfo.title && <p className="text-xs opacity-80">{personalInfo.title}</p>}
          </div>

          {(personalInfo.email || personalInfo.phone || personalInfo.location || personalInfo.website) && (
            <SidebarSection title="联系方式">
              <ContactItem Icon={MailIcon} text={personalInfo.email} />
              <ContactItem Icon={PhoneIcon} text={personalInfo.phone} />
              <ContactItem Icon={MapPinIcon} text={personalInfo.location} />
              <ContactItem
                Icon={GlobeIcon}
                text={personalInfo.website}
                href={personalInfo.website?.startsWith('http') ? personalInfo.website : `https://${personalInfo.website}`}
              />
            </SidebarSection>
          )}

          {(personalInfo.linkedin || personalInfo.github) && (
            <SidebarSection title="社交链接">
              <ContactItem Icon={LinkIcon} text={personalInfo.linkedin} />
              <ContactItem Icon={GitIcon} text={personalInfo.github} />
            </SidebarSection>
          )}

          {skills.filter(s => s.name.trim()).length > 0 && (
            <SidebarSection title="技能">
              {Object.entries(groupedSkills).map(([category, catSkills]) => (
                <div key={category} className="mb-2 last:mb-0">
                  {Object.keys(groupedSkills).length > 1 && (
                    <p className="text-[10px] text-white/60 mb-1">{category}</p>
                  )}
                  <div className="flex flex-wrap gap-1">
                    {catSkills.map((skill) => (
                      <SkillTag key={skill.id} name={skill.name} />
                    ))}
                  </div>
                </div>
              ))}
            </SidebarSection>
          )}

          {/* Sidebar bottom: selfAssessment + hobbies */}
            <div className="mt-auto pt-4 space-y-3">
              {selfAssessment && (
                <SidebarSection title="自我测评">
                  <p className="text-[10px] text-white/80 leading-relaxed">{selfAssessment}</p>
                </SidebarSection>
              )}
              {hobbies && (
                <SidebarSection title="兴趣爱好">
                  <p className="text-[10px] text-white/80 leading-relaxed whitespace-pre-line">{hobbies}</p>
                </SidebarSection>
              )}
            </div>
        </aside>

        {/* Main Content */}
        <main className={`w-[70%] p-6 ${spacingClass}`}>
          {summary.content && (
            <section>
              <SectionHeading title="职业摘要" color={primaryColor} Icon={BriefcaseIcon} />
              <p className="text-[11px] text-gray-700 leading-relaxed">{summary.content}</p>
            </section>
          )}

          {experiences.length > 0 && experiences.some(e => e.company || e.position || e.bullets.some(Boolean)) && (
            <section>
              <SectionHeading title="工作经历" color={primaryColor} Icon={BriefcaseIcon} />
              {experiences.map(exp => <ExperienceItem key={exp.id} {...exp} color={primaryColor} />)}
            </section>
          )}

          {education.length > 0 && education.some(e => e.school || e.degree || e.field) && (
            <section>
              <SectionHeading title="教育背景" color={primaryColor} Icon={GradIcon} />
              {education.map(edu => <EducationItem key={edu.id} {...edu} />)}
            </section>
          )}

          {projects.length > 0 && projects.some(p => p.name || p.description || p.bullets.some(Boolean)) && (
            <section>
              <SectionHeading title="项目经历" color={primaryColor} Icon={FolderIcon} />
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

          {certifications.length > 0 && certifications.some(c => c.name) && (
            <section>
              <SectionHeading title="证书与荣誉" color={primaryColor} Icon={AwardIcon} />
              {certifications.map(cert => <CertificationItem key={cert.id} {...cert} />)}
            </section>
          )}
        </main>
      </div>
    </div>
  );
}
