'use client';

import {
  Document,
  Page,
  View,
  Text,
  Image,
  StyleSheet,
} from '@react-pdf/renderer';
import type { ResumeData, TemplateCustomization } from '@/types/resume';
import { registerFonts } from '@/lib/pdf/register-fonts';

registerFonts();

const FONT_FAMILY = 'Noto Sans SC';

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const cleaned = hex.replace('#', '');
  return {
    r: parseInt(cleaned.substring(0, 2), 16),
    g: parseInt(cleaned.substring(2, 4), 16),
    b: parseInt(cleaned.substring(4, 6), 16),
  };
}

function rgba(hex: string, alpha: number): string {
  const { r, g, b } = hexToRgb(hex);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const SPACING_MAP = {
  compact: { sectionGap: 6, itemGap: 3 },
  normal: { sectionGap: 10, itemGap: 5 },
  spacious: { sectionGap: 16, itemGap: 8 },
} as const;

const FONT_SIZE_MAP = {
  small: { body: 8, heading: 12, subtitle: 9, tiny: 7 },
  medium: { body: 9, heading: 14, subtitle: 10, tiny: 8 },
  large: { body: 10, heading: 16, subtitle: 11, tiny: 9 },
} as const;

function createStyles(customization: TemplateCustomization) {
  const { primaryColor } = customization;
  const spacing = SPACING_MAP[customization.sectionSpacing];
  const fs = FONT_SIZE_MAP[customization.fontSize];
  const lightBg = rgba(primaryColor, 0.08);

  return StyleSheet.create({
    page: {
      fontFamily: FONT_FAMILY,
      fontSize: fs.body,
      color: '#1f2937',
      lineHeight: 1.5,
      padding: 32,
      paddingTop: 36,
      paddingBottom: 36,
    },
    // Header
    photoContainer: {
      marginBottom: 10,
    },
    photo: {
      width: 48,
      height: 48,
      borderRadius: 24,
      borderWidth: 1.5,
      borderStyle: 'solid',
      borderColor: '#e5e7eb',
    },
    photoPlaceholder: {
      width: 48,
      height: 48,
      borderRadius: 24,
      borderWidth: 1.5,
      borderStyle: 'solid',
      borderColor: '#e5e7eb',
      backgroundColor: '#f3f4f6',
      justifyContent: 'center',
      alignItems: 'center',
    },
    photoPlaceholderText: {
      fontSize: fs.tiny,
      color: '#9ca3af',
    },
    name: {
      fontSize: fs.heading + 6,
      fontWeight: 'bold',
      marginBottom: 2,
    },
    title: {
      fontSize: fs.subtitle,
      color: '#6b7280',
      fontWeight: 'medium',
      marginBottom: 6,
    },
    contactBar: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      marginBottom: 8,
    },
    contactItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginRight: 12,
      marginBottom: 2,
      gap: 3,
    },
    contactText: {
      fontSize: fs.tiny,
      color: '#6b7280',
    },
    divider: {
      height: 1,
      backgroundColor: '#e5e7eb',
      marginBottom: 10,
    },
    // Section heading
    sectionHeading: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.sectionGap - 2,
      marginTop: spacing.sectionGap + 2,
    },
    sectionHeadingFirst: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.sectionGap - 2,
    },
    sectionBar: {
      width: 3,
      height: 14,
      borderRadius: 2,
      marginRight: 6,
    },
    sectionHeadingText: {
      fontSize: fs.subtitle + 1,
      fontWeight: 'bold',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    // Body text
    bodyText: {
      fontSize: fs.body,
      color: '#374151',
      lineHeight: 1.6,
    },
    // Experience item
    expItem: {
      marginBottom: spacing.itemGap + 4,
    },
    expHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 1,
    },
    expCompany: {
      fontSize: fs.subtitle,
      fontWeight: 'bold',
      color: '#1f2937',
    },
    expMeta: {
      fontSize: fs.tiny,
      color: '#9ca3af',
      flexShrink: 0,
    },
    expPosition: {
      fontSize: fs.body,
      fontWeight: 'semibold',
      color: '#4b5563',
      marginBottom: 1,
    },
    expDescription: {
      fontSize: fs.body,
      color: '#6b7280',
      lineHeight: 1.6,
      marginBottom: 2,
      marginTop: 2,
    },
    // Bullet
    bullet: {
      flexDirection: 'row',
      marginBottom: 1,
      paddingLeft: 4,
    },
    bulletDot: {
      width: 10,
      fontSize: fs.body,
      lineHeight: 1.6,
    },
    bulletText: {
      flex: 1,
      fontSize: fs.body,
      color: '#4b5563',
      lineHeight: 1.6,
    },
    // Education item
    eduItem: {
      marginBottom: spacing.itemGap + 4,
    },
    eduHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 1,
    },
    eduSchool: {
      fontSize: fs.subtitle,
      fontWeight: 'bold',
      color: '#1f2937',
    },
    eduMeta: {
      fontSize: fs.tiny,
      color: '#9ca3af',
      flexShrink: 0,
    },
    eduMajor: {
      fontSize: fs.body,
      fontWeight: 'semibold',
      color: '#4b5563',
      marginBottom: 1,
    },
    eduGpa: {
      fontSize: fs.body,
      color: '#6b7280',
      marginBottom: 1,
    },
    eduCourses: {
      fontSize: fs.tiny,
      color: '#6b7280',
      marginBottom: 1,
      marginTop: 1,
    },
    // Skills tags
    skillTag: {
      fontSize: fs.tiny,
      backgroundColor: '#f3f4f6',
      color: '#374151',
      paddingVertical: 2,
      paddingHorizontal: 6,
      borderRadius: 10,
      marginRight: 4,
      marginBottom: 4,
    },
    skillRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    skillCategoryTitle: {
      fontSize: fs.tiny,
      fontWeight: 'bold',
      color: '#6b7280',
      marginBottom: 3,
      marginTop: 4,
    },
    // Tags (for cert category badges)
    tag: {
      fontSize: fs.tiny,
      backgroundColor: lightBg,
      paddingVertical: 2,
      paddingHorizontal: 5,
      borderRadius: 4,
    },
  });
}

// ─── Sub-components ───

function SectionHeading({ title, color, styles, first }: {
  title: string; color: string; styles: ReturnType<typeof createStyles>; first?: boolean;
}) {
  return (
    <View style={first ? styles.sectionHeadingFirst : styles.sectionHeading}>
      <View style={[styles.sectionBar, { backgroundColor: color }]} />
      <Text style={[styles.sectionHeadingText, { color }]}>{title}</Text>
    </View>
  );
}

function BulletList({ items, color, styles }: { items: string[]; color: string; styles: ReturnType<typeof createStyles> }) {
  const bullets = items.filter(Boolean);
  if (bullets.length === 0) return null;
  return (
    <View>
      {bullets.map((bullet, i) => (
        <View key={i} style={styles.bullet}>
          <Text style={[styles.bulletDot, { color }]}>•</Text>
          <Text style={styles.bulletText}>{bullet}</Text>
        </View>
      ))}
    </View>
  );
}

// ─── Main PDF Document ───

interface ClassicPDFProps {
  data: ResumeData;
  customization: TemplateCustomization;
}

export function ClassicPDFDocument({ data, customization }: ClassicPDFProps) {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, selfAssessment, hobbies } = data;
  const { primaryColor } = customization;
  const styles = createStyles(customization);

  const groupedSkills = skills.filter(s => s.name.trim()).reduce((acc, skill) => {
    const cat = skill.category || '其他';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  const visibleExperiences = experiences.filter(e => e.company || e.position || e.bullets?.some(Boolean) || e.description);
  const visibleEducation = education.filter(e => e.school || e.degree || e.field || e.bullets?.some(Boolean));
  const visibleProjects = projects.filter(p => p.name || p.description || p.bullets?.some(Boolean));
  const visibleCertifications = certifications.filter(c => c.name || c.issuer || c.date);

  // Contact items
  const contactItems: string[] = [];
  if (personalInfo.email) contactItems.push(personalInfo.email);
  if (personalInfo.phone) contactItems.push(personalInfo.phone);
  if (personalInfo.location) contactItems.push(personalInfo.location);
  if (personalInfo.website) contactItems.push(personalInfo.website);
  if (personalInfo.linkedin) contactItems.push(personalInfo.linkedin);
  if (personalInfo.github) contactItems.push(personalInfo.github);

  return (
    <Document>
      <Page size="A4" style={styles.page} wrap={false}>
        {/* ─── HEADER ─── */}
        {customization.showPhoto && (
          <View style={styles.photoContainer}>
            {personalInfo.photo ? (
              <Image src={personalInfo.photo} style={styles.photo} />
            ) : (
              <View style={styles.photoPlaceholder}>
                <Text style={styles.photoPlaceholderText}>照片</Text>
              </View>
            )}
          </View>
        )}

        <Text style={[styles.name, { color: primaryColor }]}>{personalInfo.fullName || '姓名'}</Text>
        {personalInfo.title ? <Text style={styles.title}>{personalInfo.title}</Text> : null}

        {contactItems.length > 0 && (
          <View style={styles.contactBar}>
            {contactItems.map((item, i) => (
              <View key={i} style={styles.contactItem}>
                <Text style={styles.contactText}>{item}</Text>
                {i < contactItems.length - 1 && (
                  <Text style={{ ...styles.contactText, marginHorizontal: 2 }}>|</Text>
                )}
              </View>
            ))}
          </View>
        )}

        <View style={styles.divider} />

        {/* ─── SUMMARY ─── */}
        {summary.content ? (
          <View>
            <SectionHeading title="职业摘要" color={primaryColor} styles={styles} first />
            <Text style={styles.bodyText}>{summary.content}</Text>
          </View>
        ) : null}

        {/* ─── EXPERIENCE ─── */}
        {visibleExperiences.length > 0 && (
          <View>
            <SectionHeading title="工作经历" color={primaryColor} styles={styles} first={!summary.content} />
            {visibleExperiences.map((exp) => {
              const dateStr = [exp.location, exp.startDate || exp.endDate ? `${exp.startDate || '?'} — ${exp.current ? '至今' : exp.endDate || '?'}` : '']
                .filter(Boolean).join(' | ');
              return (
                <View key={exp.id} style={styles.expItem}>
                  <View style={styles.expHeader}>
                    <Text style={styles.expCompany}>{exp.company || '公司'}</Text>
                    {dateStr ? <Text style={styles.expMeta}>{dateStr}</Text> : null}
                  </View>
                  {exp.position ? <Text style={styles.expPosition}>{exp.position}</Text> : null}
                  {exp.description ? <Text style={styles.expDescription}>{exp.description}</Text> : null}
                  <BulletList items={exp.bullets} color={primaryColor} styles={styles} />
                </View>
              );
            })}
          </View>
        )}

        {/* ─── EDUCATION ─── */}
        {visibleEducation.length > 0 && (
          <View>
            <SectionHeading title="教育背景" color={primaryColor} styles={styles} />
            {visibleEducation.map((edu) => {
              const dateStr = [edu.startDate, edu.endDate].filter(Boolean).join(' — ');
              return (
                <View key={edu.id} style={styles.eduItem}>
                  <View style={styles.eduHeader}>
                    <Text style={styles.eduSchool}>{edu.school || '学校'}</Text>
                    {dateStr ? <Text style={styles.eduMeta}>{dateStr}</Text> : null}
                  </View>
                  {(edu.degree || edu.field) ? (
                    <Text style={styles.eduMajor}> {[edu.degree, edu.field].filter(Boolean).join(' · ')}</Text>
                  ) : null}
                  {edu.gpa ? <Text style={styles.eduGpa}>GPA: {edu.gpa}</Text> : null}
                  {edu.courses && edu.courses.length > 0 ? (
                    <Text style={styles.eduCourses}>课程：{edu.courses.join('、')}</Text>
                  ) : null}
                  <BulletList items={edu.bullets} color={primaryColor} styles={styles} />
                </View>
              );
            })}
          </View>
        )}

        {/* ─── CERTIFICATIONS ─── */}
        {visibleCertifications.length > 0 && (
          <View>
            <SectionHeading title="证书与荣誉" color={primaryColor} styles={styles} />
            {visibleCertifications.map((cert) => {
              const label = cert.category === 'certificate' ? '证书' : '荣誉';
              return (
                <View key={cert.id} style={styles.expItem}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 2 }}>
                    <View style={[styles.tag, { marginRight: 6 }]}>
                      <Text style={{ fontSize: FONT_SIZE_MAP[customization.fontSize].tiny, color: primaryColor }}>{label}</Text>
                    </View>
                    <Text style={styles.expCompany}>{cert.name || '证书名称'}</Text>
                  </View>
                  {(cert.issuer || cert.date) ? (
                    <Text style={styles.expPosition}>{[cert.issuer, cert.date].filter(Boolean).join(' · ')}</Text>
                  ) : null}
                </View>
              );
            })}
          </View>
        )}

        {/* ─── SKILLS ─── */}
        {Object.keys(groupedSkills).length > 0 && (
          <View>
            <SectionHeading title="技能" color={primaryColor} styles={styles} />
            {Object.keys(groupedSkills).length > 1 ? (
              Object.entries(groupedSkills).map(([cat, catSkills]) => (
                <View key={cat} style={{ marginBottom: 4 }}>
                  <Text style={styles.skillCategoryTitle}>{cat}</Text>
                  <View style={styles.skillRow}>
                    {catSkills.map(s => (
                      <View key={s.id} style={styles.skillTag}>
                        <Text style={{ fontSize: FONT_SIZE_MAP[customization.fontSize].tiny }}>{s.name}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              ))
            ) : (
              <View style={styles.skillRow}>
                {Object.values(groupedSkills)[0].map(s => (
                  <View key={s.id} style={styles.skillTag}>
                    <Text style={{ fontSize: FONT_SIZE_MAP[customization.fontSize].tiny }}>{s.name}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}

        {/* ─── PROJECTS ─── */}
        {visibleProjects.length > 0 && (
          <View>
            <SectionHeading title="项目经历" color={primaryColor} styles={styles} />
            {visibleProjects.map((proj) => (
              <View key={proj.id} style={styles.expItem}>
                <View style={styles.expHeader}>
                  <Text style={styles.expCompany}>{proj.name || '项目'}</Text>
                </View>
                {proj.technologies.length > 0 ? (
                  <Text style={styles.expPosition}>{proj.technologies.join(' · ')}</Text>
                ) : null}
                {proj.description ? <Text style={styles.expDescription}>{proj.description}</Text> : null}
                <BulletList items={proj.bullets} color={primaryColor} styles={styles} />
              </View>
            ))}
          </View>
        )}

        {/* ─── SELF ASSESSMENT ─── */}
        {selfAssessment ? (
          <View>
            <SectionHeading title="自我评价" color={primaryColor} styles={styles} />
            <Text style={styles.bodyText}>{selfAssessment}</Text>
          </View>
        ) : null}

        {/* ─── HOBBIES ─── */}
        {hobbies ? (
          <View>
            <SectionHeading title="兴趣爱好" color={primaryColor} styles={styles} />
            <Text style={{ ...styles.bodyText, color: '#6b7280' }}>{hobbies}</Text>
          </View>
        ) : null}
      </Page>
    </Document>
  );
}

export default ClassicPDFDocument;
