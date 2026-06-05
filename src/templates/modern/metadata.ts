import type { TemplateModule } from '../types';
import { ModernPreview } from './WebPreview';
import ModernPDFDocument from './PDFDocument';

export const modern: TemplateModule = {
  meta: {
    id: 'modern',
    name: '现代专业风',
    description: '清新现代的双栏布局，左侧彩色边栏展示联系方式和技能',
    thumbnail: '/template-thumbnails/modern.png',
    supportedSections: [
      'personalInfo',
      'summary',
      'experience',
      'education',
      'skills',
      'projects',
      'certifications',
      'selfAssessment',
      'hobbies',
    ],
    defaultCustomization: {
      primaryColor: '#2563EB',
      fontFamily: 'inter',
      fontSize: 'medium',
      showPhoto: false,
      sectionSpacing: 'normal',
    },
  },
  WebPreview: ModernPreview,
  PDFDocument: ModernPDFDocument,
};
