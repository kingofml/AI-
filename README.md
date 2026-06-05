# 📄 AI 简历生成器 (Resume Builder)

> 基于 Next.js 16 + React 19 的专业简历制作工具，支持实时编辑预览、AI 智能优化、AI 评分、PDF 导出。

## ✨ 功能特性

### 📝 简历编辑
- **9 大完整板块**：个人信息、职业摘要、自我评价、工作经历、教育背景、证书与荣誉、技能、项目经历、兴趣爱好
- **实时预览**：边填边看，所有修改即时反映在预览中
- **照片上传**：支持 JPG/PNG/WebP，自动裁剪为头像

### 🤖 AI 智能优化
- **职业摘要生成**：根据工作经历自动生成 2-4 句专业摘要
- **要点优化**：用 STAR 法则重写工作要点，量化成果
- **技能推荐**：根据职位和经历智能推荐相关技能
- **简历评分**：以资深大厂 HR 视角对简历全面评分，给出改进建议

### 🎨 多模板
- **现代专业风**：清新双栏布局，左侧彩色边栏展示联系方式和技能
- **简约经典风**：单栏主题色点缀布局，ATS 友好
- **极简履历风**：纯黑白零装饰，极致 ATS 兼容
- **一键切换**：模板切换后即时渲染，无需重新填写
- **个性化设置**：主题色、字体、字号、间距、照片显示等 5 项自定义

### ✅ 表单验证
- **即时校验**：邮箱格式、手机号格式、必填项在 blur 时即时提示
- **字段标红**：无效输入自动标红，修正后自动清除

### ↕️ 拖拽排序
- **原生 HTML5 拖拽**：工作经历、教育背景、项目经历、证书荣誉均支持拖拽排序
- **列表重排**：拖拽后自动更新预览和 PDF 中的顺序

### 📤 导出
- **PDF 导出**：支持中文字体，A4 纸张，精准还原预览效果
- **数据保存**：自动保存到浏览器 localStorage，关闭页面不丢失

## 🛠 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Next.js 16 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS 4 |
| 状态管理 | Zustand 5 (persist → localStorage) |
| AI | DeepSeek API (OpenAI 兼容接口) |
| PDF | @react-pdf/renderer 4 |
| 面板 | react-resizable-panels |
| 图标 | lucide-react |

## 🚀 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 API Key

在项目根目录创建 `.env.local`：

```env
DEEPSEEK_API_KEY=sk-your-deepseek-api-key
```

获取 API Key：前往 [DeepSeek 开放平台](https://platform.deepseek.com/) 注册并获取。

> 不配置 API Key 也可以使用编辑器、预览、PDF 导出等基础功能，但 AI 相关功能（生成摘要、优化要点、推荐技能、简历评分）需要 API Key。

### 3. 启动开发服务器

```bash
npm run dev
```

打开 [http://localhost:3000](http://localhost:3000) 访问首页，点击"开始使用"进入编辑器。

### 4. 构建生产版本

```bash
npm run build
npm start
```

## 📁 目录结构

```
src/
├── app/
│   ├── layout.tsx                    # 根布局
│   ├── page.tsx                      # 首页（Landing）
│   ├── globals.css                   # Tailwind + 打印样式
│   ├── editor/
│   │   ├── page.tsx                  # 编辑器主页面（双栏）
│   │   └── layout.tsx                # 编辑器布局
│   └── api/ai/
│       ├── summary/route.ts          # POST - AI 生成摘要
│       ├── bullets/route.ts          # POST - AI 优化要点
│       ├── skills/route.ts           # POST - AI 推荐技能
│       └── score/route.ts            # POST - AI 简历评分
├── components/
│   ├── layout/
│   │   ├── Header.tsx                # 顶部导航（模板切换/设置/导出/评分）
│   │   └── SettingsPanel.tsx         # 模板设置侧面板
│   ├── ai/
│   │   ├── AIButton.tsx              # AI 按钮（idle/loading/disabled）
│   │   ├── AIResultPanel.tsx         # AI 结果面板（接受/重试/取消）
│   │   └── ScorePanel.tsx            # AI 评分结果面板
│   ├── resume/
│   │   ├── preview/
│   │   │   └── ResumePreview.tsx     # 动态加载模板预览
│   │   └── editor/
│   │       ├── PersonalInfoForm.tsx   # 个人信息（含照片上传）
│   │       ├── SummaryForm.tsx        # 职业摘要 + AI 生成
│   │       ├── SelfAssessmentForm.tsx # 自我评价
│   │       ├── ExperienceForm.tsx     # 工作经历 + AI 要点优化
│   │       ├── EducationForm.tsx      # 教育背景
│   │       ├── CertificationsForm.tsx # 证书与荣誉
│   │       ├── SkillsForm.tsx         # 技能 + AI 推荐
│   │       ├── ProjectsForm.tsx       # 项目经历
│   │       └── HobbiesForm.tsx        # 兴趣爱好
│   └── ui/
│       └── Toast.tsx                 # Toast 通知系统
├── lib/
│   ├── ai/
│   │   ├── client.ts                 # DeepSeek API 调用封装
│   │   └── prompts.ts                # AI 提示词（摘要/要点/技能/评分）
│   ├── pdf/
│   │   └── register-fonts.ts         # 中文字体注册
│   └── utils/
│       ├── cn.ts                     # clsx + tailwind-merge
│       └── validation.ts            # 表单校验工具（邮箱/手机/必填/日期）
├── store/
│   └── resume-store.ts               # Zustand store（9 section CRUD + persist）
├── templates/
│   ├── types.ts                       # TemplateModule 接口
│   ├── registry.ts                    # 模板注册表
│   ├── modern/                        # 现代专业风模板
│   │   ├── metadata.ts
│   │   ├── WebPreview.tsx
│   │   └── PDFDocument.tsx
│   ├── classic/                       # 简约经典风模板
│   │   ├── metadata.ts
│   │   ├── WebPreview.tsx
│   │   └── PDFDocument.tsx
│   └── minimal/                       # 极简履历风模板
│       ├── metadata.ts
│       ├── WebPreview.tsx
│       └── PDFDocument.tsx
└── types/
    └── resume.ts                      # 核心类型 + 默认值 + 工厂函数
```

## 📊 数据模型

`ResumeData` 包含 9 个 section：

| 序号 | 字段 | 类型 | 说明 |
|------|------|------|------|
| 1 | `personalInfo` | `PersonalInfo` | 姓名、职位、邮箱、电话、地点、链接、照片 |
| 2 | `summary` | `Summary` | 2-4 句职业摘要 |
| 3 | `experiences` | `Experience[]` | 公司、职位、日期、要点列表 |
| 4 | `education` | `Education[]` | 学校、学位、专业、GPA、课程 |
| 5 | `certifications` | `Certification[]` | 名称、颁发机构、日期、证书/荣誉分类 |
| 6 | `skills` | `Skill[]` | 名称、分类、级别（精通/熟练/了解） |
| 7 | `projects` | `Project[]` | 名称、链接、描述、技术栈 |
| 8 | `selfAssessment` | `string` | 自我评价文本 |
| 9 | `hobbies` | `string` | 兴趣爱好文本 |

## 📝 注意事项

- 所有数据保存在浏览器 localStorage 中，不会上传到服务器
- AI 功能需要有效的 DeepSeek API Key
- PDF 导出固定为单页 A4，3 个模板均已设置 `wrap={false}` 防止内容溢出分页
- `@react-pdf/renderer` 不支持 CSS Grid、flexbox wrap、gap、Tailwind，须用 inline Style 对象
- 中文字体 Noto Sans SC（约 10MB）用于 PDF 导出
- SSR hydration 已处理：默认数据使用空数组避免服务端/客户端 ID 不匹配
- 拖拽排序使用原生 HTML5 Drag and Drop API，仅 GripVertical 手柄可触发拖拽

## 📄 License

MIT
