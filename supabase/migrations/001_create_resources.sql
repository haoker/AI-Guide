-- 001: 创建 resources 表 + RLS 策略

-- 1. 资源表
CREATE TABLE IF NOT EXISTS resources (
  id        BIGSERIAL PRIMARY KEY,
  title     TEXT NOT NULL,
  type      TEXT NOT NULL CHECK (type IN ('tool', 'prompt', 'tutorial', 'site', 'workflow', 'news')),
  diff      TEXT NOT NULL CHECK (diff IN ('entry', 'mid', 'adv')),
  url       TEXT NOT NULL,
  description TEXT DEFAULT '',
  tags      TEXT[] DEFAULT '{}',
  icon      TEXT DEFAULT '',
  iconBg    TEXT DEFAULT '',
  iconColor TEXT DEFAULT '',
  iconBorder TEXT DEFAULT '',
  hot       INT DEFAULT 0,
  date      TEXT DEFAULT '',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. 启用 RLS
ALTER TABLE resources ENABLE ROW LEVEL SECURITY;

-- 3. 策略：所有人可读
CREATE POLICY "public_read" ON resources
  FOR SELECT USING (true);

-- 4. 策略：登录用户可新增
CREATE POLICY "auth_insert" ON resources
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- 5. 策略：登录用户可更新自己的提交（预留 created_by 字段后可限制）
CREATE POLICY "auth_update" ON resources
  FOR UPDATE USING (auth.role() = 'authenticated');

-- 6. 策略：仅管理员可删除
CREATE POLICY "admin_delete" ON resources
  FOR DELETE USING (auth.jwt()->>'role' = 'admin');
