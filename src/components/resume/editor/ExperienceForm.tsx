'use client';

import { useState } from 'react';
import { useResumeStore } from '@/store/resume-store';
import { Briefcase, Plus, Trash2, GripVertical } from 'lucide-react';
import AIButton from '@/components/ai/AIButton';
import AIResultPanel from '@/components/ai/AIResultPanel';
import { requiredCheck, dateRangeCheck, ValidationErrors, setFieldError } from '@/lib/utils/validation';

export default function ExperienceForm() {
  const experiences = useResumeStore((s) => s.resume.experiences);
  const addExperience = useResumeStore((s) => s.addExperience);
  const updateExperience = useResumeStore((s) => s.updateExperience);
  const removeExperience = useResumeStore((s) => s.removeExperience);
  const reorderExperiences = useResumeStore((s) => s.reorderExperiences);

  const [optimizingId, setOptimizingId] = useState<string | null>(null);
  const [optimized, setOptimized] = useState<{ expId: string; bullets: string[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

  const handleBlur = (expId: string, field: string, value: string) => {
    let error = '';
    if (field === 'company') error = requiredCheck(value, '公司名称');
    else if (field === 'position') error = requiredCheck(value, '职位');
    setFieldError(`${expId}.${field}`, error, setErrors);
  };

  const handleDateBlur = (expId: string) => {
    const exp = experiences.find((e) => e.id === expId);
    if (!exp) return;
    const error = dateRangeCheck(exp.startDate, exp.endDate);
    setFieldError(`${expId}.dates`, error, setErrors);
  };

  const handleOptimizeBullets = async (expId: string) => {
    const exp = experiences.find((e) => e.id === expId);
    if (!exp) return;
    setError(null); setOptimized(null); setOptimizingId(expId);
    try {
      const res = await fetch('/api/ai/bullets', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ company: exp.company, position: exp.position, bullets: exp.bullets }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '请求失败');
      setOptimized({ expId, bullets: data.bullets });
    } catch (err) {
      setError(err instanceof Error ? err.message : '优化要点失败');
    } finally { setOptimizingId(null); }
  };

  const handleDragStart = (idx: number) => { setDragIdx(idx); };
  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    if (dragIdx !== null && dragIdx !== idx) setDragOverIdx(idx);
  };
  const handleDragLeave = () => { setDragOverIdx(null); };
  const handleDrop = (idx: number) => {
    if (dragIdx === null || dragIdx === idx) { setDragIdx(null); setDragOverIdx(null); return; }
    const ids = experiences.map((e) => e.id);
    const [moved] = ids.splice(dragIdx, 1);
    ids.splice(idx, 0, moved);
    reorderExperiences(ids);
    setDragIdx(null); setDragOverIdx(null);
  };
  const handleDragEnd = () => { setDragIdx(null); setDragOverIdx(null); };

  const handleAcceptBullets = (expId: string) => {
    if (!optimized || optimized.expId !== expId) return;
    updateExperience(expId, { bullets: optimized.bullets });
    setOptimized(null);
  };

  const inputCls = (expId: string, field: string) =>
    `w-full px-2.5 py-1.5 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none ${errors[`${expId}.${field}`] ? 'border-red-400 bg-red-50/30' : 'border-gray-300'}`;

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Briefcase size={18} className="text-blue-600" />
          <h2 className="font-semibold text-gray-900">工作经历</h2>
        </div>
        <button onClick={addExperience} className="flex items-center gap-1 px-2.5 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
          <Plus size={14} /><span>添加</span>
        </button>
      </div>

      {experiences.map((exp, index) => (
        <div key={exp.id}
          onDragOver={(e) => handleDragOver(e, index)}
          onDragLeave={handleDragLeave}
          onDrop={() => handleDrop(index)}
          className={`mb-4 last:mb-0 border border-gray-100 rounded-lg p-3 transition-all ${dragIdx === index ? 'opacity-40' : ''} ${dragOverIdx === index ? 'border-blue-400 border-dashed bg-blue-50/50' : 'bg-gray-50/50'}`}
        >
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragEnd={handleDragEnd}
                className="cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500 transition-colors"
                title="拖拽排序"
              >
                <GripVertical size={14} />
              </span>
              <span className="text-xs font-medium text-gray-400">经历 {index + 1}</span>
            </div>
            <button onClick={() => removeExperience(exp.id)} className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">公司</label>
              <input type="text" value={exp.company} onChange={(e) => updateExperience(exp.id, { company: e.target.value })}
                onBlur={(e) => handleBlur(exp.id, 'company', e.target.value)} placeholder="字节跳动" className={inputCls(exp.id, 'company')} />
              {errors[`${exp.id}.company`] && <p className="text-[10px] text-red-500 mt-0.5">{errors[`${exp.id}.company`]}</p>}
            </div>
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">职位</label>
              <input type="text" value={exp.position} onChange={(e) => updateExperience(exp.id, { position: e.target.value })}
                onBlur={(e) => handleBlur(exp.id, 'position', e.target.value)} placeholder="高级前端工程师" className={inputCls(exp.id, 'position')} />
              {errors[`${exp.id}.position`] && <p className="text-[10px] text-red-500 mt-0.5">{errors[`${exp.id}.position`]}</p>}
            </div>
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">地点</label>
              <input type="text" value={exp.location} onChange={(e) => updateExperience(exp.id, { location: e.target.value })} placeholder="北京" className={inputCls(exp.id, 'location')} />
            </div>
            <div className="flex gap-2">
              <div className="flex-1">
                <label className="block text-[11px] text-gray-500 mb-0.5">开始</label>
                <input type="text" value={exp.startDate} onChange={(e) => updateExperience(exp.id, { startDate: e.target.value })}
                  onBlur={() => handleDateBlur(exp.id)} placeholder="2020年6月" className={inputCls(exp.id, 'startDate')} />
              </div>
              <div className="flex-1">
                <label className="block text-[11px] text-gray-500 mb-0.5">结束</label>
                <input type="text" value={exp.endDate} onChange={(e) => updateExperience(exp.id, { endDate: e.target.value })}
                  onBlur={() => handleDateBlur(exp.id)} disabled={exp.current} placeholder="至今"
                  className={`w-full px-2.5 py-1.5 text-sm border rounded-lg outline-none disabled:bg-gray-100 disabled:text-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors[`${exp.id}.dates`] ? 'border-red-400 bg-red-50/30' : 'border-gray-300'}`} />
              </div>
            </div>
          </div>
          {errors[`${exp.id}.dates`] && <p className="text-[10px] text-red-500 mt-1">{errors[`${exp.id}.dates`]}</p>}

          <div className="mt-2 flex items-center gap-2">
            <input type="checkbox" id={`current-${exp.id}`} checked={exp.current}
              onChange={(e) => updateExperience(exp.id, { current: e.target.checked, endDate: e.target.checked ? '至今' : '' })}
              className="rounded border-gray-300" />
            <label htmlFor={`current-${exp.id}`} className="text-xs text-gray-500">我目前在此工作</label>
          </div>

          <div className="mt-2">
            <label className="block text-[11px] text-gray-500 mb-0.5">工作描述</label>
            <textarea value={exp.description} onChange={(e) => updateExperience(exp.id, { description: e.target.value })}
              rows={2} placeholder="可选：一段简短的描述"
              className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none" />
          </div>

          <div className="mt-2">
            <div className="flex items-center justify-between mb-1">
              <label className="text-[11px] text-gray-500">要点</label>
              <AIButton onClick={() => handleOptimizeBullets(exp.id)} loading={optimizingId === exp.id}
                disabled={exp.bullets.filter(Boolean).length === 0} disabledTooltip="请先填写至少一个要点" label="AI 优化" />
            </div>
            {exp.bullets.map((bullet, bi) => (
              <div key={bi} className="flex gap-1.5 mb-1">
                <span className="text-gray-300 mt-1.5 shrink-0">•</span>
                <input type="text" value={bullet}
                  onChange={(e) => { const newBullets = [...exp.bullets]; newBullets[bi] = e.target.value; if (bi === exp.bullets.length - 1 && e.target.value) newBullets.push(''); updateExperience(exp.id, { bullets: newBullets }); }}
                  onKeyDown={(e) => { if (e.key === 'Backspace' && !bullet && exp.bullets.length > 1) updateExperience(exp.id, { bullets: exp.bullets.filter((_, i) => i !== bi) }) }}
                  placeholder="描述你的职责和成就..." className="w-full px-2.5 py-1 text-sm border border-gray-200 rounded focus:ring-1 focus:ring-blue-400 focus:border-blue-400 outline-none" />
              </div>
            ))}
          </div>

          {optimized && optimized.expId === exp.id && (
            <AIResultPanel title="AI 优化后的要点"
              content={<ul className="space-y-1">{optimized.bullets.map((bullet, i) => (<li key={i} className="flex gap-1.5 text-[11px]"><span className="text-blue-500 mt-0.5 shrink-0">•</span><span>{bullet}</span></li>))}</ul>}
              onAccept={() => handleAcceptBullets(exp.id)} onRetry={() => handleOptimizeBullets(exp.id)} onCancel={() => { setOptimized(null); setError(null); }}
              acceptLabel="使用优化版本" loading={optimizingId === exp.id} />
          )}

          {error && (
            <div className="mt-2 p-2 bg-red-50 border border-red-200 rounded-lg text-xs text-red-700">
              {error} <button onClick={() => { setError(null); setOptimized(null); }} className="ml-2 underline hover:no-underline">关闭</button>
            </div>
          )}
        </div>
      ))}

      {experiences.length === 0 && <p className="text-sm text-gray-400 text-center py-4">还没有工作经历，点击"添加"添加一条</p>}
    </section>
  );
}
