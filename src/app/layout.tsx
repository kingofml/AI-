import type { Metadata } from 'next';
import './globals.css';
import { ToastContainer } from '@/components/ui/ToastClient';

export const metadata: Metadata = {
  title: 'AI 简历生成器',
  description: '轻松创建专业、美观的简历，AI 帮你优化内容',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        {children}
        <ToastContainer />
      </body>
    </html>
  );
}
