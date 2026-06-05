// ─── 简历核心类型定义 ───

// 个人信息
export interface PersonalInfo {
  fullName: string;
  title: string; // e.g. "Senior Software Engineer"
  email: string;
  phone: string;
  location: string; // e.g. "San Francisco, CA"
  website: string;
  linkedin: string;
  github: string;
  photo: string; // base64 data URL of the photo
}

// 职业摘要
export interface Summary {
  content: string; // 2-4 sentence professional summary
}

// 工作经历
export interface Experience {
  id: string;
  sortOrder: number;
  company: string;
  position: string;
  location: string;
  startDate: string; // "Jan 2020"
  endDate: string; // "Present" or "Dec 2023"
  current: boolean;
  description: string; // optional paragraph summary
  bullets: string[]; // bullet points
}

// 教育背景
export interface Education {
  id: string;
  sortOrder: number;
  school: string;
  degree: string; // "Bachelor of Science"
  field: string; // "Computer Science"
  startDate: string;
  endDate: string;
  gpa: string;
  courses: string[]; // 专业课
  bullets: string[]; // 荣誉、活动等
}

// 技能
export interface Skill {
  id: string;
  name: string;
  category: string; // "Frontend", "Languages", "Tools"
  level: string; // "Expert", "Intermediate", or ""
}

// 项目经历
export interface Project {
  id: string;
  sortOrder: number;
  name: string;
  url: string;
  description: string;
  bullets: string[];
  technologies: string[];
}

// 证书与荣誉
export interface Certification {
  id: string;
  sortOrder: number;
  name: string;
  issuer: string;
  date: string;
  category: 'certificate' | 'award';
}

// ─── 简历主数据模型 ───

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: Summary;
  experiences: Experience[];
  education: Education[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
  selfAssessment: string; // 自我测评
  hobbies: string; // 兴趣爱好
}

// ─── 模板相关类型 ───

export type SectionId =
  | 'personalInfo'
  | 'summary'
  | 'experience'
  | 'education'
  | 'skills'
  | 'projects'
  | 'certifications'
  | 'selfAssessment'
  | 'hobbies';

export interface TemplateCustomization {
  primaryColor: string;
  fontFamily: 'inter' | 'lora' | 'merriweather' | 'roboto';
  fontSize: 'small' | 'medium' | 'large';
  showPhoto: boolean;
  sectionSpacing: 'compact' | 'normal' | 'spacious';
}

export interface TemplateMeta {
  id: string;
  name: string;
  description: string;
  thumbnail: string;
  supportedSections: SectionId[];
  defaultCustomization: TemplateCustomization;
}

// ─── 默认值 ───

export function createEmptyExperience(): Experience {
  return {
    id: crypto.randomUUID(),
    sortOrder: 0,
    company: '',
    position: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
    bullets: [''],
  };
}

export function createEmptyEducation(): Education {
  return {
    id: crypto.randomUUID(),
    sortOrder: 0,
    school: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    gpa: '',
    courses: [],
    bullets: [''],
  };
}

export function createEmptyProject(): Project {
  return {
    id: crypto.randomUUID(),
    sortOrder: 0,
    name: '',
    url: '',
    description: '',
    bullets: [''],
    technologies: [],
  };
}

export function createEmptyCertification(): Certification {
  return {
    id: crypto.randomUUID(),
    sortOrder: 0,
    name: '',
    issuer: '',
    date: '',
    category: 'certificate',
  };
}

export function createEmptySkill(): Skill {
  return {
    id: crypto.randomUUID(),
    name: '',
    category: '',
    level: '',
  };
}

export const DEFAULT_PERSONAL_INFO: PersonalInfo = {
  fullName: '',
  title: '',
  email: '',
  phone: '',
  location: '',
  website: '',
  linkedin: '',
  github: '',
  photo: '',
};

// 注意：DEFAULT_RESUME_DATA 不能包含 crypto.randomUUID() 调用，
// 否则 SSR hydration 会因服务端/客户端 ID 不一致而报错。
// 初始数据使用空数组，用户通过"添加"按钮创建条目。
export const DEFAULT_RESUME_DATA: ResumeData = {
  personalInfo: DEFAULT_PERSONAL_INFO,
  summary: { content: '' },
  experiences: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  selfAssessment: '',
  hobbies: '',
};

export const DEFAULT_CUSTOMIZATION: TemplateCustomization = {
  primaryColor: '#2563EB',
  fontFamily: 'inter',
  fontSize: 'medium',
  showPhoto: false,
  sectionSpacing: 'normal',
};
