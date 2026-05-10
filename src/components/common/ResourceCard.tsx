// ========== 资源卡片 —— 赛博朋克风格，网格/列表双模式 ==========

import { TYPE_META, DIFF_META } from '@/types'
import type { AIResource, ViewMode } from '@/types'
import './ResourceCard.css'

interface ResourceCardProps {
  resource: AIResource
  viewMode: ViewMode
}

export default function ResourceCard({ resource, viewMode }: ResourceCardProps) {
  const tm = TYPE_META[resource.type]
  const dm = DIFF_META[resource.diff]
  const isList = viewMode === 'list'

  return (
    <a
      href={resource.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`res-card${isList ? ' list-mode' : ''}`}
    >
      {/* 扫描线动画 */}
      <div className="scan-line" />

      {/* ---- 头部：图标 + 标题 + 类型徽章 ---- */}
      <div className="card-header">
        <div
          className="card-icon"
          style={{
            background: resource.iconBg,
            color: resource.iconColor,
            borderColor: resource.iconBorder,
          }}
        >
          {resource.icon}
        </div>
        <div className="card-title-wrap">
          <div className="card-title">{resource.title}</div>
          <span
            className="type-badge"
            style={{ background: tm.bg, color: tm.color, borderColor: tm.border }}
          >
            {tm.label}
          </span>
        </div>
      </div>

      {/* ---- 主体：描述 + 标签 ---- */}
      <div className="card-body">
        <p className="card-desc">{resource.description}</p>
        <div className="card-tags">
          {resource.tags.map((t) => (
            <span key={t} className="tag">{t}</span>
          ))}
        </div>
      </div>

      {/* ---- 底部：难度 + 热度 + 访问按钮 ---- */}
      <div className="card-footer">
        <div className="card-meta">
          <span
            className={`diff-badge ${dm.cls}`}
            style={{ background: dm.bg, color: dm.color }}
          >
            {dm.label}
          </span>
          <span className="meta-item">
            <svg viewBox="0 0 16 16" fill="currentColor" width="11" height="11">
              <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25z" />
            </svg>
            {(resource.hot / 1000).toFixed(1)}k
          </span>
        </div>

        <span
          className="visit-btn"
          onClick={(e) => {
            e.preventDefault()
            window.open(resource.url, '_blank', 'noopener')
          }}
        >
          <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" width="11" height="11">
            <path d="M2 10 10 2M5 2h5v5" />
          </svg>
          访问
        </span>
      </div>
    </a>
  )
}
