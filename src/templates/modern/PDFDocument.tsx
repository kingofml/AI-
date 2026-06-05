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

// ─── 注册中文字体 ───
registerFonts();

// ─── 字体配置 ───
const FONT_FAMILY = 'Noto Sans SC';

// ─── 颜色工具 ───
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

// ─── 间距映射 ───
const SPACING_MAP = {
  compact: { sectionGap: 4, itemGap: 2 },
  normal: { sectionGap: 8, itemGap: 4 },
  spacious: { sectionGap: 14, itemGap: 8 },
} as const;

const FONT_SIZE_MAP = {
  small: { body: 8, heading: 12, subtitle: 9, tiny: 7 },
  medium: { body: 9, heading: 14, subtitle: 10, tiny: 8 },
  large: { body: 10, heading: 16, subtitle: 11, tiny: 9 },
} as const;

// ─── Styles ───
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
    },
    container: {
      flexDirection: 'row',
      minHeight: '100%',
    },
    // ─── Sidebar (30%) ───
    sidebar: {
      width: '30%',
      backgroundColor: primaryColor,
      padding: 20,
      paddingTop: 24,
    },
    sidebarInner: {
      flex: 1,
    },
    photoContainer: {
      marginBottom: 12,
    },
    photo: {
      width: 56,
      height: 70,
      borderRadius: 4,
      borderWidth: 2,
      borderStyle: 'solid',
      borderColor: rgba('#FFFFFF', 0.3),
    },
    photoPlaceholder: {
      width: 56,
      height: 70,
      borderRadius: 4,
      borderWidth: 2,
      borderColor: rgba('#FFFFFF', 0.3),
      backgroundColor: rgba('#FFFFFF', 0.2),
      justifyContent: 'center',
      alignItems: 'center',
    },
    photoPlaceholderText: {
      color: rgba('#FFFFFF', 0.5),
      fontSize: fs.tiny,
    },
    sidebarName: {
      fontSize: fs.heading + 2,
      fontWeight: 'bold',
      color: '#FFFFFF',
      lineHeight: 1.3,
      marginBottom: 4,
    },
    sidebarTitle: {
      fontSize: fs.tiny,
      color: rgba('#FFFFFF', 0.8),
      lineHeight: 1.4,
      marginBottom: 2,
    },
    sidebarSectionTitle: {
      fontSize: fs.tiny,
      fontWeight: 'semibold',
      color: rgba('#FFFFFF', 0.7),
      textTransform: 'uppercase',
      letterSpacing: 1,
      marginBottom: 4,
    },
    sidebarSection: {
      marginBottom: 14,
    },
    contactItem: {
      flexDirection: 'row',
      alignItems: 'flex-start',
      gap: 4,
      marginBottom: 3,
    },
    contactText: {
      fontSize: fs.tiny,
      color: rgba('#FFFFFF', 0.9),
      flex: 1,
    },
    contactLabel: {
      fontSize: fs.tiny,
      color: rgba('#FFFFFF', 0.6),
      fontWeight: 'bold',
      width: 16,
    },
    sidebarBodyText: {
      fontSize: fs.tiny,
      color: rgba('#FFFFFF', 0.8),
      lineHeight: 1.4,
    },
    // ─── Main (70%) ───
    main: {
      width: '70%',
      padding: 24,
      paddingTop: 28,
    },
    sectionHeading: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.sectionGap - 2,
      marginTop: spacing.sectionGap + 4,
    },
    sectionHeadingFirst: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: spacing.sectionGap - 2,
    },
    sectionHeadingText: {
      fontSize: fs.subtitle + 1,
      fontWeight: 'bold',
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
    sectionDivider: {
      flex: 1,
      height: 1,
      marginLeft: 8,
    },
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
    },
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
    // Skills in sidebar
    skillTag: {
      fontSize: fs.tiny,
      color: '#FFFFFF',
      backgroundColor: rgba('#FFFFFF', 0.15),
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
    // Tags for main content
    tag: {
      fontSize: fs.tiny,
      backgroundColor: lightBg,
      paddingVertical: 2,
      paddingHorizontal: 5,
      borderRadius: 4,
      marginRight: 3,
      marginBottom: 3,
    },
    tagRow: {
      flexDirection: 'row',
      flexWrap: 'wrap',
    },
    skillCategoryTitle: {
      fontSize: fs.tiny,
      fontWeight: 'bold',
      color: '#6b7280',
      marginBottom: 2,
      marginTop: 4,
    },
  });
}

// ─── Sub-components ───

interface SectionHeadingProps {
  title: string;
  color: string;
  styles: ReturnType<typeof createStyles>;
  first?: boolean;
}

function SectionHeading({ title, color, styles, first }: SectionHeadingProps) {
  const s = first ? styles.sectionHeadingFirst : styles.sectionHeading;
  return (
    <View style={s}>
      <Text style={[styles.sectionHeadingText, { color }]}>{title}</Text>
      <View style={[styles.sectionDivider, { backgroundColor: rgba(color, 0.2) }]} />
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

interface ModernPDFProps {
  data: ResumeData;
  customization: TemplateCustomization;
}

export function ModernPDFDocument({ data, customization }: ModernPDFProps) {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, selfAssessment, hobbies } = data;
  const { primaryColor } = customization;
  const styles = createStyles(customization);

  const groupedSkills = skills.reduce((acc, skill) => {
    const cat = skill.category || '其他';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {} as Record<string, typeof skills>);

  const hasSidebarBottom = !!(selfAssessment || hobbies);
  const visibleExperiences = experiences.filter(
    (e) => e.company || e.position || e.bullets?.some(Boolean) || e.description
  );
  const visibleEducation = education.filter(
    (e) => e.school || e.degree || e.field || e.bullets?.some(Boolean)
  );
  const visibleProjects = projects.filter(
    (p) => p.name || p.description || p.bullets?.some(Boolean)
  );
  const visibleCertifications = certifications.filter(
    (c) => c.name || c.issuer || c.date
  );
  const visibleSkills = skills.filter((s) => s.name?.trim());

  return (
    <Document>
      <Page size="A4" style={styles.page} wrap={false}>
        <View style={styles.container}>
          {/* ─── LEFT SIDEBAR ─── */}
          <View style={styles.sidebar}>
            {/* Photo */}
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

            {/* Name & Title */}
            <Text style={styles.sidebarName}>{personalInfo.fullName || '姓名'}</Text>
            {personalInfo.title ? (
              <Text style={styles.sidebarTitle}>{personalInfo.title}</Text>
            ) : null}

            {/* Contact */}
            {(personalInfo.email || personalInfo.phone || personalInfo.location || personalInfo.website) && (
              <View style={[styles.sidebarSection, { marginTop: 16 }]}>
                <Text style={styles.sidebarSectionTitle}>联系方式</Text>
                {personalInfo.email ? (
                  <View style={styles.contactItem}>
                    <Text style={styles.contactLabel}>✉</Text>
                    <Text style={styles.contactText}>{personalInfo.email}</Text>
                  </View>
                ) : null}
                {personalInfo.phone ? (
                  <View style={styles.contactItem}>
                    <Text style={styles.contactLabel}>☎</Text>
                    <Text style={styles.contactText}>{personalInfo.phone}</Text>
                  </View>
                ) : null}
                {personalInfo.location ? (
                  <View style={styles.contactItem}>
                    <Text style={styles.contactLabel}>📍</Text>
                    <Text style={styles.contactText}>{personalInfo.location}</Text>
                  </View>
                ) : null}
                {personalInfo.website ? (
                  <View style={styles.contactItem}>
                    <Text style={styles.contactLabel}>🌐</Text>
                    <Text style={styles.contactText}>{personalInfo.website}</Text>
                  </View>
                ) : null}
              </View>
            )}

            {/* Social Links */}
            {(personalInfo.linkedin || personalInfo.github) && (
              <View style={styles.sidebarSection}>
                <Text style={styles.sidebarSectionTitle}>社交链接</Text>
                {personalInfo.linkedin ? (
                  <View style={styles.contactItem}>
                    <Text style={styles.contactLabel}>🔗</Text>
                    <Text style={styles.contactText}>{personalInfo.linkedin}</Text>
                  </View>
                ) : null}
                {personalInfo.github ? (
                  <View style={styles.contactItem}>
                    <Text style={styles.contactLabel}>⌂</Text>
                    <Text style={styles.contactText}>{personalInfo.github}</Text>
                  </View>
                ) : null}
              </View>
            )}

            {/* Self Assessment + Hobbies (pushed to bottom) */}
            {hasSidebarBottom ? (
              <View style={{ marginTop: 'auto', paddingTop: 12 }}>
                {selfAssessment ? (
                  <View style={styles.sidebarSection}>
                    <Text style={styles.sidebarSectionTitle}>自我测评</Text>
                    <Text style={styles.sidebarBodyText}>{selfAssessment}</Text>
                  </View>
                ) : null}
                {hobbies ? (
                  <View style={styles.sidebarSection}>
                    <Text style={styles.sidebarSectionTitle}>兴趣爱好</Text>
                    <Text style={styles.sidebarBodyText}>{hobbies}</Text>
                  </View>
                ) : null}
              </View>
            ) : null}
          </View>

          {/* ─── MAIN CONTENT ─── */}
          <View style={styles.main}>
            {/* Summary */}
            {summary.content ? (
              <View>
                <SectionHeading title="职业摘要" color={primaryColor} styles={styles} first />
                <Text style={styles.bodyText}>{summary.content}</Text>
              </View>
            ) : null}

            {/* Experience */}
            {visibleExperiences.length > 0 && (
              <View>
                <SectionHeading title="工作经历" color={primaryColor} styles={styles} first={!summary.content} />
                {visibleExperiences.map((exp) => {
                  const dateStr = [exp.location, exp.startDate || exp.endDate ? `${exp.startDate || '?'} — ${exp.current ? '至今' : exp.endDate || '?'}` : '']
                    .filter(Boolean)
                    .join(' | ');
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

            {/* Education */}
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
                        <Text style={styles.eduMajor}>
                          {[edu.degree, edu.field].filter(Boolean).join(' · ')}
                        </Text>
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

            {/* Skills */}
            {visibleSkills.length > 0 && (
              <View>
                <SectionHeading title="技能" color={primaryColor} styles={styles} />
                {Object.entries(groupedSkills).map(([category, catSkills]) => (
                  <View key={category} style={{ marginBottom: 4 }}>
                    {Object.keys(groupedSkills).length > 1 ? (
                      <Text style={styles.skillCategoryTitle}>{category}</Text>
                    ) : null}
                    <View style={styles.tagRow}>
                      {catSkills.map((skill) => (
                        <View key={skill.id} style={styles.tag}>
                          <Text style={{ fontSize: FONT_SIZE_MAP[customization.fontSize].tiny, color: primaryColor }}>
                            {skill.name}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                ))}
              </View>
            )}

            {/* Projects */}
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

            {/* Certifications */}
            {visibleCertifications.length > 0 && (
              <View>
                <SectionHeading title="证书与荣誉" color={primaryColor} styles={styles} />
                {visibleCertifications.map((cert) => {
                  const label = cert.category === 'certificate' ? '证书' : '荣誉';
                  return (
                    <View key={cert.id} style={styles.expItem}>
                      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 2 }}>
                        <View style={[styles.tag, { marginRight: 6 }]}>
                          <Text style={{ fontSize: FONT_SIZE_MAP[customization.fontSize].tiny, color: primaryColor }}>
                            {label}
                          </Text>
                        </View>
                        <Text style={styles.expCompany}>{cert.name || '证书名称'}</Text>
                      </View>
                      {(cert.issuer || cert.date) ? (
                        <Text style={[styles.expPosition, { marginLeft: 0 }]}>
                          {[cert.issuer, cert.date].filter(Boolean).join(' · ')}
                        </Text>
                      ) : null}
                    </View>
                  );
                })}
              </View>
            )}
          </View>
        </View>
      </Page>
    </Document>
  );
}

export default ModernPDFDocument;
