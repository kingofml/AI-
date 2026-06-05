import type { TemplateModule } from '../types';
import { MinimalPreview } from './WebPreview';
import MinimalPDFDocument from './PDFDocument';

export const minimal: TemplateModule = {
  meta: {
    id: 'minimal',
    name: '极简履历风',
    description: '纯黑白单栏布局，零装饰，极致 ATS 友好',
    thumbnail: '/template-thumbnails/minimal.png',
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
      primaryColor: '#000000',
      fontFamily: 'inter',
      fontSize: 'medium',
      showPhoto: false,
      sectionSpacing: 'normal',
    },
  },
  WebPreview: MinimalPreview,
  PDFDocument: MinimalPDFDocument,
};
