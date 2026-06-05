'use client';

import { useState } from 'react';
import { useResumeStore } from '@/store/resume-store';
import { Award, Plus, Trash2, GripVertical } from 'lucide-react';
import { requiredCheck, ValidationErrors, setFieldError } from '@/lib/utils/validation';

export default function CertificationsForm() {
  const certifications = useResumeStore((s) => s.resume.certifications);
  const addCertification = useResumeStore((s) => s.addCertification);
  const updateCertification = useResumeStore((s) => s.updateCertification);
  const removeCertification = useResumeStore((s) => s.removeCertification);
  const reorderCertifications = useResumeStore((s) => s.reorderCertifications);

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [dragIdx, setDragIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);

  const handleBlur = (certId: string, field: string, value: string) => {
    if (field === 'name') setFieldError(`${certId}.${field}`, requiredCheck(value, '证书/荣誉名称'), setErrors);
  };

  const handleDragStart = (idx: number) => setDragIdx(idx);
  const handleDragOver = (e: React.DragEvent, idx: number) => { e.preventDefault(); if (dragIdx !== null && dragIdx !== idx) setDragOverIdx(idx); };
  const handleDragLeave = () => setDragOverIdx(null);
  const handleDrop = (idx: number) => {
    if (dragIdx === null || dragIdx === idx) { setDragIdx(null); setDragOverIdx(null); return; }
    const ids = certifications.map((c) => c.id);
    const [moved] = ids.splice(dragIdx, 1);
    ids.splice(idx, 0, moved);
    reorderCertifications(ids);
    setDragIdx(null); setDragOverIdx(null);
  };
  const handleDragEnd = () => { setDragIdx(null); setDragOverIdx(null); };

  const inputCls = (certId: string, field: string) =>
    `w-full px-2.5 py-1.5 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none ${errors[`${certId}.${field}`] ? 'border-red-400 bg-red-50/30' : 'border-gray-300'}`;

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2"><Award size={18} className="text-blue-600" /><h2 className="font-semibold text-gray-900">证书与荣誉</h2></div>
        <button onClick={addCertification} className="flex items-center gap-1 px-2.5 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"><Plus size={14} /><span>添加</span></button>
      </div>

      {certifications.map((cert, index) => (
        <div key={cert.id}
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
              <span className="text-xs font-medium text-gray-400">{cert.category === 'certificate' ? '证书' : '荣誉'} {index + 1}</span>
            </div>
            <button onClick={() => removeCertification(cert.id)} className="text-gray-400 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">名称</label>
              <input type="text" value={cert.name} onChange={(e) => updateCertification(cert.id, { name: e.target.value })}
                onBlur={(e) => handleBlur(cert.id, 'name', e.target.value)} placeholder="AWS Solutions Architect Professional" className={inputCls(cert.id, 'name')} />
              {errors[`${cert.id}.name`] && <p className="text-[10px] text-red-500 mt-0.5">{errors[`${cert.id}.name`]}</p>}
            </div>
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">颁发机构</label>
              <input type="text" value={cert.issuer} onChange={(e) => updateCertification(cert.id, { issuer: e.target.value })} placeholder="Amazon Web Services" className={inputCls(cert.id, 'issuer')} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 mt-2">
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">获得日期</label>
              <input type="text" value={cert.date} onChange={(e) => updateCertification(cert.id, { date: e.target.value })} placeholder="2024年6月" className={inputCls(cert.id, 'date')} />
            </div>
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">类别</label>
              <select value={cert.category} onChange={(e) => updateCertification(cert.id, { category: e.target.value as 'certificate' | 'award' })}
                className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none">
                <option value="certificate">证书</option><option value="award">荣誉</option>
              </select>
            </div>
          </div>
        </div>
      ))}

      {certifications.length === 0 && <p className="text-sm text-gray-400 text-center py-4">还没有证书或荣誉，点击"添加"添加一个</p>}
    </section>
  );
}
