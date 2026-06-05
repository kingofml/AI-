import Link from 'next/link';
import { FileText, Zap, Layout, Palette } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <FileText size={24} className="text-blue-600" />
          <span className="font-bold text-xl text-gray-900">简历生成器</span>
        </div>
        <Link
          href="/editor"
          className="px-4 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg transition-colors"
        >
          开始使用
        </Link>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto text-center pt-20 pb-16 px-4">
        <span className="inline-block px-3 py-1 text-xs font-medium bg-blue-100 text-blue-700 rounded-full mb-6">
          ✨ AI 驱动，秒速生成
        </span>
        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
          制作一份让人
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">
            {" "}印象深刻{" "}
          </span>
          的简历
        </h1>
        <p className="text-lg text-gray-500 max-w-2xl mx-auto mb-10 leading-relaxed">
          无需设计能力，无需纠结措辞。选择精美模板，填写经历，AI 帮你优化文案 —
          几分钟搞定专业简历。
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/editor"
            className="px-6 py-3 text-base font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-xl shadow-lg shadow-blue-200 transition-all hover:shadow-xl hover:shadow-blue-300 active:scale-[0.98]"
          >
            免费开始制作
          </Link>
          <Link
            href="/editor"
            className="px-6 py-3 text-base font-medium text-gray-600 bg-white hover:bg-gray-50 border border-gray-200 rounded-xl transition-colors"
          >
            预览模板
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 pb-24">
        <div className="grid sm:grid-cols-3 gap-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center mb-4">
              <Layout size={20} className="text-blue-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">精美模板</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              多种专业设计的简历模板，适应不同行业和风格偏好，一键切换。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center mb-4">
              <Zap size={20} className="text-indigo-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">AI 智能优化</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              AI 帮你改写要点、生成摘要、润色语法，让你的简历文案脱颖而出。
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-10 h-10 bg-purple-100 rounded-xl flex items-center justify-center mb-4">
              <Palette size={20} className="text-purple-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">实时预览</h3>
            <p className="text-sm text-gray-500 leading-relaxed">
              边填边看，所有修改即时反映在预览中。所见即所得，一键导出 PDF。
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center pb-8">
        <p className="text-xs text-gray-400">
          使用 Next.js + Claude AI 构建 · 数据保存在你的浏览器中
        </p>
      </footer>
    </div>
  );
}
