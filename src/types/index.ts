// ========== 全局类型定义 ==========

/** 资源分类 */
export type ResourceType = 'tool' | 'prompt' | 'tutorial' | 'site' | 'workflow' | 'news'

/** 难度等级 */
export type Difficulty = 'entry' | 'mid' | 'adv'

/** 视图模式 */
export type ViewMode = 'grid' | 'list'

/** 排序方式 */
export type SortMode = 'newest' | 'hot' | 'az'

/** AI 资源实体 */
export interface AIResource {
  id: number
  title: string
  type: ResourceType
  diff: Difficulty
  url: string
  description: string
  tags: string[]
  icon: string
  iconBg: string
  iconColor: string
  iconBorder: string
  hot: number
  date: string
}

/** 分类元数据 */
export interface TypeMeta {
  label: string
  bg: string
  color: string
  border: string
  icon: string
}

/** 分类元数据映射 */
export const TYPE_META: Record<ResourceType, TypeMeta> = {
  tool:     { label: 'AI 工具',   bg: 'rgba(0,255,157,0.08)',   color: '#00ff9d',  border: 'rgba(0,255,157,0.3)',  icon: '⬡' },
  prompt:   { label: 'AI 提示词', bg: 'rgba(251,191,36,0.08)',  color: '#fbbf24',  border: 'rgba(251,191,36,0.3)', icon: '◇' },
  tutorial: { label: 'AI 教程',   bg: 'rgba(0,200,255,0.08)',   color: '#00c8ff',  border: 'rgba(0,200,255,0.3)',  icon: '▷' },
  site:     { label: 'AI 网站',   bg: 'rgba(168,85,247,0.08)',  color: '#a855f7',  border: 'rgba(168,85,247,0.3)', icon: '○' },
  workflow: { label: 'AI 工作流', bg: 'rgba(0,200,255,0.08)',   color: '#00c8ff',  border: 'rgba(0,200,255,0.25)', icon: '⟳' },
  news:     { label: 'AI 新闻',   bg: 'rgba(0,255,157,0.08)',   color: '#00ff9d',  border: 'rgba(0,255,157,0.25)', icon: '◉' },
}

/** 难度元数据 */
export const DIFF_META: Record<Difficulty, { label: string; cls: string; bg: string; color: string }> = {
  entry: { label: '入门', cls: 'diff-entry', bg: 'rgba(0,255,157,0.08)', color: '#00ff9d' },
  mid:   { label: '进阶', cls: 'diff-mid',   bg: 'rgba(251,191,36,0.08)', color: '#fbbf24' },
  adv:   { label: '专家', cls: 'diff-adv',   bg: 'rgba(168,85,247,0.08)', color: '#a855f7' },
}

/** 菜单项 —— 侧边栏导航使用 */
export interface MenuItem {
  key: string
  label: string
  icon?: React.ReactNode
  path: string
}
