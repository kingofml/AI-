'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useResumeStore } from '@/store/resume-store';
import { getTemplate, getAllTemplates } from '@/templates/registry';
import { useToast } from '@/components/ui/Toast';
import {
  FileText,
  Download,
  RotateCcw,
  Palette,
  ChevronDown,
  Loader2,
  Settings,
  Sparkles,
} from 'lucide-react';
import SettingsPanel from './SettingsPanel';
import ScorePanel from '@/components/ai/ScorePanel';

export default function Header() {
  const templateId = useResumeStore((s) => s.templateId);
  const setTemplate = useResumeStore((s) => s.setTemplate);
  const resetResume = useResumeStore((s) => s.resetResume);
  const resume = useResumeStore((s) => s.resume);
  const customization = useResumeStore((s) => s.customization);
  const { toast } = useToast();

  const [showTemplates, setShowTemplates] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showScore, setShowScore] = useState(false);
  const [scoring, setScoring] = useState(false);
  const [scoreResult, setScoreResult] = useState<{
    totalScore: number;
    dimensions: { name: string; score: number; comment: string }[];
    strengths: string[];
    weaknesses: string[];
    suggestions: string[];
  } | null>(null);
  const [scoreError, setScoreError] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const templates = getAllTemplates();
  const currentTemplate = templates.find((t) => t.id === templateId);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setShowTemplates(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const handleExportPDF = async () => {
    const template = getTemplate(templateId);
    if (!template) return;

    setExporting(true);

    try {
      const { pdf } = await import('@react-pdf/renderer');
      const PDFComponent = template.PDFDocument;

      const doc = pdf(<PDFComponent data={resume} customization={customization} />);
      const blob = await doc.toBlob();

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${resume.personalInfo.fullName || '简历'}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error('PDF 导出失败:', err);
      toast('error', err instanceof Error ? err.message : 'PDF 导出失败，请重试');
    } finally {
      setExporting(false);
    }
  };

  const handleScore = async () => {
    setScoreError(null);
    setScoreResult(null);
    setScoring(true);
    setShowScore(true);

    try {
      const res = await fetch('/api/ai/score', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          resume: useResumeStore.getState().resume,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || '请求失败');
      setScoreResult(data);
    } catch (err) {
      setScoreError(err instanceof Error ? err.message : '评分失败');
    } finally {
      setScoring(false);
    }
  };

  return (
    <>
      <header className="no-print h-14 bg-white border-b border-gray-200 flex items-center justify-between px-4 shrink-0 z-10">
      {/* Left: Logo + title */}
      <div className="flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2">
          <FileText size={22} className="text-blue-600" />
          <span className="font-bold text-lg text-gray-900">简历生成器</span>
        </Link>
        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full">
          AI 驱动
        </span>
      </div>

      {/* Right: Actions */}
      <div className="flex items-center gap-2">
        {/* Template selector */}
        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setShowTemplates(!showTemplates)}
            className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <Palette size={15} />
            <span>{currentTemplate?.name || '选择模板'}</span>
            <ChevronDown size={14} />
          </button>

          {showTemplates && (
            <div className="absolute top-full mt-1 right-0 w-56 bg-white rounded-xl shadow-lg border border-gray-200 py-1 z-20">
              {templates.map((t) => (
                <button
                  key={t.id}
                  onClick={() => {
                    setTemplate(t.id);
                    setShowTemplates(false);
                  }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-50 transition-colors ${
                    t.id === templateId
                      ? 'bg-blue-50 text-blue-700 font-medium'
                      : 'text-gray-700'
                  }`}
                >
                  <div>{t.name}</div>
                  <div className="text-xs text-gray-400 mt-0.5">
                    {t.description}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Settings button */}
        <button
          onClick={() => setShowSettings(true)}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-sm text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-lg transition-colors"
          title="模板设置"
        >
          <Settings size={15} />
        </button>

        {/* AI Score button */}
        <button
          onClick={handleScore}
          disabled={scoring}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-sm text-amber-600 hover:text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg transition-colors disabled:opacity-60"
          title="AI 评分"
        >
          {scoring ? (
            <Loader2 size={14} className="animate-spin" />
          ) : (
            <Sparkles size={14} />
          )}
          <span className="hidden sm:inline">{scoring ? '评分中...' : 'AI 评分'}</span>
        </button>

        {/* Export button */}
        <button
          onClick={handleExportPDF}
          disabled={exporting}
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-60"
        >
          {exporting ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Download size={15} />
          )}
          <span>{exporting ? '导出中...' : '导出 PDF'}</span>
        </button>

        {/* Reset button */}
        <button
          onClick={() => {
            if (confirm('确定要清空所有内容吗？此操作不可撤销。')) {
              resetResume();
            }
          }}
          className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <RotateCcw size={15} />
        </button>
      </div>
    </header>

    {/* Settings side panel */}
    <SettingsPanel open={showSettings} onClose={() => setShowSettings(false)} />

    {/* AI Score panel */}
    <ScorePanel
      open={showScore}
      onClose={() => setShowScore(false)}
      result={scoreResult}
      loading={scoring}
      error={scoreError}
      onRetry={handleScore}
    />
  </>
  );
}
