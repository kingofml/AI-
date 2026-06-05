'use client';

import { useResumeStore } from '@/store/resume-store';
import { Heart } from 'lucide-react';

export default function HobbiesForm() {
  const hobbies = useResumeStore((s) => s.resume.hobbies);
  const updateHobbies = useResumeStore((s) => s.updateHobbies);

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center gap-2 mb-3">
        <Heart size={18} className="text-blue-600" />
        <h2 className="font-semibold text-gray-900">兴趣爱好</h2>
      </div>
      <textarea
        value={hobbies}
        onChange={(e) => updateHobbies(e.target.value)}
        rows={3}
        placeholder="描述你的兴趣爱好，可多行列举..."
        className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none transition-shadow"
      />
      <p className="text-[10px] text-gray-400 mt-1">
        例如：篮球、摄影、阅读技术博客、开源贡献
      </p>
    </section>
  );
}
