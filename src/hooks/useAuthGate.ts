// ========== 权限门控 Hook ==========

import { useState, useCallback } from 'react'
import { useAuthStore } from '@/stores/useAuthStore'

/**
 * 用于需要登录才能执行的操作。
 *
 * 用法：
 *   const { guard } = useAuthGate()
 *   const handleClick = () => {
 *     guard(() => {
 *       // 登录后执行的操作
 *     })
 *   }
 *
 * @returns guard 函数 —— 已登录时直接执行回调，未登录时弹出 AuthPrompt
 */
export function useAuthGate() {
  const [showPrompt, setShowPrompt] = useState(false)
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)
  const token = useAuthStore((s) => s.token)

  const guard = useCallback(
    (action: () => void) => {
      if (token) {
        action()
      } else {
        setPendingAction(() => action)
        setShowPrompt(true)
      }
    },
    [token],
  )

  // 关闭弹窗时不清除 pendingAction，这样用户登录后可以继续执行
  const closePrompt = useCallback(() => {
    setShowPrompt(false)
  }, [])

  return {
    guard,
    showPrompt,
    closePrompt,
    pendingAction,
  }
}
