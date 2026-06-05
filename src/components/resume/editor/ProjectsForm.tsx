'use client';

import { useState } from 'react';
import { useResumeStore } from '@/store/resume-store';
import { Folder, Plus, Trash2, GripVertical } from 'lucide-react';
import { requiredCheck, ValidationErrors, setFieldError } from '@/lib/utils/validation';

export default function ProjectsForm() {
  const projects = useResumeStore((s) => s.resume.projects);
  const addProject = useResumeStore((s) => s.addProject);
  const updateProject = useResumeStore((s) => s.updateProject);
  const removeProject = useResumeStore((s) => s.removeProject);
  const reorderProjects = useResumeStore((s) => s.reorderProjects);

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

  const handleBlur = (projId: string, field: string, value: string) => {
    if (field === 'name') setFieldError(`${projId}.${field}`, requiredCheck(value, '项目名称'), setErrors);
  };

  const handleDragStart = (idx: number) => setDragIdx(idx);
  const handleDragOver = (e: React.DragEvent, idx: number) => { e.preventDefault(); if (dragIdx !== null && dragIdx !== idx) setDragOverIdx(idx); };
  const handleDragLeave = () => setDragOverIdx(null);
  const handleDrop = (idx: number) => {
    if (dragIdx === null || dragIdx === idx) { setDragIdx(null); setDragOverIdx(null); return; }
    const ids = projects.map((p) => p.id);
    const [moved] = ids.splice(dragIdx, 1);
    ids.splice(idx, 0, moved);
    reorderProjects(ids);
    setDragIdx(null); setDragOverIdx(null);
  };
  const handleDragEnd = () => { setDragIdx(null); setDragOverIdx(null); };

  const inputCls = (projId: string, field: string) =>
    `w-full px-2.5 py-1.5 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none ${errors[`${projId}.${field}`] ? 'border-red-400 bg-red-50/30' : 'border-gray-300'}`;

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2"><Folder size={18} className="text-blue-600" /><h2 className="font-semibold text-gray-900">项目经历</h2></div>
        <button onClick={addProject} className="flex items-center gap-1 px-2.5 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Plus size={14} /><span>添加</span></button>
      </div>

      {projects.map((proj, index) => (
        <div key={proj.id}
          onDragOver={(e) => handleDragOver(e, index)}
          onDragLeave={handleDragLeave}
          onDrop={() => handleDrop(index)}
          className={`mb-4 last:mb-0 border border-gray-100 rounded-lg p-3 transition-all ${dragIdx === index ? 'opacity-40' : ''} ${dragOverIdx === index ? 'border-blue-400 border-dashed bg-blue-50/50' : 'bg-gray-50/50'}`}>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <span
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragEnd={handleDragEnd}
                className="cursor-grab active:cursor-grabbing text-gray-300 hover:text-gray-500 transition-colors" title="拖拽排序"><GripVertical size={14} /></span>
              <span className="text-xs font-medium text-gray-400">项目 {index + 1}</span>
            </div>
            <button onClick={() => removeProject(proj.id)} className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">项目名称</label>
              <input type="text" value={proj.name} onChange={(e) => updateProject(proj.id, { name: e.target.value })}
                onBlur={(e) => handleBlur(proj.id, 'name', e.target.value)} placeholder="AI 简历生成器" className={inputCls(proj.id, 'name')} />
              {errors[`${proj.id}.name`] && <p className="text-[10px] text-red-500 mt-0.5">{errors[`${proj.id}.name`]}</p>}
            </div>
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">链接</label>
              <input type="text" value={proj.url} onChange={(e) => updateProject(proj.id, { url: e.target.value })} placeholder="github.com/user/project" className={inputCls(proj.id, 'url')} />
            </div>
          </div>

          <div className="mt-2">
            <label className="block text-[11px] text-gray-500 mb-0.5">描述</label>
            <textarea value={proj.description} onChange={(e) => updateProject(proj.id, { description: e.target.value })}
              rows={2} placeholder="简要描述项目..." className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none" />
          </div>

          <div className="mt-2">
            <label className="block text-[11px] text-gray-500 mb-0.5">技术栈（逗号分隔）</label>
            <input type="text" value={proj.technologies.join(', ')}
              onChange={(e) => updateProject(proj.id, { technologies: e.target.value.split(/[,，]+/).map((s) => s.trim()).filter(Boolean) })}
              placeholder="React, TypeScript, Node.js" className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none" />
          </div>

          <div className="mt-2">
            <label className="block text-[11px] text-gray-500 mb-1">要点</label>
            {proj.bullets.map((bullet, bi) => (
              <div key={bi} className="flex gap-1.5 mb-1">
                <span className="text-gray-300 mt-1.5 shrink-0">•</span>
                <input type="text" value={bullet}
                  onChange={(e) => { const newBullets = [...proj.bullets]; newBullets[bi] = e.target.value; if (bi === proj.bullets.length - 1 && e.target.value) newBullets.push(''); updateProject(proj.id, { bullets: newBullets }); }}
                  onKeyDown={(e) => { if (e.key === 'Backspace' && !bullet && proj.bullets.length > 1) updateProject(proj.id, { bullets: proj.bullets.filter((_, i) => i !== bi) }) }}
                  placeholder="描述你在这个项目中的贡献..." className="w-full px-2.5 py-1 text-sm border border-gray-200 rounded focus:ring-1 focus:ring-blue-400 focus:border-blue-400 outline-none" />
              </div>
            ))}
          </div>
        </div>
      ))}

      {projects.length === 0 && <p className="text-sm text-gray-400 text-center py-4">还没有项目，点击"添加"添加一个</p>}
    </section>
  );
}
