import { defaultLocale, type Locale } from '../i18n/locale'
import candleAxisCover from './project-covers/candleaxis.webp'
import bedroomCover from './project-covers/kieran-bedroom.webp'
import matrixCover from './project-covers/matrix.webp'
import rungCover from './project-covers/rung.webp'
import live2dCover from './project-covers/web-live2d-previewer.webp'
import codewhaleCover from './project-covers/codewhale.webp'
import airCover from './project-covers/air.webp'
import subcastCover from './project-covers/subcast.webp'

type Localized<T> = Record<Locale, T>

const githubUsername = 'kieranlien'

// 共用身份与技术名称不翻译。描述性内容与对应记录一起维护，项目/书签以 id 标识。
const identity = {
  name: 'Kieran Lien',
  title: 'Kieran Lien’s Bedroom',
  avatar: '🧑‍💻',
  githubUsername,
  email: 'cianlien06@gmail.com',
  githubUrl: `https://github.com/${githubUsername}`,
  skills: [
    'Agent Engineering', 'Eino', 'Tool Calling', 'Structured Output', 'Langfuse', 'RAG', 'MCP',
    'Claude Code', 'Codex', 'Cursor',
    'Go', 'Gin', 'gRPC', 'Kafka', 'RabbitMQ', 'Redis', 'PostgreSQL', 'MySQL', 'Nacos',
    'Docker', 'Kubernetes', 'Helm', 'Prometheus', 'Grafana', 'Sentry',
    'React', 'Next.js', 'TypeScript', 'TanStack', 'Tailwind CSS', 'Flutter',
  ],
}

const profile: Localized<{ role: string; bio: string; location: string }> = {
  'zh-CN': {
    role: 'AI 全栈工程师',
    bio: '2021 年接触编程，现专注 AI 应用、Go 后端与 React 前端，关注 Agent 工程化与分布式后端。这里分享我的作品、技术文章与日常。',
    location: '广州',
  },
  en: {
    role: 'AI full-stack engineer',
    bio: 'I started programming in 2021 and now build AI applications, Go services and React interfaces, with a focus on agent engineering and distributed backends. Here I share my projects, technical writing and everyday life.',
    location: 'Guangzhou',
  },
}

interface ProjectConfig {
  id: string
  name: string
  desc: Localized<string>
  tech: string[]
  url: string
  cover: string
}

const projects: ProjectConfig[] = [
  {
    id: 'subcast',
    name: 'subcast',
    desc: {
      'zh-CN': '双语播客与 YouTube 学习工具，提供字幕对照、AI 导读和问答。',
      en: 'A podcast and YouTube learning app with bilingual subtitles, AI guides and Q&A.',
    },
    tech: ['Tauri', 'Rust', 'React', 'TypeScript', 'SQLite'],
    url: 'https://github.com/joeseesun/subcast',
    cover: subcastCover,
  },
  {
    id: 'air',
    name: 'Air',
    desc: {
      'zh-CN': 'Go 应用热重载工具，在文件变化时自动重新构建并重启程序。',
      en: 'A live-reloading tool that rebuilds and restarts Go apps when files change.',
    },
    tech: ['Go'],
    url: 'https://github.com/air-verse/air',
    cover: airCover,
  },
  {
    id: 'codewhale',
    name: 'CodeWhale',
    desc: {
      'zh-CN': 'Rust 编写的 AI 编程助手，支持多模型、终端交互与 MCP 工具。',
      en: 'An AI coding agent built in Rust, with multiple model providers, a terminal interface and MCP tools.',
    },
    tech: ['Rust', 'Ratatui'],
    url: 'https://github.com/codewhale-hq/Codewhale',
    cover: codewhaleCover,
  },
  {
    id: 'world',
    name: identity.title,
    desc: {
      'zh-CN': '一个可探索的 3D 个人博客。打开电脑看作品，翻开日记读文章，看房间光线随时间变化。',
      en: 'An interactive 3D blog. Open the computer to browse my work, read the diary, and watch the room change with the time of day.',
    },
    tech: ['R3F', 'Three.js', 'Blender', 'Markdown'],
    url: 'https://github.com/kieranlien/cian-world',
    cover: bedroomCover,
  },
  {
    id: 'rung',
    name: 'Rung',
    desc: {
      'zh-CN': '开源求职冲刺工作台：实时 A4 简历排版与本地 ATS 诊断，对照岗位 JD 优化并逐条审阅 AI 修改，准备模拟面试，导出 PDF 或分享脱敏快照。',
      en: 'An open-source job search workbench with live A4 resume layout, local ATS checks, JD matching, and change-by-change AI review. Practice interviews, export PDFs, or share snapshots with contact details redacted.',
    },
    tech: ['React', 'TypeScript', 'TanStack Start', 'Hono', 'tRPC', 'AI SDK', 'PostgreSQL'],
    url: 'https://github.com/kieranlien/rung',
    cover: rungCover,
  },
  {
    id: 'candlex',
    name: 'CandleAxis',
    desc: {
      'zh-CN': 'Flutter 金融图表组件，支持 K 线、分时和深度图，以及缩放、十字线和技术指标。',
      en: 'A Flutter chart component with candlestick, intraday, and depth views, plus zoom, crosshairs, and technical indicators.',
    },
    tech: ['Flutter', 'Dart'],
    url: 'https://github.com/kieranlien/CandleAxis',
    cover: candleAxisCover,
  },
  {
    id: 'matrix',
    name: 'matrix',
    desc: {
      'zh-CN': '用 Rust 编写的前端脚手架。通过命令行交互选择框架和模板，生成项目目录。',
      en: 'A frontend scaffolding CLI written in Rust. Pick a framework and template at the prompt to create a starter project.',
    },
    tech: ['Rust', 'Clap'],
    url: 'https://github.com/kieranlien/matrix',
    cover: matrixCover,
  },
  {
    id: 'web-live2d-previewer',
    name: 'Live2D Web Previewer',
    desc: {
      'zh-CN': '在浏览器里预览 Live2D 模型，可以测试视线跟随、切换表情和播放动作。',
      en: 'Preview Live2D models in your browser and try cursor tracking, expression switching, and motion playback.',
    },
    tech: ['Next.js', 'PixiJS', 'Live2D'],
    url: 'https://github.com/kieranlien/web-live2d-previewer',
    cover: live2dCover,
  },
]

interface LinkConfig {
  id: string
  name: string | Localized<string>
  icon: string
  url: string
}

// Most sites prevent embedding, so bookmarks continue to open in a new tab.
const links: LinkConfig[] = [
  { id: 'github', name: 'GitHub', icon: '🐙', url: identity.githubUrl },
  { id: 'juejin', name: { 'zh-CN': '掘金', en: 'Juejin' }, icon: '💎', url: 'https://juejin.cn/' },
  { id: 'threejs', name: 'Three.js', icon: '🧊', url: 'https://threejs.org/' },
  { id: 'email', name: { 'zh-CN': '邮箱', en: 'Email' }, icon: '✉️', url: 'mailto:you@example.com' },
]

const localize = (value: string | Localized<string>, locale: Locale) => typeof value === 'string' ? value : value[locale]

export function getSite(locale: Locale) {
  return {
    ...identity,
    ...profile[locale],
    projects: projects.map(project => ({ ...project, desc: project.desc[locale] })),
    links: links.map(link => ({ ...link, name: localize(link.name, locale) })),
  }
}

export type Site = ReturnType<typeof getSite>
// Keep shared branding and the existing default-language configuration available.
export const site = getSite(defaultLocale)
