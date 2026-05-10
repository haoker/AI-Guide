// ========== 认证状态管理（Supabase Auth）==========

import { create } from 'zustand'
import { supabase } from '@/lib/supabase'
import type { User } from '@supabase/supabase-js'

export type { User as UserInfo }

interface AuthState {
  user: User | null
  token: string | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isAuthenticated: () => boolean
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: null,

  login: async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    // token & user are set by the onAuthStateChange listener below
  },

  logout: () => {
    supabase.auth.signOut()
    set({ user: null, token: null })
  },

  isAuthenticated: () => get().token !== null,
}))

// ---- 初始化：从 Supabase 恢复 session，并监听认证状态变化 ----

supabase.auth.getSession().then(({ data: { session } }) => {
  if (session) {
    useAuthStore.setState({
      user: session.user,
      token: session.access_token,
    })
  }
})

supabase.auth.onAuthStateChange((_event, session) => {
  useAuthStore.setState({
    user: session?.user ?? null,
    token: session?.access_token ?? null,
  })
})
