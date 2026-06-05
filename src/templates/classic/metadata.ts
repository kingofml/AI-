import type { TemplateModule } from '../types';
import { ClassicPreview } from './WebPreview';
import ClassicPDFDocument from './PDFDocument';

export const classic: TemplateModule = {
  meta: {
    id: 'classic',
    name: '简约经典风',
    description: '单栏极简布局，ATS 友好，仅以主题色点缀标题',
    thumbnail: '/template-thumbnails/classic.png',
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
      primaryColor: '#1F2937',
      fontFamily: 'inter',
      fontSize: 'medium',
      showPhoto: false,
      sectionSpacing: 'normal',
    },
  },
  WebPreview: ClassicPreview,
  PDFDocument: ClassicPDFDocument,
};
