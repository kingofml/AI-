// ─── 共享表单验证 ───

// 邮箱格式
export function emailCheck(v: string): string {
  if (!v) return '';
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? '' : '请输入有效的邮箱地址';
}

// 手机号格式
export function phoneCheck(v: string): string {
  if (!v) return '';
  return /^(\+?86\s?)?1[3-9]\d{9}$/.test(v.replace(/[\s-]/g, ''))
    ? ''
    : '请输入有效的手机号';
}

// 必填项
export function requiredCheck(v: string, label: string): string {
  return v.trim() ? '' : `请填写${label}`;
}

// URL 格式
export function urlCheck(v: string): string {
  if (!v) return '';
  return /^(https?:\/\/)?[\w.-]+\.[a-z]{2,}(\/\S*)?$/i.test(v) ? '' : '请输入有效的网址';
}

// 日期范围检查
export function dateRangeCheck(start: string, end: string): string {
  if (!start || !end || end === '至今') return '';
  const parseDate = (d: string) => {
    const m = d.match(/(\d{4})\s*年\s*(\d{1,2})\s*月/);
    if (!m) return null;
    return new Date(parseInt(m[1]), parseInt(m[2]) - 1);
  };
  const sd = parseDate(start);
  const ed = parseDate(end);
  if (sd && ed && ed < sd) return '结束日期不能早于开始日期';
  return '';
}

export type ValidationErrors = Record<string, string>;

export function setFieldError(
  field: string,
  error: string,
  setErrors: (updater: (prev: ValidationErrors) => ValidationErrors) => void
) {
  setErrors((prev) => {
    const next = { ...prev };
    if (error) next[field] = error;
    else delete next[field];
    return next;
  });
}
