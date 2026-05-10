// ========== 路由配置 ==========

import { lazy, Suspense } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import { Spin } from 'antd'
import MainLayout from '@/components/layout/MainLayout'
import AuthGuard from '@/components/common/AuthGuard'

const Login     = lazy(() => import('@/pages/login'))
const Dashboard = lazy(() => import('@/pages/dashboard'))
const Tools     = lazy(() => import('@/pages/tools'))
const Prompts   = lazy(() => import('@/pages/prompts'))
const Tutorials = lazy(() => import('@/pages/tutorials'))
const Websites  = lazy(() => import('@/pages/websites'))
const Workflows = lazy(() => import('@/pages/workflows'))
const News      = lazy(() => import('@/pages/news'))

function LazyFallback() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: 200 }}>
      <Spin size="large" />
    </div>
  )
}

function LazyPage({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<LazyFallback />}>{children}</Suspense>
}

/**
 * 路由表：
 *   /           → 导航页（Hero + 全部资源筛选 + 侧边栏）
 *   /login      → 登录页
 *   /tools 等   → 各分类独立页面（保留，方便直接链接）
 */
export const router = createBrowserRouter([
  {
    path: '/login',
    element: <LazyPage><Login /></LazyPage>,
  },
  {
    path: '/',
    element: <AuthGuard><MainLayout /></AuthGuard>,
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },
      { path: 'dashboard', element: <LazyPage><Dashboard /></LazyPage> },
      { path: 'tools',     element: <LazyPage><Tools /></LazyPage> },
      { path: 'prompts',   element: <LazyPage><Prompts /></LazyPage> },
      { path: 'tutorials', element: <LazyPage><Tutorials /></LazyPage> },
      { path: 'websites',  element: <LazyPage><Websites /></LazyPage> },
      { path: 'workflows', element: <LazyPage><Workflows /></LazyPage> },
      { path: 'news',      element: <LazyPage><News /></LazyPage> },
    ],
  },
])
