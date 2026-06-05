'use client';

import { Document, Page, View, Text, StyleSheet } from '@react-pdf/renderer';
import type { ResumeData, TemplateCustomization } from '@/types/resume';
import { registerFonts } from '@/lib/pdf/register-fonts';

registerFonts();

const FONT_FAMILY = 'Noto Sans SC';

const FONT_SIZE_MAP = {
  small: { body: 8, h1: 14, h2: 10, tiny: 7 },
  medium: { body: 9, h1: 16, h2: 11, tiny: 8 },
  large: { body: 10, h1: 18, h2: 12, tiny: 9 },
} as const;

const SPACING_MAP = {
  compact: { sectionGap: 4, itemGap: 2 },
  normal: { sectionGap: 6, itemGap: 4 },
  spacious: { sectionGap: 10, itemGap: 6 },
} as const;

function createStyles(customization: TemplateCustomization) {
  const fs = FONT_SIZE_MAP[customization.fontSize];
  const sp = SPACING_MAP[customization.sectionSpacing];

  return StyleSheet.create({
    page: { fontFamily: FONT_FAMILY, fontSize: fs.body, color: '#111', lineHeight: 1.6, padding: 36, paddingTop: 40, paddingBottom: 40 },
    // Header
    headerCenter: { textAlign: 'center', marginBottom: sp.sectionGap + 4 },
    name: { fontSize: fs.h1, fontWeight: 'bold', marginBottom: 2 },
    title: { fontSize: fs.body, color: '#555', marginBottom: 3 },
    contactLine: { fontSize: fs.tiny, color: '#666' },
    divider: { height: 1, backgroundColor: '#ccc', marginBottom: sp.sectionGap + 2 },
    // Section
    sectionTitle: { fontSize: fs.h2, fontWeight: 'bold', textTransform: 'uppercase', letterSpacing: 0.5, marginBottom: sp.sectionGap - 2 },
    // Items
    bold: { fontWeight: 'bold' },
    subtitle: { fontSize: fs.tiny, color: '#555', marginBottom: 1 },
    body: { fontSize: fs.body, lineHeight: 1.6, color: '#333' },
    bulletItem: { flexDirection: 'row', marginBottom: 1, paddingLeft: 8 },
    bulletDot: { width: 10, fontSize: fs.body },
    bulletText: { flex: 1, fontSize: fs.body, color: '#444' },
    itemBlock: { marginBottom: sp.itemGap + 2 },
    certItem: { marginBottom: sp.itemGap, flexDirection: 'row' as const },
    tag: { fontSize: fs.tiny, color: '#666' },
  });
}

function Divider({ styles }: { styles: ReturnType<typeof createStyles> }) {
  return <View style={styles.divider} />;
}

function BulletList({ items, styles }: { items: string[]; styles: ReturnType<typeof createStyles> }) {
  const filtered = items.filter(Boolean);
  if (filtered.length === 0) return null;
  return (
    <View>
      {filtered.map((b, i) => (
        <View key={i} style={styles.bulletItem}>
          <Text style={styles.bulletDot}>•</Text>
          <Text style={styles.bulletText}>{b}</Text>
        </View>
      ))}
    </View>
  );
}

interface MinimalPDFProps {
  data: ResumeData;
  customization: TemplateCustomization;
}

export function MinimalPDFDocument({ data, customization }: MinimalPDFProps) {
  const { personalInfo, summary, experiences, education, skills, projects, certifications, selfAssessment, hobbies } = data;
  const styles = createStyles(customization);

  const contactItems = [
    personalInfo.email, personalInfo.phone, personalInfo.location,
    personalInfo.website, personalInfo.linkedin, personalInfo.github,
  ].filter(Boolean);

  const visibleExp = experiences.filter(e => e.company || e.position);
  const visibleEdu = education.filter(e => e.school);
  const visibleProj = projects.filter(p => p.name);
  const visibleCerts = certifications.filter(c => c.name);
  const visibleSkills = skills.filter(s => s.name.trim());

  return (
    <Document>
      <Page size="A4" style={styles.page} wrap={false}>
        {/* Header */}
        <View style={styles.headerCenter}>
          <Text style={styles.name}>{personalInfo.fullName || '姓名'}</Text>
          {personalInfo.title ? <Text style={styles.title}>{personalInfo.title}</Text> : null}
          {contactItems.length > 0 && <Text style={styles.contactLine}>{contactItems.join('  |  ')}</Text>}
        </View>

        <Divider styles={styles} />

        {/* Summary */}
        {summary.content ? (
          <>
            <Text style={styles.body}>{summary.content}</Text>
            <Divider styles={styles} />
          </>
        ) : null}

        {/* Experience */}
        {visibleExp.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>工作经历</Text>
            {visibleExp.map((exp) => {
              const dateStr = [exp.startDate, exp.current ? '至今' : exp.endDate].filter(Boolean).join(' — ');
              const sub = [exp.position, exp.location, dateStr].filter(Boolean).join('  |  ');
              return (
                <View key={exp.id} style={styles.itemBlock}>
                  <Text style={styles.bold}>{exp.company}</Text>
                  {sub ? <Text style={styles.subtitle}>{sub}</Text> : null}
                  {exp.description ? <Text style={styles.body}>{exp.description}</Text> : null}
                  <BulletList items={exp.bullets} styles={styles} />
                </View>
              );
            })}
            <Divider styles={styles} />
          </>
        )}

        {/* Education */}
        {visibleEdu.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>教育背景</Text>
            {visibleEdu.map((edu) => {
              const dateStr = [edu.startDate, edu.endDate].filter(Boolean).join(' — ');
              return (
                <View key={edu.id} style={styles.itemBlock}>
                  <Text><Text style={styles.bold}>{edu.school}</Text>{dateStr ? `  |  ${dateStr}` : ''}</Text>
                  {(edu.degree || edu.field) ? <Text style={styles.subtitle}> {[edu.degree, edu.field].filter(Boolean).join(' · ')}</Text> : null}
                  {edu.gpa ? <Text style={styles.tag}>GPA: {edu.gpa}</Text> : null}
                  {edu.courses?.length > 0 ? <Text style={styles.tag}>课程：{edu.courses.join('、')}</Text> : null}
                  <BulletList items={edu.bullets} styles={styles} />
                </View>
              );
            })}
            <Divider styles={styles} />
          </>
        )}

        {/* Certifications */}
        {visibleCerts.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>证书与荣誉</Text>
            {visibleCerts.map((cert) => (
              <View key={cert.id} style={styles.certItem}>
                <Text>
                  <Text style={styles.bold}>{cert.name}</Text>
                  {cert.issuer ? <Text> — {cert.issuer}</Text> : null}
                  {cert.date ? <Text style={styles.tag}> ({cert.date})</Text> : null}
                  <Text style={styles.tag}> [{cert.category === 'certificate' ? '证书' : '荣誉'}]</Text>
                </Text>
              </View>
            ))}
            <Divider styles={styles} />
          </>
        )}

        {/* Skills */}
        {visibleSkills.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>技能</Text>
            <Text style={styles.body}>
              {(() => {
                const grouped = visibleSkills.reduce((acc, s) => {
                  const cat = s.category || '其他';
                  if (!acc[cat]) acc[cat] = [];
                  acc[cat].push(s.name);
                  return acc;
                }, {} as Record<string, string[]>);
                const cats = Object.keys(grouped);
                if (cats.length <= 1) return Object.values(grouped)[0].join('、');
                return cats.map(c => `${c}：${grouped[c].join('、')}`).join('  |  ');
              })()}
            </Text>
            <Divider styles={styles} />
          </>
        )}

        {/* Projects */}
        {visibleProj.length > 0 && (
          <>
            <Text style={styles.sectionTitle}>项目经历</Text>
            {visibleProj.map((proj) => (
              <View key={proj.id} style={styles.itemBlock}>
                <Text>
                  <Text style={styles.bold}>{proj.name}</Text>
                  {proj.technologies.length > 0 ? <Text style={styles.subtitle}> — {proj.technologies.join('、')}</Text> : null}
                </Text>
                {proj.description ? <Text style={styles.body}>{proj.description}</Text> : null}
                <BulletList items={proj.bullets} styles={styles} />
              </View>
            ))}
            <Divider styles={styles} />
          </>
        )}

        {/* Self Assessment */}
        {selfAssessment ? (
          <>
            <Text style={styles.sectionTitle}>自我评价</Text>
            <Text style={styles.body}>{selfAssessment}</Text>
            <Divider styles={styles} />
          </>
        ) : null}

        {/* Hobbies */}
        {hobbies ? (
          <>
            <Text style={styles.sectionTitle}>兴趣爱好</Text>
            <Text style={{ ...styles.body, color: '#555' }}>{hobbies}</Text>
          </>
        ) : null}
      </Page>
    </Document>
  );
}

export default MinimalPDFDocument;
