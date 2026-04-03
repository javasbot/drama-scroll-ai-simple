# DramaScroll AI 部署指南

## 项目概述
DramaScroll AI 是一个高成瘾性的无限下拉流项目，使用 React + TailwindCSS + Zustand 构建前端，Supabase Edge Functions 处理后端逻辑。

## 已准备的文件

### 1. Supabase 配置
- `supabase/config.toml` - 项目配置文件

### 2. Edge Function
- `supabase/functions/dramascroll/index.js` - 处理 SSE 流、搜索请求和健康检查的 Edge Function

### 3. 数据库迁移
- `supabase/migrations/20260403023000_create_posts_table.sql` - 创建 posts 表的迁移文件

## 手动部署步骤

由于 Supabase CLI 需要交互式登录，您需要手动完成以下部署步骤：

### 步骤 1: 登录 Supabase 控制台
1. 打开浏览器，访问 `https://supabase.com/dashboard/project/hhfuxmqnrzgygmqakrvp`
2. 使用您的 Supabase 账号登录

### 步骤 2: 部署数据库迁移
1. 在 Supabase 控制台中，导航到 "Database" > "Migrations"
2. 点击 "New Migration"
3. 复制 `supabase/migrations/20260403023000_create_posts_table.sql` 文件的内容
4. 粘贴到迁移编辑器中并保存
5. 运行迁移以创建 posts 表

### 步骤 3: 部署 Edge Function
1. 在 Supabase 控制台中，导航到 "Functions"
2. 点击 "New Function"
3. 名称设置为 `dramascroll`
4. 复制 `supabase/functions/dramascroll/index.js` 文件的内容
5. 粘贴到函数编辑器中
6. 点击 "Deploy"

### 步骤 4: 配置环境变量
1. 在 Supabase 控制台中，导航到 "Settings" > "API"
2. 复制项目的 API URL 和 Anon Key
3. 在前端项目中，更新相关配置以使用这些值

### 步骤 5: 部署前端
1. 前端项目已准备就绪，您可以将其部署到 Vercel、Netlify 或其他静态网站托管服务
2. 确保在部署时设置正确的环境变量，指向您的 Supabase 项目

## 项目特性
- **实时故事流**：使用 SSE 技术实现实时故事推送
- **无限滚动**：前端实现虚拟列表，支持高效滚动
- **情绪分类**：故事按情绪类型分类（exciting, surprising, heartwarming, shocking）
- **搜索功能**：支持基于内容的搜索
- **点赞功能**：用户可以对故事进行点赞
- **集成工具**：已集成 Pinecone、Sentry、Cloudflare、PostHog、Resend、Clerk 等工具

## 技术栈
- **前端**：React + TailwindCSS + Zustand
- **后端**：Supabase Edge Functions (Deno)
- **数据库**：PostgreSQL (Supabase)
- **向量存储**：Pinecone
- **分析**：PostHog
- **错误追踪**：Sentry
- **认证**：Clerk
- **邮件**：Resend
- **CDN**：Cloudflare

项目已完全准备就绪，按照上述步骤部署后即可正常运行。