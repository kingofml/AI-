'use client';

import { useResumeStore } from '@/store/resume-store';
import { User, Camera, X } from 'lucide-react';
import { useRef, useState } from 'react';
import { emailCheck, phoneCheck, requiredCheck, urlCheck, ValidationErrors, setFieldError } from '@/lib/utils/validation';

export default function PersonalInfoForm() {
  const personalInfo = useResumeStore((s) => s.resume.personalInfo);
  const updatePersonalInfo = useResumeStore((s) => s.updatePersonalInfo);
  const updateCustomization = useResumeStore((s) => s.updateCustomization);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [errors, setErrors] = useState<ValidationErrors>({});

  const handleBlur = (field: string, value: string) => {
    let error = '';
    switch (field) {
      case 'fullName': error = requiredCheck(value, '姓名'); break;
      case 'email': error = emailCheck(value); break;
      case 'phone': error = phoneCheck(value); break;
      case 'website': error = urlCheck(value); break;
    }
    setFieldError(field, error, setErrors);
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) { alert('照片大小不能超过 2MB'); return; }
    const reader = new FileReader();
    reader.onload = () => {
      updatePersonalInfo({ photo: reader.result as string });
      updateCustomization({ showPhoto: true });
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    updatePersonalInfo({ photo: '' });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const inputCls = (field: string) =>
    `w-full px-3 py-1.5 text-sm border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow ${errors[field] ? 'border-red-400 bg-red-50/30' : 'border-gray-300'}`;

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-4">
        <User size={18} className="text-blue-600" />
        <h2 className="font-semibold text-gray-900">个人信息</h2>
      </div>

      <div className="mb-4 flex items-center gap-4">
        <div className="relative group">
          {personalInfo.photo ? (
            <div className="relative">
              <img src={personalInfo.photo} alt="照片" className="w-20 h-24 object-cover rounded-lg border border-gray-200" />
              <button onClick={handleRemovePhoto} className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors">
                <X size={12} />
              </button>
            </div>
          ) : (
            <button onClick={() => fileInputRef.current?.click()} className="w-20 h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center gap-1 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer">
              <Camera size={20} className="text-gray-400" />
              <span className="text-[10px] text-gray-400">照片</span>
            </button>
          )}
        </div>
        <div>
          <button type="button" onClick={() => fileInputRef.current?.click()} className="text-xs text-blue-600 hover:text-blue-700 hover:underline">
            {personalInfo.photo ? '更换照片' : '上传照片'}
          </button>
          <p className="text-[10px] text-gray-400 mt-1">支持 JPG/PNG，不超过 2MB</p>
        </div>
        <input ref={fileInputRef} type="file" accept="image/jpeg,image/png,image/webp" onChange={handlePhotoUpload} className="hidden" />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Field label="姓名" field="fullName" value={personalInfo.fullName} error={errors.fullName}
          onChange={(v) => updatePersonalInfo({ fullName: v })} onBlur={handleBlur} placeholder="张三" cls={inputCls} />
        <Field label="职位" field="title" value={personalInfo.title} error={errors.title}
          onChange={(v) => updatePersonalInfo({ title: v })} onBlur={handleBlur} placeholder="高级前端工程师" cls={inputCls} />
        <Field label="邮箱" field="email" value={personalInfo.email} error={errors.email}
          onChange={(v) => updatePersonalInfo({ email: v })} onBlur={handleBlur} placeholder="zhangsan@example.com" cls={inputCls} />
        <Field label="电话" field="phone" value={personalInfo.phone} error={errors.phone}
          onChange={(v) => updatePersonalInfo({ phone: v })} onBlur={handleBlur} placeholder="+86 138-0000-0000" cls={inputCls} />
        <Field label="所在地" field="location" value={personalInfo.location} error={errors.location}
          onChange={(v) => updatePersonalInfo({ location: v })} onBlur={handleBlur} placeholder="北京 · 中国" cls={inputCls} />
        <Field label="个人网站" field="website" value={personalInfo.website} error={errors.website}
          onChange={(v) => updatePersonalInfo({ website: v })} onBlur={handleBlur} placeholder="zhangsan.dev" cls={inputCls} />
        <Field label="领英" field="linkedin" value={personalInfo.linkedin} error={errors.linkedin}
          onChange={(v) => updatePersonalInfo({ linkedin: v })} onBlur={handleBlur} placeholder="linkedin.com/in/zhangsan" cls={inputCls} />
        <Field label="GitHub" field="github" value={personalInfo.github} error={errors.github}
          onChange={(v) => updatePersonalInfo({ github: v })} onBlur={handleBlur} placeholder="github.com/zhangsan" cls={inputCls} />
      </div>
    </section>
  );
}

// 复用的小组件
function Field({ label, field, value, error, onChange, onBlur, placeholder, cls }: {
  label: string; field: string; value: string; error?: string;
  onChange: (v: string) => void; onBlur: (f: string, v: string) => void;
  placeholder: string; cls: (f: string) => string;
}) {
  return (
    <div>
      <label className="block text-xs font-medium text-gray-500 mb-1">{label}</label>
      <input type="text" value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={(e) => onBlur(field, e.target.value)}
        placeholder={placeholder} className={cls(field)} />
      {error && <p className="text-[10px] text-red-500 mt-0.5">{error}</p>}
    </div>
  );
}
