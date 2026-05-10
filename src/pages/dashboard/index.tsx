// ========== 导航页 —— Hero + 搜索 + 侧边栏筛选 + 资源网格 ==========

import { useState, useMemo } from 'react'
import { Spin, Alert } from 'antd'
import SearchBar from '@/components/common/SearchBar'
import ResourceCard from '@/components/common/ResourceCard'
import SubmitModal from '@/components/common/SubmitModal'
import { useResources, computeTypeCounts, computePopularTags } from '@/hooks/useResources'
import { TYPE_META, DIFF_META } from '@/types'
import type { Difficulty, ViewMode, SortMode } from '@/types'
import './dashboard.css'

export default function Dashboard() {
  const [searchQ, setSearchQ] = useState('')
  const [activeType, setActiveType] = useState<string>('all')
  const [activeDiffs, setActiveDiffs] = useState<Set<Difficulty>>(new Set())
  const [activeTag, setActiveTag] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>('grid')
  const [sortMode, setSortMode] = useState<SortMode>('newest')
  const [submitOpen, setSubmitOpen] = useState(false)

  const { resources, loading, error } = useResources()

  const typeCounts = useMemo(() => computeTypeCounts(resources), [resources])
  const popularTags = useMemo(() => computePopularTags(resources), [resources])

  // ===== 筛选 + 排序 =====
  const filtered = useMemo(() => {
    let arr = resources

    if (activeType !== 'all') {
      arr = arr.filter((r) => r.type === activeType)
    }
    if (activeDiffs.size > 0) {
      arr = arr.filter((r) => activeDiffs.has(r.diff))
    }
    if (activeTag) {
      arr = arr.filter((r) => r.tags.includes(activeTag))
    }
    if (searchQ) {
      const q = searchQ.toLowerCase()
      arr = arr.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q) ||
          r.tags.some((t) => t.toLowerCase().includes(q)),
      )
    }

    return [...arr].sort((a, b) => {
      if (sortMode === 'hot') return b.hot - a.hot
      if (sortMode === 'az') return a.title.localeCompare(b.title, 'zh')
      return new Date(b.date).getTime() - new Date(a.date).getTime()
    })
  }, [resources, activeType, activeDiffs, activeTag, searchQ, sortMode])

  const toggleDiff = (d: Difficulty) => {
    setActiveDiffs((prev) => {
      const next = new Set(prev)
      next.has(d) ? next.delete(d) : next.add(d)
      return next
    })
  }

  const toggleTag = (tag: string) => {
    setActiveTag((prev) => (prev === tag ? null : tag))
  }

  return (
    <div>
      {/* ====== Hero ====== */}
      <section className="hero-section">
        <div className="hero-glow" />
        <div className="hero-label">System Online · 持续更新</div>
        <h1>发现最好的<br /><span className="glow-word">AI 学习资源</span></h1>
        <p className="hero-sub">
          精选 AI 工具、提示词、教程、工作流与最新资讯<br />帮助你快速找到真正有价值的内容
        </p>

        <SearchBar value={searchQ} onChange={setSearchQ} />

        <div className="stats-bar">
          <div className="stat-item">
            <span className="stat-num">{loading ? '--' : resources.length}</span>
            <div className="stat-label">精选资源</div>
          </div>
          <div className="stat-item">
            <span className="stat-num">6</span>
            <div className="stat-label">资源分类</div>
          </div>
          <div className="stat-item">
            <span className="stat-num">每周</span>
            <div className="stat-label">持续更新</div>
          </div>
        </div>
      </section>

      {/* ====== 加载 / 错误状态 ====== */}
      {loading && (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
          <Spin size="large" />
        </div>
      )}
      {error && (
        <Alert
          type="error"
          message="加载失败"
          description={error.message}
          style={{ margin: '20px 0' }}
          showIcon
        />
      )}

      {/* ====== 主布局：侧边栏 + 内容 ====== */}
      {!loading && !error && (
        <div className="layout">
          {/* ---- 侧边栏 ---- */}
          <aside className="sidebar">
            <div className="sidebar-section">
              <div className="sidebar-title">资源类型</div>
              <button
                className={`filter-btn${activeType === 'all' ? ' active' : ''}`}
                onClick={() => setActiveType('all')}
              >
                <span className="filter-icon">✦</span> 全部
                <span className="filter-count">{typeCounts.all}</span>
              </button>
              {Object.entries(TYPE_META).map(([key, meta]) => (
                <button
                  key={key}
                  className={`filter-btn${activeType === key ? ' active' : ''}`}
                  onClick={() => setActiveType(key)}
                >
                  <span className="filter-icon">{meta.icon}</span> {meta.label}
                  <span className="filter-count">{typeCounts[key] ?? 0}</span>
                </button>
              ))}
            </div>

            <div className="sidebar-section">
              <div className="sidebar-title">难度</div>
              <div className="difficulty-btns">
                {Object.entries(DIFF_META).map(([key, meta]) => (
                  <button
                    key={key}
                    className={`diff-btn${activeDiffs.has(key as Difficulty) ? ' active-' + meta.cls.split('-')[1] : ''}`}
                    onClick={() => toggleDiff(key as Difficulty)}
                    style={
                      activeDiffs.has(key as Difficulty)
                        ? { background: meta.bg, color: meta.color, borderColor: meta.bg }
                        : undefined
                    }
                  >
                    {meta.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="sidebar-section">
              <div className="sidebar-title">热门标签</div>
              <div className="tag-cloud">
                {popularTags.map(([tag]) => (
                  <button
                    key={tag}
                    className={`tag-filter${activeTag === tag ? ' active' : ''}`}
                    onClick={() => toggleTag(tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* ---- 主内容 ---- */}
          <main className="main-content">
            <div className="content-header">
              <p className="result-count">
                {'//'} 共 <strong>{filtered.length}</strong> 个资源
              </p>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <select
                  className="sort-select"
                  value={sortMode}
                  onChange={(e) => setSortMode(e.target.value as SortMode)}
                >
                  <option value="newest">最新</option>
                  <option value="hot">最热门</option>
                  <option value="az">名称 A-Z</option>
                </select>

                <div className="view-toggle">
                  <button
                    className={`view-btn${viewMode === 'grid' ? ' active' : ''}`}
                    onClick={() => setViewMode('grid')}
                    title="网格视图"
                  >
                    <svg viewBox="0 0 16 16" fill="currentColor" width="15" height="15">
                      <rect x="1" y="1" width="6" height="6" rx="1" />
                      <rect x="9" y="1" width="6" height="6" rx="1" />
                      <rect x="1" y="9" width="6" height="6" rx="1" />
                      <rect x="9" y="9" width="6" height="6" rx="1" />
                    </svg>
                  </button>
                  <button
                    className={`view-btn${viewMode === 'list' ? ' active' : ''}`}
                    onClick={() => setViewMode('list')}
                    title="列表视图"
                  >
                    <svg viewBox="0 0 16 16" fill="currentColor" width="15" height="15">
                      <rect x="1" y="2" width="14" height="2.5" rx="1" />
                      <rect x="1" y="6.75" width="14" height="2.5" rx="1" />
                      <rect x="1" y="11.5" width="14" height="2.5" rx="1" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            <div className={`cards-grid${viewMode === 'list' ? ' list-view' : ''}`}>
              {filtered.length === 0 ? (
                <div className="empty-state">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" width="48" height="48">
                    <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                  </svg>
                  <p>{'//'} NO RESULTS FOUND</p>
                </div>
              ) : (
                filtered.map((r) => (
                  <ResourceCard key={r.id} resource={r} viewMode={viewMode} />
                ))
              )}
            </div>

            <div className="submit-banner">
              <div className="banner-corner tl" />
              <div className="banner-corner br" />
              <div className="banner-text">
                <h3>发现了好资源？</h3>
                <p>欢迎向社区提交，帮助更多人找到优质 AI 学习内容。</p>
              </div>
              <button className="btn-submit-banner" onClick={() => setSubmitOpen(true)}>
                提交资源 →
              </button>
            </div>
          </main>
        </div>
      )}

      <SubmitModal open={submitOpen} onClose={() => setSubmitOpen(false)} />
    </div>
  )
}
