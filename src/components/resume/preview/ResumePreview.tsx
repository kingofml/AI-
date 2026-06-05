'use client';

import { useEffect, useState } from 'react';
import { useResumeStore } from '@/store/resume-store';
import { getTemplate } from '@/templates/registry';
import { cn } from '@/lib/utils/cn';

export default function ResumePreview() {
  const resume = useResumeStore((s) => s.resume);
  const templateId = useResumeStore((s) => s.templateId);
  const customization = useResumeStore((s) => s.customization);

  const template = getTemplate(templateId);
  const [scale, setScale] = useState(0.9);

  useEffect(() => {
    const calcScale = () => {
      // A4 宽度 210mm ≈ 794px at 96dpi
      const a4Width = 794;
      const container = document.getElementById('preview-wrapper');
      if (!container) { setScale(0.9); return; }
      const w = container.clientWidth - 32; // 16px padding on each side
      setScale(Math.min(0.95, w / a4Width));
    };
    calcScale();
    window.addEventListener('resize', calcScale);
    return () => window.removeEventListener('resize', calcScale);
  }, []);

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
      <div id="preview-wrapper" className="flex items-start justify-center w-full max-w-[850px] px-4">
        <div className="origin-top" style={{ transform: `scale(${scale})` }}>
          <PreviewComponent data={resume} customization={customization} />
        </div>
      </div>
    </div>
  );
}
