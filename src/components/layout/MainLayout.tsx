// ========== 主布局 —— 粒子背景 + 顶部导航 + 内容 ==========

import { Outlet } from 'react-router-dom'
import ParticleCanvas from '@/components/common/ParticleCanvas'
import Header from './Header'

export default function MainLayout() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      {/* 粒子动画背景 */}
      <ParticleCanvas />

      {/* 顶部导航 */}
      <Header />

      {/* 页面内容 */}
      <Outlet />
    </div>
  )
}
