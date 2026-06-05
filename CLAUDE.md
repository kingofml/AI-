@AGENTS.md

---

# 项目概览：AI 简历生成器 (Resume Builder)

基于 Next.js 16 + React 19 的专业简历制作工具，支持实时编辑预览、AI 智能优化、PDF 导出。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Next.js 16.2.7 (App Router, Turbopack) |
| UI | React 19.2.4, Tailwind CSS 4 |
| 状态管理 | Zustand 5 (persist 中间件 → localStorage) |
| 表单 | react-hook-form 7 + zod 4 |
| AI | DeepSeek API (OpenAI 兼容接口) |
| PDF | @react-pdf/renderer 4.5.1 |
| 面板 | react-resizable-panels 4 |
| 图标 | lucide-react |
| 工具 | clsx + tailwind-merge → cn() |

## 目录结构

```
src/
├── app/
│   ├── layout.tsx              # 根布局 (zh-CN, antialiased)
│   ├── page.tsx                # 首页 (Landing: Hero + Features)
│   ├── globals.css             # Tailwind + CSS 变量 + 打印样式
│   ├── editor/
│   │   ├── layout.tsx          # 透传 children (无额外布局)
│   │   └── page.tsx            # 编辑器主页面 (双栏: 表单 + 预览)
│   └── api/ai/
│       ├── summary/route.ts    # POST - AI 生成职业摘要
│       ├── bullets/route.ts    # POST - AI 优化工作要点
│       └── skills/route.ts     # POST - AI 推荐技能
├── components/
│   ├── layout/
│   │   └── Header.tsx          # 顶部导航: Logo + 模板切换 + 导出PDF + 重置
│   ├── ai/
│   │   ├── AIButton.tsx        # 可复用 AI 按钮 (idle/loading/disabled)
│   │   └── AIResultPanel.tsx   # AI 结果展示面板 (接受/重试/取消)
│   └── resume/
│       ├── preview/
│       │   └── ResumePreview.tsx  # 根据 templateId 动态加载模板预览
│       └── editor/
│           ├── PersonalInfoForm.tsx   # 个人信息 (含照片上传)
│           ├── SummaryForm.tsx        # 职业摘要 + AI 生成
│           ├── SelfAssessmentForm.tsx # 自我测评
│           ├── ExperienceForm.tsx     # 工作经历 + AI 要点优化
│           ├── EducationForm.tsx      # 教育背景 (含课程列表)
│           ├── SkillsForm.tsx         # 技能 + AI 推荐 + 批量添加
│           ├── ProjectsForm.tsx       # 项目经历
│           └── HobbiesForm.tsx        # 兴趣爱好
├── lib/
│   ├── ai/
│   │   ├── client.ts           # DeepSeek API 调用封装 (fetch)
│   │   └── prompts.ts          # 中文系统提示词 (摘要/要点/技能)
│   ├── pdf/
│   │   └── register-fonts.ts   # @react-pdf 中文字体注册
│   └── utils/
│       └── cn.ts               # clsx + tailwind-merge 工具函数
├── store/
│   └── resume-store.ts         # Zustand store (8 section CRUD + template/customization)
├── templates/
│   ├── types.ts                # TemplateModule 接口 (meta + WebPreview + PDFDocument)
│   ├── registry.ts             # 模板注册表 (动态加载)
│   └── modern/
│       ├── metadata.ts         # Modern 模板元信息 + 组件导出
│       ├── WebPreview.tsx      # 浏览器预览 (HTML/CSS/Tailwind, A4 比例)
│       └── PDFDocument.tsx     # PDF 导出 (@react-pdf/renderer 组件)
└── types/
    └── resume.ts               # 核心类型 + 默认值 + 工厂函数
```

## 数据模型

`ResumeData` 包含 8 个 section：
1. **personalInfo** — 姓名、职位、邮箱、电话、地点、网站、LinkedIn、GitHub、照片(base64)
2. **summary** — 2-4 句职业摘要
3. **experiences[]** — 公司、职位、地点、日期、当前在职、描述、要点列表
4. **education[]** — 学校、学位、专业、日期、GPA、课程、荣誉列表
5. **skills[]** — 名称、分类、级别(精通/熟练/了解)
6. **projects[]** — 名称、链接、描述、要点、技术栈
7. **selfAssessment** — 自我测评文本
8. **hobbies** — 兴趣爱好文本

## AI 功能 (Phase 2)

- **后端**: DeepSeek API (`api.deepseek.com/v1/chat/completions`), model `deepseek-chat`
- **环境变量**: `DEEPSEEK_API_KEY=sk-...` (也兼容 `ANTHROPIC_API_KEY`)
- **API 端点** (Route Handlers):
  - `POST /api/ai/summary` — 入参 `{title, experiences, skills, selfAssessment}` → 返回 `{content}`
  - `POST /api/ai/bullets` — 入参 `{company, position, bullets}` → 返回 `{bullets: string[]}`
  - `POST /api/ai/skills` — 入参 `{title, experiences, existingSkills}` → 返回 `{skills: {name, category}[]}`
- **UI 交互**: 每个 AI 按钮有 4 个状态：idle → loading(spinner) → 结果面板(接受/重试/取消) → 已应用

## PDF 导出 (Phase 3)

- **中文字体**: `public/fonts/NotoSansSC-Regular.ttf` (11MB, 来自 @electron-fonts/noto-sans-sc)
- **字体注册**: `src/lib/pdf/register-fonts.ts` 通过 `Font.register()` 注册
- **导出流程**: Header 按钮 → 动态 `import('@react-pdf/renderer')` → `pdf().toBlob()` → 浏览器下载
- **导出状态**: idle → "导出中..." (spinner) → 下载完成 / 错误提示
- **文件命名**: `{姓名 || '简历'}.pdf`

## 模板系统

- 每个模板导出 `TemplateModule` 接口：`{ meta, WebPreview, PDFDocument }`
- `WebPreview`: React 组件 (HTML/CSS/Tailwind, 浏览器渲染)
- `PDFDocument`: @react-pdf/renderer 组件 (View/Text/Image, 独立实现，不能复用 WebPreview)
- Modern 模板: 双栏布局 (30% sidebar + 70% main), A4 尺寸 (210×297mm)

## 注意事项

- `@react-pdf/renderer` 不支持 CSS Grid、flexbox wrap、gap、Tailwind，必须用 inline Style 对象
- `createEmptyExperience()` 和 `createEmptyProject()` **不接受** `id` 参数（修复了 SSR hydration 问题），使用 `crypto.randomUUID()` 生成 ID
- `EducationForm` 的课程字段用逗号/顿号分隔字符串，存储为 `string[]`
- `SkillsForm` 的批量添加支持逗号/顿号/换行分隔
- AI 功能需要 `.env.local` 中的 `DEEPSEEK_API_KEY`
- Zustand store 通过 `persist` 中间件自动保存到 localStorage (`resume-builder-store`)
