'use client';

import { useState } from 'react';
import { useResumeStore } from '@/store/resume-store';
import { Wrench, Plus, Trash2 } from 'lucide-react';
import AIButton from '@/components/ai/AIButton';
import AIResultPanel from '@/components/ai/AIResultPanel';

export default function SkillsForm() {
  const skills = useResumeStore((s) => s.resume.skills);
  const addSkill = useResumeStore((s) => s.addSkill);
  const updateSkill = useResumeStore((s) => s.updateSkill);
  const removeSkill = useResumeStore((s) => s.removeSkill);
  const title = useResumeStore((s) => s.resume.personalInfo.title);
  const experiences = useResumeStore((s) => s.resume.experiences);

  const [bulkInput, setBulkInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generated, setGenerated] = useState<{ name: string; category: string }[] | null>(null);

  const canGenerate = !!(title || experiences.some((e) => e.company || e.position));

  const handleBulkAdd = () => {
    if (!bulkInput.trim()) return;
    const names = bulkInput
      .split(/[,，、\n]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    names.forEach((name) => {
      const store = useResumeStore.getState();
      const exists = store.resume.skills.some(
        (s) => s.name.toLowerCase() === name.toLowerCase()
      );
      if (!exists) {
        store.addSkill();
        const newSkills = useResumeStore.getState().resume.skills;
        const lastAdded = newSkills[newSkills.length - 1];
        store.updateSkill(lastAdded.id, { name });
      }
    });

    setBulkInput('');
  };

  const handleGenerateSkills = async () => {
    setError(null);
    setGenerated(null);
    setLoading(true);

    try {
      const res = await fetch('/api/ai/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title,
          experiences: experiences.map((e) => ({
            company: e.company,
            position: e.position,
            description: e.description,
          })),
          existingSkills: skills.map((s) => ({ name: s.name })),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '请求失败');
      setGenerated(data.skills);
    } catch (err) {
      setError(err instanceof Error ? err.message : '推荐技能失败');
    } finally {
      setLoading(false);
    }
  };

  const handleAccept = () => {
    if (!generated) return;
    const store = useResumeStore.getState();
    generated.forEach((skill) => {
      const exists = store.resume.skills.some(
        (s) => s.name.toLowerCase() === skill.name.toLowerCase()
      );
      if (!exists) {
        store.addSkill();
        const newSkills = useResumeStore.getState().resume.skills;
        const lastAdded = newSkills[newSkills.length - 1];
        store.updateSkill(lastAdded.id, { name: skill.name, category: skill.category });
      }
    });
    setGenerated(null);
  };

  const handleCancel = () => {
    setGenerated(null);
    setError(null);
  };

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Wrench size={18} className="text-blue-600" />
          <h2 className="font-semibold text-gray-900">技能</h2>
        </div>
        <div className="flex items-center gap-1">
          <AIButton
            onClick={handleGenerateSkills}
            loading={loading}
            disabled={!canGenerate}
            disabledTooltip="请先填写职位和工作经历"
            label="AI 推荐"
          />
          <button
            onClick={addSkill}
            className="flex items-center gap-1 px-2.5 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          >
            <Plus size={14} />
            <span>添加</span>
          </button>
        </div>
      </div>

      {/* Bulk input */}
      <div className="mb-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={bulkInput}
            onChange={(e) => setBulkInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                handleBulkAdd();
              }
            }}
            placeholder="快速添加：用逗号分隔多个技能并按回车..."
            className="flex-1 px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
          />
          <button
            onClick={handleBulkAdd}
            className="px-3 py-1.5 text-xs text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors shrink-0"
          >
            批量添加
          </button>
        </div>
      </div>

      {/* Skills list */}
      <div className="space-y-1.5">
        {skills.map((skill) => (
          <div key={skill.id} className="flex items-center gap-2">
            <input
              type="text"
              value={skill.name}
              onChange={(e) =>
                updateSkill(skill.id, { name: e.target.value })
              }
              placeholder="React"
              className="flex-1 px-2.5 py-1.5 text-sm border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-400 focus:border-blue-400 outline-none"
            />
            <input
              type="text"
              value={skill.category}
              onChange={(e) =>
                updateSkill(skill.id, { category: e.target.value })
              }
              placeholder="分类"
              className="w-24 px-2.5 py-1.5 text-sm border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-400 focus:border-blue-400 outline-none"
            />
            <select
              value={skill.level}
              onChange={(e) =>
                updateSkill(skill.id, { level: e.target.value })
              }
              className="w-20 px-2 py-1.5 text-xs border border-gray-200 rounded-lg focus:ring-1 focus:ring-blue-400 focus:border-blue-400 outline-none text-gray-500"
            >
              <option value="">级别</option>
              <option value="精通">精通</option>
              <option value="熟练">熟练</option>
              <option value="了解">了解</option>
            </select>
            <button
              onClick={() => removeSkill(skill.id)}
              className="text-gray-400 hover:text-red-500 transition-colors shrink-0"
            >
              <Trash2 size={14} />
            </button>
          </div>
        ))}
      </div>

      {skills.length === 0 && (
        <p className="text-sm text-gray-400 text-center py-4">
          还没有技能，点击"添加"或使用批量输入
        </p>
      )}

      {error && (
        <div className="mt-3 p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
          {error}
          <button onClick={handleCancel} className="ml-2 underline hover:no-underline">
            关闭
          </button>
        </div>
      )}

      {generated && (
        <AIResultPanel
          title={`AI 推荐了 ${generated.length} 个技能`}
          content={
            <div className="flex flex-wrap gap-1.5">
              {generated.map((skill, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-blue-100 text-blue-700 rounded-full"
                >
                  {skill.name}
                  <span className="text-[10px] text-blue-400">({skill.category})</span>
                </span>
              ))}
            </div>
          }
          onAccept={handleAccept}
          onRetry={handleGenerateSkills}
          onCancel={handleCancel}
          acceptLabel="添加到技能列表"
          loading={loading}
        />
      )}
    </section>
  );
}
