'use client';

import { Check, X, RefreshCw } from 'lucide-react';

interface AIResultPanelProps {
  title: string;
  content: React.ReactNode;
  onAccept: () => void;
  onRetry: () => void;
  onCancel: () => void;
  acceptLabel?: string;
  loading?: boolean;
}

export default function AIResultPanel({
  title,
  content,
  onAccept,
  onRetry,
  onCancel,
  acceptLabel = '应用',
  loading = false,
}: AIResultPanelProps) {
  return (
    <div className="mt-3 border border-blue-200 bg-blue-50/60 rounded-lg overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-2 bg-blue-100/60 border-b border-blue-200">
        <div className="flex items-center gap-1.5">
          <span className="text-xs">✨</span>
          <span className="text-xs font-medium text-blue-800">{title}</span>
        </div>
        <button
          onClick={onCancel}
          className="text-blue-400 hover:text-blue-600 transition-colors"
        >
          <X size={14} />
        </button>
      </div>

      {/* Content */}
      <div className="px-3 py-2.5 text-sm text-gray-700">{content}</div>

      {/* Actions */}
      <div className="flex items-center gap-2 px-3 py-2 bg-white/60 border-t border-blue-200">
        <button
          onClick={onAccept}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors disabled:opacity-50"
        >
          <Check size={13} />
          <span>{acceptLabel}</span>
        </button>
        <button
          onClick={onRetry}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-blue-600 hover:bg-blue-100 rounded-lg transition-colors disabled:opacity-50"
        >
          <RefreshCw size={13} />
          <span>重新生成</span>
        </button>
        <button
          onClick={onCancel}
          disabled={loading}
          className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors ml-auto"
        >
          取消
        </button>
      </div>
    </div>
  );
}
