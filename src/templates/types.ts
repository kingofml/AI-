import type { ResumeData, TemplateCustomization, TemplateMeta } from '@/types/resume';

// 每个模板模块导出的接口
export interface TemplateModule {
  meta: TemplateMeta;
  WebPreview: React.ComponentType<{
    data: ResumeData;
    customization: TemplateCustomization;
  }>;
  PDFDocument: React.ComponentType<{
    data: ResumeData;
    customization: TemplateCustomization;
  }>;
}

export type { ResumeData, TemplateCustomization, TemplateMeta };
