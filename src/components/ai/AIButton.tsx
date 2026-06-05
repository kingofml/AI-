'use client';

import { Sparkles, Loader2 } from 'lucide-react';

interface AIButtonProps {
  onClick: () => void;
  loading: boolean;
  disabled?: boolean;
  disabledTooltip?: string;
  label?: string;
}

export default function AIButton({
  onClick,
  loading,
  disabled = false,
  disabledTooltip,
  label = 'AI 生成',
}: AIButtonProps) {
  if (loading) {
    return (
      <button
        disabled
        className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-blue-500 bg-blue-50 rounded-lg cursor-wait"
      >
        <Loader2 size={13} className="animate-spin" />
        <span>生成中...</span>
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      title={disabled ? disabledTooltip : undefined}
      className="flex items-center gap-1.5 px-2.5 py-1 text-xs text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
    >
      <Sparkles size={13} />
      <span>{label}</span>
    </button>
  );
}
