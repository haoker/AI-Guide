// ========== 赛博朋克导航栏 ==========

import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '@/stores/useAuthStore'
import { useAppStore } from '@/stores/useAppStore'
import type { ThemeMode } from '@/stores/useAppStore'
import './Header.css'

export default function Header() {
  const navigate = useNavigate()
  const { token, logout } = useAuthStore()
  const { theme, setTheme } = useAppStore()

  const toggleTheme = () => setTheme(theme === 'dark' ? 'light' : 'dark')

  return (
    <nav className="site-nav">
      <a className="nav-logo" onClick={() => navigate('/')}>
        <span>AI</span> 学习导航
      </a>

      <div className="nav-right">
        <button className="theme-toggle" onClick={toggleTheme} title={theme === 'dark' ? '切换浅色' : '切换深色'}>
          {theme === 'dark' ? (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <circle cx="12" cy="12" r="5" />
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="16" height="16">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          )}
        </button>
        {!token ? (
          <>
            <button className="btn-ghost" onClick={() => navigate('/login')}>
              登录
            </button>
            <button className="btn-primary" onClick={() => navigate('/')}>
              + 提交资源
            </button>
          </>
        ) : (
          <>
            <span style={{ fontSize: 13, color: 'var(--text-muted)', marginRight: 8 }}>
              {useAuthStore.getState().user?.email}
            </span>
            <button className="btn-ghost" onClick={() => { logout(); navigate('/'); }}>
              退出
            </button>
            <button className="btn-primary" onClick={() => navigate('/')}>
              + 提交资源
            </button>
          </>
        )}
      </div>

      {/* 注入按钮样式 */}
      <style>{`
        .btn-primary {
          padding: 6px 18px;
          border: 1px solid var(--cyan);
          border-radius: var(--radius-sm);
          background: var(--cyan-dim);
          color: var(--cyan);
          font-size: 13px; cursor: pointer;
          font-family: 'Rajdhani', sans-serif;
          font-weight: 600; letter-spacing: 0.08em;
          text-transform: uppercase;
          transition: all 0.2s;
        }
        .btn-primary:hover {
          background: var(--cyan); color: var(--bg);
          box-shadow: var(--cyan-glow);
        }
      `}</style>
    </nav>
  )
}
