/**
 * @deprecated 已迁移到 Supabase，请使用 src/api/resources.ts 和 src/lib/supabase.ts
 *
 * 保留此文件作为参考：若未来需要对接其他 REST API，可基于此封装扩展。
 */

const BASE_URL = '/api' // 后端 API 前缀，Vite 代理会转发到实际服务

/** 后端统一响应包裹 */
export interface ApiResponse<T = unknown> {
  code: number
  data: T
  message: string
}

class Request {
  private baseURL: string

  constructor(baseURL: string) {
    this.baseURL = baseURL
  }

  /** 通用请求方法 */
  private async request<T>(url: string, options?: RequestInit): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseURL}${url}`, {
      headers: {
        'Content-Type': 'application/json',
        // Authorization: `Bearer ${token}` — 后续在此注入 token
      },
      ...options,
    })

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`)
    }

    return response.json()
  }

  /** GET 请求 */
  get<T>(url: string) {
    return this.request<T>(url, { method: 'GET' })
  }

  /** POST 请求 */
  post<T>(url: string, data?: unknown) {
    return this.request<T>(url, {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  /** PUT 请求 */
  put<T>(url: string, data?: unknown) {
    return this.request<T>(url, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  /** DELETE 请求 */
  delete<T>(url: string) {
    return this.request<T>(url, { method: 'DELETE' })
  }
}

const http = new Request(BASE_URL)

export default http
