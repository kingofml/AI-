'use client';

import { useResumeStore } from '@/store/resume-store';
import { User, Camera, X } from 'lucide-react';
import { useRef } from 'react';

export default function PersonalInfoForm() {
  const personalInfo = useResumeStore((s) => s.resume.personalInfo);
  const updatePersonalInfo = useResumeStore((s) => s.updatePersonalInfo);
  const updateCustomization = useResumeStore((s) => s.updateCustomization);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // 限制文件大小为 2MB
    if (file.size > 2 * 1024 * 1024) {
      alert('照片大小不能超过 2MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      updatePersonalInfo({ photo: reader.result as string });
      updateCustomization({ showPhoto: true }); // 上传照片后自动开启显示
    };
    reader.readAsDataURL(file);
  };

  const handleRemovePhoto = () => {
    updatePersonalInfo({ photo: '' });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-4">
        <User size={18} className="text-blue-600" />
        <h2 className="font-semibold text-gray-900">个人信息</h2>
      </div>

      {/* 照片上传 */}
      <div className="mb-4 flex items-center gap-4">
        <div className="relative group">
          {personalInfo.photo ? (
            <div className="relative">
              <img
                src={personalInfo.photo}
                alt="照片"
                className="w-20 h-24 object-cover rounded-lg border border-gray-200"
              />
              <button
                onClick={handleRemovePhoto}
                className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
              >
                <X size={12} />
              </button>
            </div>
          ) : (
            <button
              onClick={() => fileInputRef.current?.click()}
              className="w-20 h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center gap-1 hover:border-blue-400 hover:bg-blue-50 transition-colors cursor-pointer"
            >
              <Camera size={20} className="text-gray-400" />
              <span className="text-[10px] text-gray-400">照片</span>
            </button>
          )}
        </div>
        <div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="text-xs text-blue-600 hover:text-blue-700 hover:underline"
          >
            {personalInfo.photo ? '更换照片' : '上传照片'}
          </button>
          <p className="text-[10px] text-gray-400 mt-1">
            支持 JPG/PNG，不超过 2MB
          </p>
        </div>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handlePhotoUpload}
          className="hidden"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">姓名</label>
          <input
            type="text"
            value={personalInfo.fullName}
            onChange={(e) => updatePersonalInfo({ fullName: e.target.value })}
            placeholder="张三"
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">职位</label>
          <input
            type="text"
            value={personalInfo.title}
            onChange={(e) => updatePersonalInfo({ title: e.target.value })}
            placeholder="高级前端工程师"
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">邮箱</label>
          <input
            type="email"
            value={personalInfo.email}
            onChange={(e) => updatePersonalInfo({ email: e.target.value })}
            placeholder="zhangsan@example.com"
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">电话</label>
          <input
            type="text"
            value={personalInfo.phone}
            onChange={(e) => updatePersonalInfo({ phone: e.target.value })}
            placeholder="+86 138-0000-0000"
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">所在地</label>
          <input
            type="text"
            value={personalInfo.location}
            onChange={(e) => updatePersonalInfo({ location: e.target.value })}
            placeholder="北京 · 中国"
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">个人网站</label>
          <input
            type="text"
            value={personalInfo.website}
            onChange={(e) => updatePersonalInfo({ website: e.target.value })}
            placeholder="zhangsan.dev"
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">领英</label>
          <input
            type="text"
            value={personalInfo.linkedin}
            onChange={(e) => updatePersonalInfo({ linkedin: e.target.value })}
            placeholder="linkedin.com/in/zhangsan"
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">GitHub</label>
          <input
            type="text"
            value={personalInfo.github}
            onChange={(e) => updatePersonalInfo({ github: e.target.value })}
            placeholder="github.com/zhangsan"
            className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow"
          />
        </div>
      </div>
    </section>
  );
}
