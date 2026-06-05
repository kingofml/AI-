'use client';

import { X, Loader2, RefreshCw, Trophy, AlertTriangle, Lightbulb } from 'lucide-react';

interface Dimension {
  name: string;
  score: number;
  comment: string;
}

interface ScoreResult {
  totalScore: number;
  dimensions: Dimension[];
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

interface ScorePanelProps {
  open: boolean;
  onClose: () => void;
  result: ScoreResult | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

function scoreColor(score: number): string {
  if (score >= 80) return '#059669';
  if (score >= 60) return '#d97706';
  return '#dc2626';
}

function scoreBg(score: number): string {
  if (score >= 80) return 'from-emerald-500 to-green-600';
  if (score >= 60) return 'from-amber-500 to-yellow-600';
  return 'from-red-500 to-rose-600';
}

function scoreRing(score: number): string {
  if (score >= 80) return 'border-emerald-500 text-emerald-700';
  if (score >= 60) return 'border-amber-500 text-amber-700';
  return 'border-red-500 text-red-700';
}

export default function ScorePanel({ open, onClose, result, loading, error, onRetry }: ScorePanelProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />

      {/* Panel */}
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-y-auto mx-4">
        {/* Header */}
        <div className="sticky top-0 bg-white/95 backdrop-blur-sm border-b border-gray-100 flex items-center justify-between px-6 py-4 z-10">
          <div className="flex items-center gap-2">
            <Trophy size={20} className="text-amber-500" />
            <h2 className="font-bold text-lg text-gray-900">AI 简历评分</h2>
            <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">资深 HR 视角</span>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 transition-colors">
            <X size={20} />
          </button>
        </div>

        <div className="p-6">
          {/* Loading State */}
          {loading && (
            <div className="flex flex-col items-center justify-center py-16 gap-4">
              <div className="relative">
                <div className="w-20 h-20 rounded-full border-4 border-gray-100" />
                <Loader2 size={36} className="absolute inset-0 m-auto animate-spin text-blue-500" />
              </div>
              <p className="text-gray-500 text-sm">AI 正在分析你的简历...</p>
              <p className="text-gray-400 text-xs">预计需要 5-10 秒</p>
            </div>
          )}

          {/* Error State */}
          {!loading && error && (
            <div className="flex flex-col items-center justify-center py-12 gap-4">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center">
                <AlertTriangle size={28} className="text-red-500" />
              </div>
              <div className="text-center">
                <p className="text-red-600 font-medium mb-1">评分失败</p>
                <p className="text-gray-500 text-sm">{error}</p>
              </div>
              <button
                onClick={onRetry}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
              >
                <RefreshCw size={14} />
                <span>重试</span>
              </button>
            </div>
          )}

          {/* Result */}
          {!loading && !error && result && (
            <div className="space-y-6">
              {/* Total Score */}
              <div className="flex items-center justify-center gap-6 py-4">
                <div className="text-center">
                  <div
                    className={`w-28 h-28 rounded-full border-[6px] flex items-center justify-center mx-auto mb-2 ${scoreRing(result.totalScore)}`}
                  >
                    <div>
                      <span className="text-4xl font-extrabold" style={{ color: scoreColor(result.totalScore) }}>
                        {result.totalScore}
                      </span>
                      <span className="text-sm text-gray-400">/100</span>
                    </div>
                  </div>
                  <span
                    className={`inline-block text-xs font-semibold px-3 py-1 rounded-full text-white bg-gradient-to-r ${scoreBg(result.totalScore)}`}
                  >
                    {result.totalScore >= 80 ? '🏆 优秀' : result.totalScore >= 60 ? '👍 良好' : '📉 需要改进'}
                  </span>
                </div>
              </div>

              {/* Dimension Scores */}
              <div>
                <h3 className="text-sm font-semibold text-gray-700 mb-3">📊 各维度评分</h3>
                <div className="space-y-2.5">
                  {result.dimensions.map((dim) => (
                    <div key={dim.name} className="flex items-center gap-3">
                      <span className="w-32 text-xs text-gray-600 shrink-0 text-right">{dim.name}</span>
                      <div className="flex-1 bg-gray-100 rounded-full h-2.5 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{
                            width: `${dim.score * 10}%`,
                            backgroundColor: scoreColor(dim.score * 10),
                          }}
                        />
                      </div>
                      <span
                        className="w-8 text-xs font-bold shrink-0 text-right"
                        style={{ color: scoreColor(dim.score * 10) }}
                      >
                        {dim.score}
                      </span>
                      <span className="w-48 text-[10px] text-gray-400 shrink-0 hidden lg:block">{dim.comment}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strengths */}
              {result.strengths.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-emerald-700 mb-2 flex items-center gap-1.5">
                    <Trophy size={15} />
                    核心优势
                  </h3>
                  <ul className="space-y-1">
                    {result.strengths.map((s, i) => (
                      <li key={i} className="flex gap-2 text-xs text-gray-600">
                        <span className="text-emerald-500 mt-0.5 shrink-0">✓</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Weaknesses */}
              {result.weaknesses.length > 0 && (
                <div>
                  <h3 className="text-sm font-semibold text-red-700 mb-2 flex items-center gap-1.5">
                    <AlertTriangle size={15} />
                    主要不足
                  </h3>
                  <ul className="space-y-1">
                    {result.weaknesses.map((w, i) => (
                      <li key={i} className="flex gap-2 text-xs text-gray-600">
                        <span className="text-red-400 mt-0.5 shrink-0">✗</span>
                        <span>{w}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Suggestions */}
              {result.suggestions.length > 0 && (
                <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
                  <h3 className="text-sm font-semibold text-blue-800 mb-3 flex items-center gap-1.5">
                    <Lightbulb size={15} />
                    改进建议（按优先级排序）
                  </h3>
                  <ol className="space-y-2">
                    {result.suggestions.map((sg, i) => (
                      <li key={i} className="flex gap-2 text-xs text-blue-900">
                        <span className="w-5 h-5 rounded-full bg-blue-200 text-blue-700 font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                          {i + 1}
                        </span>
                        <span>{sg}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Retry button */}
              <div className="flex justify-center pt-2">
                <button
                  onClick={onRetry}
                  className="flex items-center gap-1.5 px-4 py-2 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <RefreshCw size={13} />
                  <span>重新评分</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
