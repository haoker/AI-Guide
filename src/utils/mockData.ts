// ========== 模拟数据 —— 16 条精选资源（赛博朋克配色） ==========

import type { AIResource } from '@/types'

export const RESOURCES: AIResource[] = [
  { id: 1,  title: 'ChatGPT', type: 'tool', diff: 'entry', url: 'https://chat.openai.com', description: 'OpenAI 旗下最流行的 AI 对话助手，支持文本生成、代码编写、问题解答等多种任务。', tags: ['OpenAI', '对话', '免费'], icon: 'C', iconBg: 'rgba(0,255,157,0.1)', iconColor: '#00ff9d', iconBorder: 'rgba(0,255,157,0.3)', hot: 9800, date: '2024-01-15' },
  { id: 2,  title: 'Claude', type: 'tool', diff: 'entry', url: 'https://claude.ai', description: 'Anthropic 出品的 AI 助手，擅长长文本理解、写作与安全对话，支持 100K Token 上下文。', tags: ['Anthropic', '写作', '安全'], icon: 'A', iconBg: 'rgba(168,85,247,0.1)', iconColor: '#a855f7', iconBorder: 'rgba(168,85,247,0.3)', hot: 8700, date: '2024-01-20' },
  { id: 3,  title: 'Gemini', type: 'tool', diff: 'entry', url: 'https://gemini.google.com', description: 'Google 最新多模态大模型，可处理文字、图像与代码，深度集成 Google 生态。', tags: ['Google', '多模态', '免费'], icon: 'G', iconBg: 'rgba(0,200,255,0.1)', iconColor: '#00c8ff', iconBorder: 'rgba(0,200,255,0.3)', hot: 7200, date: '2024-02-01' },
  { id: 4,  title: 'Midjourney', type: 'tool', diff: 'mid', url: 'https://midjourney.com', description: '业界顶级 AI 图像生成工具，以极高的艺术质感闻名，通过 Discord 使用。', tags: ['图像生成', '艺术', '付费'], icon: 'M', iconBg: 'rgba(251,191,36,0.1)', iconColor: '#fbbf24', iconBorder: 'rgba(251,191,36,0.3)', hot: 8100, date: '2024-01-10' },
  { id: 5,  title: 'Cursor', type: 'tool', diff: 'mid', url: 'https://cursor.sh', description: 'AI 原生代码编辑器，内置 GPT-4 与 Claude，支持代码补全、重构与对话式编程。', tags: ['编程', '代码', '效率'], icon: 'C', iconBg: 'rgba(0,200,255,0.1)', iconColor: '#00c8ff', iconBorder: 'rgba(0,200,255,0.3)', hot: 6500, date: '2024-03-01' },
  { id: 6,  title: 'Perplexity AI', type: 'tool', diff: 'entry', url: 'https://perplexity.ai', description: 'AI 驱动的搜索引擎，实时联网检索并给出带引用来源的答案，替代传统搜索体验。', tags: ['搜索', '联网', '引用'], icon: 'P', iconBg: 'rgba(0,255,157,0.1)', iconColor: '#00ff9d', iconBorder: 'rgba(0,255,157,0.3)', hot: 5900, date: '2024-02-15' },
  { id: 7,  title: 'Prompt Engineering 完全指南', type: 'tutorial', diff: 'entry', url: 'https://www.promptingguide.ai/zh', description: '系统学习提示词工程的权威中文指南，涵盖基础到高级技巧、各类模型适配方法。', tags: ['提示词', '入门', '免费'], icon: 'P', iconBg: 'rgba(168,85,247,0.1)', iconColor: '#a855f7', iconBorder: 'rgba(168,85,247,0.3)', hot: 7800, date: '2024-01-25' },
  { id: 8,  title: 'LangChain 实战教程', type: 'tutorial', diff: 'mid', url: 'https://python.langchain.com/docs', description: '从零搭建基于 LangChain 的 RAG 应用，涵盖文档加载、向量存储、对话链构建。', tags: ['LangChain', 'RAG', 'Python'], icon: 'L', iconBg: 'rgba(0,255,157,0.1)', iconColor: '#00ff9d', iconBorder: 'rgba(0,255,157,0.3)', hot: 5200, date: '2024-02-20' },
  { id: 9,  title: '吴恩达 AI 短课', type: 'tutorial', diff: 'entry', url: 'https://www.deeplearning.ai/short-courses', description: 'DeepLearning.AI 出品的系列免费短课，每门约1小时，覆盖提示词、RAG、微调等核心技能。', tags: ['课程', '吴恩达', '免费'], icon: 'D', iconBg: 'rgba(251,191,36,0.1)', iconColor: '#fbbf24', iconBorder: 'rgba(251,191,36,0.3)', hot: 9100, date: '2024-01-05' },
  { id: 10, title: '动手学深度学习', type: 'tutorial', diff: 'adv', url: 'https://zh.d2l.ai', description: '李沐主讲的互动式深度学习教材，配套代码可在浏览器中直接运行，中文版持续更新。', tags: ['深度学习', '李沐', '中文'], icon: 'D', iconBg: 'rgba(0,200,255,0.1)', iconColor: '#00c8ff', iconBorder: 'rgba(0,200,255,0.3)', hot: 6300, date: '2024-01-12' },
  { id: 11, title: '代码审查 Prompt 模板', type: 'prompt', diff: 'mid', url: 'https://github.com/f/awesome-chatgpt-prompts', description: '专为代码审查设计的提示词，涵盖安全漏洞、性能问题、可读性改进等多个维度。', tags: ['编程', '代码质量', '审查'], icon: '代', iconBg: 'rgba(0,200,255,0.08)', iconColor: '#00c8ff', iconBorder: 'rgba(0,200,255,0.25)', hot: 4100, date: '2024-02-10' },
  { id: 12, title: '结构化写作提示词库', type: 'prompt', diff: 'entry', url: 'https://github.com/PlexPt/awesome-chatgpt-prompts-zh', description: '中文提示词合集，涵盖报告写作、角色扮演、学术文章等场景，一键即用。', tags: ['写作', '中文', '角色'], icon: '结', iconBg: 'rgba(0,255,157,0.08)', iconColor: '#00ff9d', iconBorder: 'rgba(0,255,157,0.25)', hot: 5600, date: '2024-02-05' },
  { id: 13, title: 'Hugging Face', type: 'site', diff: 'mid', url: 'https://huggingface.co', description: 'AI 模型社区平台，托管数十万开源模型与数据集，是研究者和开发者的核心基础设施。', tags: ['开源', '模型', '数据集'], icon: 'H', iconBg: 'rgba(251,191,36,0.1)', iconColor: '#fbbf24', iconBorder: 'rgba(251,191,36,0.3)', hot: 8800, date: '2024-01-08' },
  { id: 14, title: 'Papers With Code', type: 'site', diff: 'adv', url: 'https://paperswithcode.com', description: '将 AI 论文与开源实现代码关联的平台，跟踪各任务 SOTA 排行榜，研究必备。', tags: ['论文', 'SOTA', '研究'], icon: 'P', iconBg: 'rgba(168,85,247,0.1)', iconColor: '#a855f7', iconBorder: 'rgba(168,85,247,0.3)', hot: 4700, date: '2024-01-18' },
  { id: 15, title: 'AI 自动化内容发布流程', type: 'workflow', diff: 'mid', url: 'https://n8n.io', description: '从选题到 AI 写作、图片生成、多平台排版发布的全自动工作流，基于 n8n 搭建。', tags: ['自动化', '内容创作', '多平台'], icon: '⚡', iconBg: 'rgba(0,200,255,0.1)', iconColor: '#00c8ff', iconBorder: 'rgba(0,200,255,0.3)', hot: 3800, date: '2024-03-05' },
  { id: 16, title: 'OpenAI 发布 GPT-5 预览版', type: 'news', diff: 'entry', url: 'https://openai.com/blog', description: 'OpenAI 在最新发布会上展示了 GPT-5 的预览版本，推理能力大幅提升，支持实时联网。', tags: ['OpenAI', 'GPT-5', '发布'], icon: 'O', iconBg: 'rgba(0,255,157,0.1)', iconColor: '#00ff9d', iconBorder: 'rgba(0,255,157,0.3)', hot: 9900, date: '2024-03-10' },
]

export function getTypeCounts(): Record<string, number> {
  const counts: Record<string, number> = { all: RESOURCES.length }
  for (const r of RESOURCES) { counts[r.type] = (counts[r.type] || 0) + 1 }
  return counts
}

export function getPopularTags(limit = 12): [string, number][] {
  const freq: Record<string, number> = {}
  for (const r of RESOURCES) { for (const t of r.tags) { freq[t] = (freq[t] || 0) + 1 } }
  return Object.entries(freq).sort((a, b) => b[1] - a[1]).slice(0, limit)
}
