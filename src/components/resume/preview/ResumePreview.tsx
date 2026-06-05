'use client';

import { useResumeStore } from '@/store/resume-store';
import { getTemplate } from '@/templates/registry';
import { cn } from '@/lib/utils/cn';

export default function ResumePreview() {
  const resume = useResumeStore((s) => s.resume);
  const templateId = useResumeStore((s) => s.templateId);
  const customization = useResumeStore((s) => s.customization);

  const template = getTemplate(templateId);

  if (!template) {
    return (
      <div className="flex items-center justify-center w-full h-full text-gray-400">
        未找到模板: {templateId}
      </div>
    );
  }

  const PreviewComponent = template.WebPreview;

  return (
    <div className="flex items-start justify-center w-full py-4">
      <div
        className="origin-top transition-transform"
        style={{
          transform: 'scale(0.90)',
        }}
      >
        <PreviewComponent data={resume} customization={customization} />
      </div>
    </div>
  );
}
