// ========== 侧边导航栏 ==========

import { useNavigate, useLocation } from 'react-router-dom'
import { Layout, Menu } from 'antd'
import {
  DashboardOutlined,
  ToolOutlined,
  FormOutlined,
  BookOutlined,
  GlobalOutlined,
  ApartmentOutlined,
  FundOutlined,
} from '@ant-design/icons'
import type { MenuItem } from '@/types'

const { Sider } = Layout

// 菜单配置 —— 集中管理，新增模块在此处添加即可
const menuItems: MenuItem[] = [
  { key: '/dashboard', label: '导航页',   icon: <DashboardOutlined />,   path: '/dashboard' },
  { key: '/tools',     label: 'AI工具',    icon: <ToolOutlined />,        path: '/tools' },
  { key: '/prompts',   label: 'AI提示词',  icon: <FormOutlined />,        path: '/prompts' },
  { key: '/tutorials', label: 'AI教程',    icon: <BookOutlined />,        path: '/tutorials' },
  { key: '/websites',  label: 'AI网站',    icon: <GlobalOutlined />,      path: '/websites' },
  { key: '/workflows', label: 'AI工作流',  icon: <ApartmentOutlined />,   path: '/workflows' },
  { key: '/news',      label: 'AI新闻',    icon: <FundOutlined />,        path: '/news' },
]

interface SidebarProps {
  collapsed: boolean
  onCollapse: (collapsed: boolean) => void
}

export default function Sidebar({ collapsed, onCollapse }: SidebarProps) {
  const navigate = useNavigate()
  const location = useLocation()

  // 标记当前高亮的菜单项
  const selectedKey = '/' + location.pathname.split('/')[1]

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      style={{ background: '#001529' }}
    >
      {/* Logo 区 */}
      <div
        style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#fff',
          fontSize: collapsed ? 16 : 20,
          fontWeight: 700,
          borderBottom: '1px solid rgba(255,255,255,0.1)',
        }}
      >
        {collapsed ? 'AI' : 'AI学习导航'}
      </div>

      {/* 菜单 */}
      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[selectedKey]}
        items={menuItems.map((item) => ({
          key: item.key,
          icon: item.icon,
          label: item.label,
        }))}
        onClick={({ key }) => navigate(key)}
        style={{ borderInlineEnd: 'none' }}
      />
    </Sider>
  )
}
