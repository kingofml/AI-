'use client';

import { useResumeStore } from '@/store/resume-store';
import { ClipboardCheck } from 'lucide-react';

export default function SelfAssessmentForm() {
  const selfAssessment = useResumeStore((s) => s.resume.selfAssessment);
  const updateSelfAssessment = useResumeStore((s) => s.updateSelfAssessment);

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-3">
        <ClipboardCheck size={18} className="text-blue-600" />
        <h2 className="font-semibold text-gray-900">自我测评</h2>
      </div>
      <textarea
        value={selfAssessment}
        onChange={(e) => updateSelfAssessment(e.target.value)}
        rows={4}
        placeholder="描述你的性格特点、工作风格、核心竞争力、职业素养等..."
        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none transition-shadow"
      />
      <p className="text-[10px] text-gray-400 mt-1">
        例如：责任心强、善于沟通、有团队协作精神、抗压能力强
      </p>
    </section>
  );
}
