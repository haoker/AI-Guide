// ========== 搜索栏 —— 支持 ⌘K 快捷键 ==========

import { useEffect, useRef } from 'react'
import './SearchBar.css'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null)

  // ⌘K / Ctrl+K 聚焦搜索框，Esc 失焦
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
      }
      if (e.key === 'Escape') {
        inputRef.current?.blur()
      }
    }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [])

  return (
    <div className="search-wrap">
      {/* 搜索图标 */}
      <svg
        className="search-icon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
      </svg>

      <input
        ref={inputRef}
        type="text"
        className="search-input"
        placeholder="搜索工具、教程、提示词…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        autoComplete="off"
      />

      {/* 快捷键提示 */}
      <span className="search-kbd">⌘K</span>
    </div>
  )
}
