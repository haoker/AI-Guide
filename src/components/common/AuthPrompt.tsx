// ========== 登录提示弹窗 ==========

import { Modal, Button } from 'antd'
import { LockOutlined } from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'

interface AuthPromptProps {
  open: boolean
  onClose: () => void
  /** 提示文案 */
  description?: string
}

/**
 * 当用户点击需要登录才能使用的功能时，弹出此提示。
 * 提供两个选项：去登录 或 暂不登录继续浏览。
 */
export default function AuthPrompt({
  open,
  onClose,
  description = '此功能需要登录后才能使用',
}: AuthPromptProps) {
  const navigate = useNavigate()

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      width={400}
      closable={false}
    >
      <div style={{ textAlign: 'center', padding: '24px 0' }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: '#f0f5ff',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 16,
          }}
        >
          <LockOutlined style={{ fontSize: 28, color: '#1677ff' }} />
        </div>

        <h3 style={{ marginBottom: 8 }}>需要登录</h3>
        <p style={{ color: '#666', marginBottom: 32 }}>{description}</p>

        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Button onClick={onClose}>暂不登录</Button>
          <Button
            type="primary"
            onClick={() => {
              onClose()
              navigate('/login')
            }}
          >
            去登录
          </Button>
        </div>
      </div>
    </Modal>
  )
}

/** 配合使用的 Hook —— 快捷判断并弹出登录提示 */
export { useAuthGate } from '@/hooks/useAuthGate'
