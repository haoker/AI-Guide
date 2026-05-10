import { useState, useEffect } from 'react'
import { fetchResources } from '@/api/resources'
import type { AIResource } from '@/types'

export function useResources(type?: string) {
  const [resources, setResources] = useState<AIResource[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<Error | null>(null)

  useEffect(() => {
    setLoading(true)
    fetchResources(type)
      .then(setResources)
      .catch(setError)
      .finally(() => setLoading(false))
  }, [type])

  return { resources, loading, error }
}

/** 从资源列表中计算类型计数 */
export function computeTypeCounts(resources: AIResource[]): Record<string, number> {
  const counts: Record<string, number> = { all: resources.length }
  for (const r of resources) {
    counts[r.type] = (counts[r.type] || 0) + 1
  }
  return counts
}

/** 从资源列表中计算热门标签 */
export function computePopularTags(resources: AIResource[], limit = 12): [string, number][] {
  const freq: Record<string, number> = {}
  for (const r of resources) {
    for (const t of r.tags) {
      freq[t] = (freq[t] || 0) + 1
    }
  }
  return Object.entries(freq)
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
}
