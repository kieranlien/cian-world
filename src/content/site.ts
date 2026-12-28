import { defaultLocale, type Locale } from '../i18n/locale'
import candleAxisCover from './project-covers/candleaxis.webp'
import bedroomCover from './project-covers/kieran-bedroom.webp'
import matrixCover from './project-covers/matrix.webp'
import anefoldCover from './project-covers/anefold.webp'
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
  githubUrl: `https://github.com/${githubUsername}`,
  email: 'cianlien06@gmail.com',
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
  isContributor?: boolean
}

// Curated in the same order as the GitHub profile; descriptions focus on each project’s purpose.
const projects: ProjectConfig[] = [
  {
    id: 'codewhale',
    isContributor: true,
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
    id: 'air',
    isContributor: true,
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
    id: 'subcast',
    isContributor: true,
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
    id: 'candlex',
    name: 'CandleAxis',
    desc: {
      'zh-CN': 'Flutter 金融图表组件，支持 K 线、深度图、技术指标与交互绘图。',
      en: 'A Flutter chart component with candlestick and depth views, technical indicators and interactive drawing.',
    },
    tech: ['Flutter', 'Dart'],
    url: 'https://github.com/kieranlien/CandleAxis',
    cover: candleAxisCover,
  },
  {
    id: 'rung',
    name: 'Anefold',
    desc: {
      'zh-CN': '求职准备工作台，集成简历排版、岗位匹配、AI 修改审阅与模拟面试。',
      en: 'A job search workbench for resume layout, JD matching, AI edit review and interview practice.',
    },
    tech: ['React', 'TypeScript', 'TanStack Start', 'Hono', 'tRPC', 'AI SDK', 'PostgreSQL'],
    url: 'https://github.com/kieranlien/anefold',
    cover: anefoldCover,
  },
  {
    id: 'matrix',
    name: 'matrix',
    desc: {
      'zh-CN': 'Rust 编写的 Vite 脚手架，通过交互式命令行创建 React、Vue 或 Vanilla 项目。',
      en: 'A Vite scaffolding CLI built in Rust for creating React, Vue or Vanilla projects.',
    },
    tech: ['Rust', 'Clap', 'Vite'],
    url: 'https://github.com/kieranlien/matrix',
    cover: matrixCover,
  },
  {
    id: 'world',
    name: identity.title,
    desc: {
      'zh-CN': '可探索的 3D 个人博客，通过房间里的电脑与日记浏览作品和文章。',
      en: 'An explorable 3D personal blog where a room’s computer and diary lead to projects and articles.',
    },
    tech: ['React Three Fiber', 'Three.js', 'Blender', 'TypeScript', 'Markdown'],
    url: 'https://github.com/kieranlien/cian-world',
    cover: bedroomCover,
  },
  {
    id: 'web-live2d-previewer',
    name: 'Live2D Web Previewer',
    desc: {
      'zh-CN': '浏览器里的 Live2D 模型预览工具，支持视线跟随、表情切换和动作播放。',
      en: 'A browser-based Live2D model viewer with gaze tracking, expression switching and motion playback.',
    },
    tech: ['Next.js', 'React', 'TypeScript', 'PixiJS', 'Live2D Cubism'],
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

// Web bookmarks open inside RoomOS; email links use the visitor's mail app.
const links: LinkConfig[] = [
  { id: 'github', name: 'GitHub', icon: '🐙', url: identity.githubUrl },
  { id: 'juejin', name: { 'zh-CN': '掘金', en: 'Juejin' }, icon: '💎', url: 'https://juejin.cn/' },
  { id: 'threejs', name: 'Three.js', icon: '🧊', url: 'https://threejs.org/' },
  { id: 'email', name: { 'zh-CN': '邮箱', en: 'Email' }, icon: '✉️', url: `mailto:${identity.email}` },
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
