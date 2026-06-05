'use client';

import { useResumeStore } from '@/store/resume-store';
import { GraduationCap, Plus, Trash2 } from 'lucide-react';

export default function EducationForm() {
  const education = useResumeStore((s) => s.resume.education);
  const addEducation = useResumeStore((s) => s.addEducation);
  const updateEducation = useResumeStore((s) => s.updateEducation);
  const removeEducation = useResumeStore((s) => s.removeEducation);

  return (
    <section className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <GraduationCap size={18} className="text-blue-600" />
          <h2 className="font-semibold text-gray-900">教育背景</h2>
        </div>
        <button
          onClick={addEducation}
          className="flex items-center gap-1 px-2.5 py-1 text-xs text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
        >
          <Plus size={14} />
          <span>添加</span>
        </button>
      </div>

      {education.map((edu, index) => (
        <div
          key={edu.id}
          className="mb-4 last:mb-0 border border-gray-100 rounded-lg p-3 bg-gray-50/50"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-gray-400">
              教育 {index + 1}
            </span>
            <button
              onClick={() => removeEducation(edu.id)}
              className="text-gray-400 hover:text-red-500 transition-colors"
            >
              <Trash2 size={14} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">
                学校
              </label>
              <input
                type="text"
                value={edu.school}
                onChange={(e) =>
                  updateEducation(edu.id, { school: e.target.value })
                }
                placeholder="清华大学"
                className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">
                学位
              </label>
              <input
                type="text"
                value={edu.degree}
                onChange={(e) =>
                  updateEducation(edu.id, { degree: e.target.value })
                }
                placeholder="学士"
                className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">
                专业
              </label>
              <input
                type="text"
                value={edu.field}
                onChange={(e) =>
                  updateEducation(edu.id, { field: e.target.value })
                }
                placeholder="计算机科学与技术"
                className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">
                GPA（可选）
              </label>
              <input
                type="text"
                value={edu.gpa}
                onChange={(e) =>
                  updateEducation(edu.id, { gpa: e.target.value })
                }
                placeholder="3.8/4.0"
                className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">
                开始
              </label>
              <input
                type="text"
                value={edu.startDate}
                onChange={(e) =>
                  updateEducation(edu.id, { startDate: e.target.value })
                }
                placeholder="2016年9月"
                className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] text-gray-500 mb-0.5">
                结束
              </label>
              <input
                type="text"
                value={edu.endDate}
                onChange={(e) =>
                  updateEducation(edu.id, { endDate: e.target.value })
                }
                placeholder="2020年6月"
                className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
          </div>

          {/* Bullet points */}
          <div className="mt-2">
            <label className="block text-[11px] text-gray-500 mb-1">
              荣誉 / 活动
            </label>
            {edu.bullets.map((bullet, bi) => (
              <div key={bi} className="flex gap-1.5 mb-1">
                <span className="text-gray-300 mt-1.5 shrink-0">•</span>
                <input
                  type="text"
                  value={bullet}
                  onChange={(e) => {
                    const newBullets = [...edu.bullets];
                    newBullets[bi] = e.target.value;
                    if (bi === edu.bullets.length - 1 && e.target.value) {
                      newBullets.push('');
                    }
                    updateEducation(edu.id, { bullets: newBullets });
                  }}
                  onKeyDown={(e) => {
                    if (
                      e.key === 'Backspace' &&
                      !bullet &&
                      edu.bullets.length > 1
                    ) {
                      updateEducation(edu.id, {
                        bullets: edu.bullets.filter((_, i) => i !== bi),
                      });
                    }
                  }}
                  placeholder="荣誉、奖项、研究经历..."
                  className="w-full px-2.5 py-1 text-sm border border-gray-200 rounded focus:ring-1 focus:ring-blue-400 focus:border-blue-400 outline-none"
                />
              </div>
            ))}
          </div>

          {/* Courses */}
          <div className="mt-3">
            <label className="block text-[11px] text-gray-500 mb-1">
              专业课程（逗号分隔）
            </label>
            <input
              type="text"
              value={(edu.courses || []).join(', ')}
              onChange={(e) =>
                updateEducation(edu.id, {
                  courses: e.target.value
                    .split(/[,，]+/)
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              placeholder="数据结构, 算法设计, 操作系统, 计算机网络..."
              className="w-full px-2.5 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            />
          </div>
        </div>
      ))}

      {education.length === 0 && (
        <p className="text-sm text-gray-400 text-center py-4">
          还没有教育背景，点击"添加"添加一条
        </p>
      )}
    </section>
  );
}
