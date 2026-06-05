// ─── 中文字体注册（仅用于 PDF 导出） ───
// 只在客户端代码中使用，确保 import 在 'use client' 组件中
//
// 注意：必须在渲染任何 PDF 文档之前调用 registerFonts()

import { Font } from '@react-pdf/renderer';

let registered = false;

export function registerFonts(): void {
  if (registered) return;

  Font.register({
    family: 'Noto Sans SC',
    fonts: [
      {
        src: '/fonts/NotoSansSC-Regular.ttf',
        fontWeight: 400,
        fontStyle: 'normal',
      },
    ],
  });

  registered = true;
}
