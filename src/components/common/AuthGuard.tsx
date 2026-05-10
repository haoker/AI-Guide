// ========== 路由权限守卫 ==========

import { useState, useEffect } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { Spin } from 'antd'
import { useAuthStore } from '@/stores/useAuthStore'

interface AuthGuardProps {
  children: React.ReactNode
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const token = useAuthStore((s) => s.token)
  const location = useLocation()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // 等待 Supabase session 恢复完成（页面刷新时 token 初始为 null）
    const timer = setTimeout(() => setReady(true), 300)
    return () => clearTimeout(timer)
  }, [])

  // session 恢复中，显示 loading 避免闪烁跳转到 /login
  if (!ready) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Spin size="large" />
      </div>
    )
  }

  if (!token) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />
  }

  return <>{children}</>
}
