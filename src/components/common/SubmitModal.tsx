// ========== 提交资源弹窗 ==========

import { useState } from 'react'
import { Modal, Input, Select, message } from 'antd'
import { TYPE_META, DIFF_META } from '@/types'
import type { ResourceType, Difficulty } from '@/types'
import { insertResource } from '@/api/resources'

interface SubmitModalProps {
  open: boolean
  onClose: () => void
}

export default function SubmitModal({ open, onClose }: SubmitModalProps) {
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [type, setType] = useState<ResourceType>('tool')
  const [diff, setDiff] = useState<Difficulty>('entry')
  const [desc, setDesc] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async () => {
    if (!name || !url) {
      message.warning('请填写资源名称和链接')
      return
    }
    setLoading(true)
    try {
      await insertResource({
        title: name,
        url,
        type,
        diff,
        description: desc,
        tags: [],
        icon: name[0] || '?',
        iconBg: TYPE_META[type].bg,
        iconColor: TYPE_META[type].color,
        iconBorder: TYPE_META[type].border,
        hot: 0,
        date: new Date().toISOString().split('T')[0],
      })
      onClose()
      message.success('提交成功，感谢贡献！')
      setName(''); setUrl(''); setDesc('')
    } catch (err) {
      message.error(err instanceof Error ? err.message : '提交失败')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      title="提交资源"
      open={open}
      onCancel={onClose}
      onOk={handleSubmit}
      confirmLoading={loading}
      okText="提交审核"
      cancelText="取消"
      centered
      destroyOnClose
    >
      <p style={{ color: '#6b6560', fontSize: 13, marginBottom: 20 }}>
        分享你发现的优质 AI 学习内容，经审核后将展示在导航中。
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <div>
          <label style={labelStyle}>资源名称 *</label>
          <Input
            placeholder="例：ChatGPT Prompt Engineering 课程"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label style={labelStyle}>资源链接 *</label>
          <Input
            placeholder="https://..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <div>
            <label style={labelStyle}>资源类型</label>
            <Select
              value={type}
              onChange={setType}
              style={{ width: '100%' }}
              options={Object.entries(TYPE_META).map(([k, v]) => ({ value: k, label: `${v.icon} ${v.label}` }))}
            />
          </div>
          <div>
            <label style={labelStyle}>难度</label>
            <Select
              value={diff}
              onChange={setDiff}
              style={{ width: '100%' }}
              options={Object.entries(DIFF_META).map(([k, v]) => ({ value: k, label: v.label }))}
            />
          </div>
        </div>
        <div>
          <label style={labelStyle}>简介</label>
          <Input.TextArea
            placeholder="简单描述这个资源的内容和价值…"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            rows={3}
          />
        </div>
      </div>
    </Modal>
  )
}

const labelStyle: React.CSSProperties = {
  fontSize: 13,
  fontWeight: 500,
  color: '#1a1714',
  display: 'block',
  marginBottom: 6,
}
