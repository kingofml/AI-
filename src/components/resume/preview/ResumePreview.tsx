'use client';

import { useEffect, useState, useRef } from 'react';
import { useResumeStore } from '@/store/resume-store';
import { getTemplate } from '@/templates/registry';

export default function ResumePreview() {
  const resume = useResumeStore((s) => s.resume);
  const templateId = useResumeStore((s) => s.templateId);
  const customization = useResumeStore((s) => s.customization);

  const template = getTemplate(templateId);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.9);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const calcScale = () => {
      const el = wrapperRef.current;
      if (!el) { setScale(0.9); return; }
      const w = el.clientWidth - 32;
      setScale(Math.min(0.95, Math.max(0.35, w / 794)));
    };
    // Delay first calc so DOM is painted
    requestAnimationFrame(calcScale);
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
      <div
        ref={wrapperRef}
        className="flex items-start justify-center w-full px-4"
        style={{ minWidth: 300 }}
      >
        <div
          className="origin-top"
          style={{
            transform: `scale(${scale})`,
            opacity: mounted ? 1 : 0,
            transition: 'opacity 0.15s',
          }}
        >
          <PreviewComponent data={resume} customization={customization} />
        </div>
      </div>
    </div>
  );
}
