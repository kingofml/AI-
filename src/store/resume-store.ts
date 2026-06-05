import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  ResumeData,
  PersonalInfo,
  Experience,
  Education,
  Skill,
  Project,
  Certification,
  TemplateCustomization,
} from '@/types/resume';
import {
  DEFAULT_RESUME_DATA,
  DEFAULT_CUSTOMIZATION,
  createEmptyExperience,
  createEmptyEducation,
  createEmptyProject,
  createEmptySkill,
  createEmptyCertification,
} from '@/types/resume';

interface ResumeStore {
  // ─── 状态 ───
  resume: ResumeData;
  templateId: string;
  customization: TemplateCustomization;

  // ─── PersonalInfo actions ───
  updatePersonalInfo: (data: Partial<PersonalInfo>) => void;

  // ─── Summary actions ───
  updateSummary: (content: string) => void;

  // ─── Experience actions ───
  addExperience: () => void;
  updateExperience: (id: string, data: Partial<Experience>) => void;
  removeExperience: (id: string) => void;
  reorderExperiences: (ids: string[]) => void;

  // ─── Education actions ───
  addEducation: () => void;
  updateEducation: (id: string, data: Partial<Education>) => void;
  removeEducation: (id: string) => void;
  reorderEducation: (ids: string[]) => void;

  // ─── Skills actions ───
  addSkill: () => void;
  updateSkill: (id: string, data: Partial<Skill>) => void;
  removeSkill: (id: string) => void;
  setSkills: (skills: Skill[]) => void;

  // ─── Project actions ───
  addProject: () => void;
  updateProject: (id: string, data: Partial<Project>) => void;
  removeProject: (id: string) => void;
  reorderProjects: (ids: string[]) => void;

  // ─── Certification actions ───
  addCertification: () => void;
  updateCertification: (id: string, data: Partial<Certification>) => void;
  removeCertification: (id: string) => void;
  reorderCertifications: (ids: string[]) => void;

  // ─── SelfAssessment & Hobbies ───
  updateSelfAssessment: (content: string) => void;
  updateHobbies: (content: string) => void;

  // ─── 模板 / 自定义 ───
  setTemplate: (templateId: string) => void;
  updateCustomization: (customization: Partial<TemplateCustomization>) => void;

  // ─── 批量操作 ───
  setResume: (resume: ResumeData) => void;
  resetResume: () => void;
}

export const useResumeStore = create<ResumeStore>()(
  persist(
    (set) => ({
      // ─── 初始状态 ───
      resume: { ...DEFAULT_RESUME_DATA },
      templateId: 'modern',
      customization: { ...DEFAULT_CUSTOMIZATION },

      // ─── PersonalInfo ───
      updatePersonalInfo: (data) =>
        set((state) => ({
          resume: {
            ...state.resume,
            personalInfo: { ...state.resume.personalInfo, ...data },
          },
        })),

      // ─── Summary ───
      updateSummary: (content) =>
        set((state) => ({
          resume: {
            ...state.resume,
            summary: { content },
          },
        })),

      // ─── Experience ───
      addExperience: () =>
        set((state) => {
          const newExp = createEmptyExperience();
          return {
            resume: {
              ...state.resume,
              experiences: [...state.resume.experiences, newExp],
            },
          };
        }),

      updateExperience: (id, data) =>
        set((state) => ({
          resume: {
            ...state.resume,
            experiences: state.resume.experiences.map((exp) =>
              exp.id === id ? { ...exp, ...data } : exp
            ),
          },
        })),

      removeExperience: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            experiences: state.resume.experiences.filter((exp) => exp.id !== id),
          },
        })),

      reorderExperiences: (ids) =>
        set((state) => {
          const map = new Map(state.resume.experiences.map((e) => [e.id, e]));
          return {
            resume: {
              ...state.resume,
              experiences: ids
                .map((id, index) => {
                  const exp = map.get(id);
                  return exp ? { ...exp, sortOrder: index } : null;
                })
                .filter(Boolean) as Experience[],
            },
          };
        }),

      // ─── Education ───
      addEducation: () =>
        set((state) => {
          const newEdu = createEmptyEducation();
          return {
            resume: {
              ...state.resume,
              education: [...state.resume.education, newEdu],
            },
          };
        }),

      updateEducation: (id, data) =>
        set((state) => ({
          resume: {
            ...state.resume,
            education: state.resume.education.map((edu) =>
              edu.id === id ? { ...edu, ...data } : edu
            ),
          },
        })),

      removeEducation: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            education: state.resume.education.filter((edu) => edu.id !== id),
          },
        })),

      reorderEducation: (ids) =>
        set((state) => {
          const map = new Map(state.resume.education.map((e) => [e.id, e]));
          return {
            resume: {
              ...state.resume,
              education: ids
                .map((id, index) => {
                  const edu = map.get(id);
                  return edu ? { ...edu, sortOrder: index } : null;
                })
                .filter(Boolean) as Education[],
            },
          };
        }),

      // ─── Skills ───
      addSkill: () =>
        set((state) => {
          const newSkill = createEmptySkill();
          return {
            resume: {
              ...state.resume,
              skills: [...state.resume.skills, newSkill],
            },
          };
        }),

      updateSkill: (id, data) =>
        set((state) => ({
          resume: {
            ...state.resume,
            skills: state.resume.skills.map((skill) =>
              skill.id === id ? { ...skill, ...data } : skill
            ),
          },
        })),

      removeSkill: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            skills: state.resume.skills.filter((skill) => skill.id !== id),
          },
        })),

      setSkills: (skills) =>
        set((state) => ({
          resume: {
            ...state.resume,
            skills,
          },
        })),

      // ─── Project ───
      addProject: () =>
        set((state) => {
          const newProject = createEmptyProject();
          return {
            resume: {
              ...state.resume,
              projects: [...state.resume.projects, newProject],
            },
          };
        }),

      updateProject: (id, data) =>
        set((state) => ({
          resume: {
            ...state.resume,
            projects: state.resume.projects.map((proj) =>
              proj.id === id ? { ...proj, ...data } : proj
            ),
          },
        })),

      removeProject: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            projects: state.resume.projects.filter((proj) => proj.id !== id),
          },
        })),

      reorderProjects: (ids) =>
        set((state) => {
          const map = new Map(state.resume.projects.map((p) => [p.id, p]));
          return {
            resume: {
              ...state.resume,
              projects: ids
                .map((id, index) => {
                  const proj = map.get(id);
                  return proj ? { ...proj, sortOrder: index } : null;
                })
                .filter(Boolean) as Project[],
            },
          };
        }),

      // ─── Certification ───
      addCertification: () =>
        set((state) => {
          const newCert = createEmptyCertification();
          return {
            resume: {
              ...state.resume,
              certifications: [...state.resume.certifications, newCert],
            },
          };
        }),

      updateCertification: (id, data) =>
        set((state) => ({
          resume: {
            ...state.resume,
            certifications: state.resume.certifications.map((cert) =>
              cert.id === id ? { ...cert, ...data } : cert
            ),
          },
        })),

      removeCertification: (id) =>
        set((state) => ({
          resume: {
            ...state.resume,
            certifications: state.resume.certifications.filter((cert) => cert.id !== id),
          },
        })),

      reorderCertifications: (ids) =>
        set((state) => {
          const map = new Map(state.resume.certifications.map((c) => [c.id, c]));
          return {
            resume: {
              ...state.resume,
              certifications: ids
                .map((id, index) => {
                  const cert = map.get(id);
                  return cert ? { ...cert, sortOrder: index } : null;
                })
                .filter(Boolean) as Certification[],
            },
          };
        }),

      // ─── SelfAssessment & Hobbies ───
      updateSelfAssessment: (content) =>
        set((state) => ({
          resume: { ...state.resume, selfAssessment: content },
        })),
      updateHobbies: (content) =>
        set((state) => ({
          resume: { ...state.resume, hobbies: content },
        })),

      // ─── Template / Customization ───
      setTemplate: (templateId) => set({ templateId }),

      updateCustomization: (customization) =>
        set((state) => ({
          customization: { ...state.customization, ...customization },
        })),

      // ─── Bulk ───
      setResume: (resume) => set({ resume }),
      resetResume: () =>
        set({
          resume: { ...DEFAULT_RESUME_DATA },
          templateId: 'modern',
          customization: { ...DEFAULT_CUSTOMIZATION },
        }),
    }),
    {
      name: 'resume-builder-store',
      // 兼容旧版本 localStorage 数据：补充新字段的默认值
      merge: (persisted, current) => {
        const stored = persisted as Partial<ResumeStore>;
        return {
          ...current,
          ...stored,
          resume: {
            ...current.resume,
            ...(stored.resume || {}),
            // 确保新数组字段始终有值
            projects: stored.resume?.projects ?? current.resume.projects,
            certifications: stored.resume?.certifications ?? current.resume.certifications,
          },
        };
      },
    }
  )
);
