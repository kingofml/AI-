'use client';

import { useState, useRef, useEffect } from 'react';
import { useResumeStore } from '@/store/resume-store';
import type { TemplateCustomization } from '@/types/resume';
import { Settings, X } from 'lucide-react';

const PRESET_COLORS = [
  '#2563EB', // Blue
  '#059669', // Green
  '#DC2626', // Red
  '#7C3AED', // Purple
  '#EA580C', // Orange
  '#0891B2', // Teal
  '#BE185D', // Pink
  '#1F2937', // Dark Gray
];

const FONT_LABELS: Record<TemplateCustomization['fontFamily'], string> = {
  inter: 'Inter（现代）',
  lora: 'Lora（优雅）',
  merriweather: 'Merriweather（经典）',
  roboto: 'Roboto（通用）',
};

const SIZE_LABELS: Record<TemplateCustomization['fontSize'], string> = {
  small: '小',
  medium: '中',
  large: '大',
};

const SPACING_LABELS: Record<TemplateCustomization['sectionSpacing'], string> = {
  compact: '紧凑',
  normal: '正常',
  spacious: '宽松',
};

interface SettingsPanelProps {
  open: boolean;
  onClose: () => void;
}

export default function SettingsPanel({ open, onClose }: SettingsPanelProps) {
  const customization = useResumeStore((s) => s.customization);
  const updateCustomization = useResumeStore((s) => s.updateCustomization);
  const [colorInput, setColorInput] = useState(customization.primaryColor);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setColorInput(customization.primaryColor);
  }, [customization.primaryColor]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (panelRef.current && !panelRef.current.contains(e.target as Node)) {
        onClose();
      }
    }
    if (open) {
      document.addEventListener('mousedown', handleClick);
    }
    return () => document.removeEventListener('mousedown', handleClick);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-30 flex justify-end">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/20" onClick={onClose} />

      {/* Panel */}
      <div
        ref={panelRef}
        className="relative w-72 bg-white h-full shadow-xl border-l border-gray-200 overflow-y-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <Settings size={16} className="text-gray-500" />
            <h3 className="font-semibold text-sm text-gray-900">模板设置</h3>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        <div className="p-4 space-y-5">
          {/* Primary Color */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">
              主题色
            </label>
            <div className="flex flex-wrap gap-2 mb-2">
              {PRESET_COLORS.map((color) => (
                <button
                  key={color}
                  onClick={() => updateCustomization({ primaryColor: color })}
                  className="w-7 h-7 rounded-full border-2 transition-transform hover:scale-110"
                  style={{
                    backgroundColor: color,
                    borderColor:
                      customization.primaryColor === color ? '#1f2937' : 'transparent',
                  }}
                />
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] text-gray-400">自定义:</span>
              <input
                type="text"
                value={colorInput}
                onChange={(e) => setColorInput(e.target.value)}
                onBlur={() => {
                  if (/^#[0-9a-fA-F]{6}$/.test(colorInput)) {
                    updateCustomization({ primaryColor: colorInput });
                  } else {
                    setColorInput(customization.primaryColor);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    if (/^#[0-9a-fA-F]{6}$/.test(colorInput)) {
                      updateCustomization({ primaryColor: colorInput });
                    } else {
                      setColorInput(customization.primaryColor);
                    }
                  }
                }}
                placeholder="#2563EB"
                className="w-20 px-2 py-1 text-xs border border-gray-300 rounded focus:ring-1 focus:ring-blue-400 focus:border-blue-400 outline-none font-mono"
              />
              <div
                className="w-5 h-5 rounded-full border border-gray-200"
                style={{ backgroundColor: customization.primaryColor }}
              />
            </div>
          </div>

          {/* Font Family */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">
              字体
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {(Object.keys(FONT_LABELS) as TemplateCustomization['fontFamily'][]).map(
                (font) => (
                  <button
                    key={font}
                    onClick={() => updateCustomization({ fontFamily: font })}
                    className={`px-2.5 py-1.5 text-xs rounded-lg border transition-colors ${
                      customization.fontFamily === font
                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {FONT_LABELS[font]}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Font Size */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">
              字号
            </label>
            <div className="flex gap-1.5">
              {(Object.keys(SIZE_LABELS) as TemplateCustomization['fontSize'][]).map(
                (size) => (
                  <button
                    key={size}
                    onClick={() => updateCustomization({ fontSize: size })}
                    className={`flex-1 px-2.5 py-1.5 text-xs rounded-lg border transition-colors ${
                      customization.fontSize === size
                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {SIZE_LABELS[size]}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Section Spacing */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">
              段落间距
            </label>
            <div className="flex gap-1.5">
              {(Object.keys(SPACING_LABELS) as TemplateCustomization['sectionSpacing'][]).map(
                (spacing) => (
                  <button
                    key={spacing}
                    onClick={() => updateCustomization({ sectionSpacing: spacing })}
                    className={`flex-1 px-2.5 py-1.5 text-xs rounded-lg border transition-colors ${
                      customization.sectionSpacing === spacing
                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium'
                        : 'border-gray-200 text-gray-600 hover:border-gray-300'
                    }`}
                  >
                    {SPACING_LABELS[spacing]}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Show Photo */}
          <div className="flex items-center justify-between">
            <label className="text-xs font-medium text-gray-500">
              显示照片
            </label>
            <button
              onClick={() =>
                updateCustomization({ showPhoto: !customization.showPhoto })
              }
              className={`relative w-9 h-5 rounded-full transition-colors ${
                customization.showPhoto ? 'bg-blue-600' : 'bg-gray-300'
              }`}
            >
              <span
                className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                  customization.showPhoto ? 'translate-x-4' : 'translate-x-0.5'
                }`}
              />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
