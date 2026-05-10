-- 002: 种子数据（可选，将 mockData 迁入 Supabase）

INSERT INTO resources (title, type, diff, url, description, tags, icon, iconBg, iconColor, iconBorder, hot, date) VALUES
('ChatGPT', 'tool', 'entry', 'https://chat.openai.com', 'OpenAI 旗下最流行的 AI 对话助手，支持文本生成、代码编写、问题解答等多种任务。', ARRAY['OpenAI', '对话', '免费'], 'C', 'rgba(0,255,157,0.1)', '#00ff9d', 'rgba(0,255,157,0.3)', 9800, '2024-01-15'),
('Claude', 'tool', 'entry', 'https://claude.ai', 'Anthropic 出品的 AI 助手，擅长长文本理解、写作与安全对话，支持 100K Token 上下文。', ARRAY['Anthropic', '写作', '安全'], 'A', 'rgba(168,85,247,0.1)', '#a855f7', 'rgba(168,85,247,0.3)', 8700, '2024-01-20'),
('Gemini', 'tool', 'entry', 'https://gemini.google.com', 'Google 最新多模态大模型，可处理文字、图像与代码，深度集成 Google 生态。', ARRAY['Google', '多模态', '免费'], 'G', 'rgba(0,200,255,0.1)', '#00c8ff', 'rgba(0,200,255,0.3)', 7200, '2024-02-01'),
('Midjourney', 'tool', 'mid', 'https://midjourney.com', '业界顶级 AI 图像生成工具，以极高的艺术质感闻名，通过 Discord 使用。', ARRAY['图像生成', '艺术', '付费'], 'M', 'rgba(251,191,36,0.1)', '#fbbf24', 'rgba(251,191,36,0.3)', 8100, '2024-01-10'),
('Cursor', 'tool', 'mid', 'https://cursor.sh', 'AI 原生代码编辑器，内置 GPT-4 与 Claude，支持代码补全、重构与对话式编程。', ARRAY['编程', '代码', '效率'], 'C', 'rgba(0,200,255,0.1)', '#00c8ff', 'rgba(0,200,255,0.3)', 6500, '2024-03-01'),
('Perplexity AI', 'tool', 'entry', 'https://perplexity.ai', 'AI 驱动的搜索引擎，实时联网检索并给出带引用来源的答案，替代传统搜索体验。', ARRAY['搜索', '联网', '引用'], 'P', 'rgba(0,255,157,0.1)', '#00ff9d', 'rgba(0,255,157,0.3)', 5900, '2024-02-15'),
('Prompt Engineering 完全指南', 'tutorial', 'entry', 'https://www.promptingguide.ai/zh', '系统学习提示词工程的权威中文指南，涵盖基础到高级技巧、各类模型适配方法。', ARRAY['提示词', '入门', '免费'], 'P', 'rgba(168,85,247,0.1)', '#a855f7', 'rgba(168,85,247,0.3)', 7800, '2024-01-25'),
('LangChain 实战教程', 'tutorial', 'mid', 'https://python.langchain.com/docs', '从零搭建基于 LangChain 的 RAG 应用，涵盖文档加载、向量存储、对话链构建。', ARRAY['LangChain', 'RAG', 'Python'], 'L', 'rgba(0,255,157,0.1)', '#00ff9d', 'rgba(0,255,157,0.3)', 5200, '2024-02-20'),
('吴恩达 AI 短课', 'tutorial', 'entry', 'https://www.deeplearning.ai/short-courses', 'DeepLearning.AI 出品的系列免费短课，每门约1小时，覆盖提示词、RAG、微调等核心技能。', ARRAY['课程', '吴恩达', '免费'], 'D', 'rgba(251,191,36,0.1)', '#fbbf24', 'rgba(251,191,36,0.3)', 9100, '2024-01-05'),
('动手学深度学习', 'tutorial', 'adv', 'https://zh.d2l.ai', '李沐主讲的互动式深度学习教材，配套代码可在浏览器中直接运行，中文版持续更新。', ARRAY['深度学习', '李沐', '中文'], 'D', 'rgba(0,200,255,0.1)', '#00c8ff', 'rgba(0,200,255,0.3)', 6300, '2024-01-12'),
('代码审查 Prompt 模板', 'prompt', 'mid', 'https://github.com/f/awesome-chatgpt-prompts', '专为代码审查设计的提示词，涵盖安全漏洞、性能问题、可读性改进等多个维度。', ARRAY['编程', '代码质量', '审查'], '代', 'rgba(0,200,255,0.08)', '#00c8ff', 'rgba(0,200,255,0.25)', 4100, '2024-02-10'),
('结构化写作提示词库', 'prompt', 'entry', 'https://github.com/PlexPt/awesome-chatgpt-prompts-zh', '中文提示词合集，涵盖报告写作、角色扮演、学术文章等场景，一键即用。', ARRAY['写作', '中文', '角色'], '结', 'rgba(0,255,157,0.08)', '#00ff9d', 'rgba(0,255,157,0.25)', 5600, '2024-02-05'),
('Hugging Face', 'site', 'mid', 'https://huggingface.co', 'AI 模型社区平台，托管数十万开源模型与数据集，是研究者和开发者的核心基础设施。', ARRAY['开源', '模型', '数据集'], 'H', 'rgba(251,191,36,0.1)', '#fbbf24', 'rgba(251,191,36,0.3)', 8800, '2024-01-08'),
('Papers With Code', 'site', 'adv', 'https://paperswithcode.com', '将 AI 论文与开源实现代码关联的平台，跟踪各任务 SOTA 排行榜，研究必备。', ARRAY['论文', 'SOTA', '研究'], 'P', 'rgba(168,85,247,0.1)', '#a855f7', 'rgba(168,85,247,0.3)', 4700, '2024-01-18'),
('AI 自动化内容发布流程', 'workflow', 'mid', 'https://n8n.io', '从选题到 AI 写作、图片生成、多平台排版发布的全自动工作流，基于 n8n 搭建。', ARRAY['自动化', '内容创作', '多平台'], '⚡', 'rgba(0,200,255,0.1)', '#00c8ff', 'rgba(0,200,255,0.3)', 3800, '2024-03-05'),
('OpenAI 发布 GPT-5 预览版', 'news', 'entry', 'https://openai.com/blog', 'OpenAI 在最新发布会上展示了 GPT-5 的预览版本，推理能力大幅提升，支持实时联网。', ARRAY['OpenAI', 'GPT-5', '发布'], 'O', 'rgba(0,255,157,0.1)', '#00ff9d', 'rgba(0,255,157,0.3)', 9900, '2024-03-10');
