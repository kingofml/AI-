'use client';

import { useState } from 'react';
import { useResumeStore } from '@/store/resume-store';
import { FileText } from 'lucide-react';
import AIButton from '@/components/ai/AIButton';
import AIResultPanel from '@/components/ai/AIResultPanel';

export default function SummaryForm() {
  const content = useResumeStore((s) => s.resume.summary.content);
  const updateSummary = useResumeStore((s) => s.updateSummary);
  const title = useResumeStore((s) => s.resume.personalInfo.title);
  const experiences = useResumeStore((s) => s.resume.experiences);
  const skills = useResumeStore((s) => s.resume.skills);
  const selfAssessment = useResumeStore((s) => s.resume.selfAssessment);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generated, setGenerated] = useState<string | null>(null);

  const canGenerate = !!(title || experiences.some((e) => e.company || e.position));

  const handleGenerate = async () => {
    setError(null);
    setGenerated(null);
    setLoading(true);

    try {
      const res = await fetch('/api/ai/summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          experiences: experiences.map((e) => ({
            company: e.company,
            position: e.position,
            bullets: e.bullets,
          })),
          skills: skills.map((s) => ({ name: s.name })),
          selfAssessment,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '请求失败');
      setGenerated(data.content);
    } catch (err) {
      setError(err instanceof Error ? err.message : '生成失败');
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = () => {
    if (generated) {
      updateSummary(generated);
      setGenerated(null);
    }
  };

  const handleCancel = () => {
    setGenerated(null);
    setError(null);
  };

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <FileText size={18} className="text-blue-600" />
          <h2 className="font-semibold text-gray-900">职业摘要</h2>
        </div>
        <AIButton
          onClick={handleGenerate}
          loading={loading}
          disabled={!canGenerate}
          disabledTooltip="请先填写职位和工作经历"
          label="AI 生成"
        />
      </div>

      <div>
        <textarea
          value={content}
          onChange={(e) => updateSummary(e.target.value)}
          rows={3}
          placeholder="简短的职业摘要，突出你的核心竞争力和职业目标..."
          className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none transition-shadow"
        />
        <p className="text-[10px] text-gray-400 mt-1">
          2-4 句话概括你的专业背景、核心成就和职业目标
        </p>
      </div>

      {error && (
        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
          {error}
          <button
            onClick={handleCancel}
            className="ml-2 underline hover:no-underline"
          >
            关闭
          </button>
        </div>
      )}

      {generated && (
        <AIResultPanel
          title="AI 生成的摘要"
          content={<p className="leading-relaxed whitespace-pre-line">{generated}</p>}
          onAccept={handleAccept}
          onRetry={handleGenerate}
          onCancel={handleCancel}
          acceptLabel="使用此摘要"
          loading={loading}
        />
      )}
    </section>
  );
}
