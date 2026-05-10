// ========== AI 工具 ==========

import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Spin, Alert } from 'antd'
import ResourceCard from '@/components/common/ResourceCard'
import { useResources } from '@/hooks/useResources'
import type { ViewMode } from '@/types'
import '../shared-page.css'

export default function Tools() {
  const navigate = useNavigate()
  const { resources, loading, error } = useResources('tool')
  const items = useMemo(() => resources, [resources])

  return (
    <div className="shared-page">
      <div className="shared-page-header">
        <button className="back-link" onClick={() => navigate('/dashboard')}>
          ← 返回导航
        </button>
        <h2>AI 工具</h2>
        <p className="shared-page-count">{loading ? '加载中…' : `${items.length} 个资源`}</p>
      </div>
      {loading && <Spin size="large" style={{ display: 'block', margin: '40px auto' }} />}
      {error && <Alert type="error" message={error.message} showIcon />}
      {!loading && !error && (
        <div className="shared-grid">
          {items.map((r) => (
            <ResourceCard key={r.id} resource={r} viewMode={'grid' as ViewMode} />
          ))}
        </div>
      )}
    </div>
  )
}
