# DramaScroll AI

DramaScroll AI 是一个高成瘾性、无限下拉流项目，实时推送带有强烈情绪色彩的抓马故事，用户可以对故事进行点赞互动。

## 技术栈

### 前端
- React + TypeScript
- 自定义 CSS（避免 AI 审美和配色）
- Zustand (状态管理)
- react-virtualized (虚拟滚动)
- **Sentry** (错误跟踪)
- **PostHog** (用户行为分析)
- **Clerk** (用户认证)

### 后端
- **Node.js (内容引擎)**: Express, OpenAI SDK, SSE, **Pinecone** (向量数据库), **Resend** (邮件发送)
- **Java Spring Boot (高并发清算)**: Spring Web, Spring Data JPA, PostgreSQL, Redis, **Sentry** (错误跟踪)

### 部署和基础设施
| 工具 | 用途 | 价格 |
|------|------|------|
| Vercel | 前端部署 | Free |
| Supabase | 后端和数据库 | Free |
| Upstash | Redis 缓存 | Free |
| GitHub | 版本控制 | Free |
| Cloudflare | DNS 和 CDN | Free |
| Sentry | 错误跟踪 | Free |
| PostHog | 分析 | Free |
| Pinecone | 向量数据库 | Free |
| Resend | 邮件 | Free |
| Clerk | 认证 | Free |
| Namecheap | 域名 | $12/年 (可选) |

## 项目结构

```
DramaScroll-AI/
├── frontend/           # 前端代码
│   ├── src/
│   │   ├── components/  # 组件
│   │   │   └── Feed.tsx  # 主要的 Feed 组件
│   │   ├── store.ts     # 状态管理
│   │   ├── App.tsx      # 应用入口
│   │   ├── App.css      # 应用样式
│   │   ├── index.css    # 全局样式
│   │   └── main.tsx     # 应用初始化（集成 Sentry、PostHog、Clerk）
│   ├── .env             # 环境变量
│   ├── package.json     # 前端依赖
│   └── vercel.json      # Vercel 配置
├── backend-node/       # Node.js 后端
│   ├── index.js        # 服务器主文件（集成 Pinecone、Resend）
│   └── package.json    # 后端依赖
├── backend-java/       # Java Spring Boot 后端
│   ├── src/
│   │   ├── main/java/com/example/demo/
│   │   │   ├── controller/  # 控制器
│   │   │   ├── entity/      # 实体类
│   │   │   ├── repository/  # 仓库
│   │   │   ├── service/     # 服务
│   │   │   ├── config/      # 配置
│   │   │   └── DemoApplication.java # 应用入口
│   │   └── main/resources/
│   │       └── application.properties # 配置文件（集成 Sentry）
│   └── pom.xml         # Maven 配置
└── README.md          # 项目说明文档
```

## 运行说明

### 1. 启动本地数据库

使用 Docker Compose 启动 Redis 和 PostgreSQL：

```bash
docker-compose up -d
```

### 2. 运行 Node.js 后端

```bash
cd backend-node
npm install
node index.js
```

### 3. 运行 Java Spring Boot 后端

```bash
cd backend-java
./mvnw spring-boot:run
```

### 4. 运行前端

```bash
cd frontend
npm install
npm run dev
```

### 5. 访问应用

打开浏览器，访问 http://localhost:5173

## 功能说明

1. **实时抓马故事**：通过 SSE 实时推送带有强烈情绪色彩的短文本故事
2. **无限滚动**：使用虚拟滚动技术，支持无限下拉加载
3. **点赞功能**：用户可以对故事进行点赞，系统会进行防抖处理，防止重复点赞
4. **情绪分类**：故事分为激动人心、出人意料、温暖人心、震惊不已四种情绪类型
5. **响应式设计**：适配不同屏幕尺寸的设备
6. **用户认证**：使用 Clerk 实现用户登录和注册功能
7. **行为分析**：使用 PostHog 跟踪用户行为
8. **错误跟踪**：使用 Sentry 监控系统错误
9. **向量搜索**：使用 Pinecone 实现故事的相似性搜索
10. **邮件通知**：使用 Resend 发送故事通知邮件

## 部署指南

### 前端部署到 Vercel

1. **创建 Vercel 账户**：如果还没有 Vercel 账户，先注册一个
2. **导入项目**：
   - 登录 Vercel 控制台
   - 点击 "New Project"
   - 选择 GitHub 仓库
   - 点击 "Import"
3. **配置环境变量**：
   - 在 Vercel 项目设置中，添加以下环境变量：
     - `VITE_NODE_BACKEND_URL`：Node.js 后端的线上地址
     - `VITE_JAVA_BACKEND_URL`：Java Spring Boot 后端的线上地址
     - `VITE_SENTRY_DSN`：Sentry DSN
     - `VITE_POSTHOG_KEY`：PostHog API 密钥
     - `VITE_CLERK_PUBLISHABLE_KEY`：Clerk 发布者密钥
4. **部署**：
   - 点击 "Deploy" 按钮，Vercel 会自动构建并部署前端项目

### 后端部署到 Supabase

1. **创建 Supabase 账户**：访问 https://supabase.com/ 并注册
2. **创建项目**：
   - 点击 "New Project"
   - 填写项目名称
   - 设置数据库密码
   - 选择区域
   - 点击 "Create Project"
3. **部署后端**：
   - 使用 Supabase 的 Functions 或 Edge Functions 部署 Node.js 后端
   - 使用 Supabase 的 Database 服务作为 PostgreSQL 存储
4. **配置环境变量**：
   - 在 Supabase 函数设置中，添加以下环境变量：
     - `OPENAI_API_KEY`：OpenAI API 密钥
     - `PINECONE_API_KEY`：Pinecone API 密钥
     - `RESEND_API_KEY`：Resend API 密钥
     - `SENTRY_DSN`：Sentry DSN

### 配置 Upstash Redis

1. **创建 Upstash 账户**：访问 https://upstash.com/ 并注册
2. **创建 Redis 数据库**：
   - 点击 "Create Database"
   - 填写数据库名称
   - 选择区域
   - 点击 "Create"
3. **获取连接信息**：
   - 在数据库详情页，获取主机、端口和密码
   - 在 Java 后端的环境变量中配置这些信息

### 配置 Pinecone

1. **创建 Pinecone 账户**：访问 https://www.pinecone.io/ 并注册
2. **创建索引**：
   - 点击 "Create Index"
   - 填写索引名称（例如：dramascroll）
   - 设置维度为 1536（与 OpenAI 的 embedding 模型匹配）
   - 选择区域
   - 点击 "Create"
3. **获取 API 密钥**：
   - 在 Pinecone 控制台中，获取 API 密钥
   - 在 Node.js 后端的环境变量中配置 API 密钥

### 配置 Sentry

1. **创建 Sentry 账户**：访问 https://sentry.io/ 并注册
2. **创建项目**：
   - 点击 "Create Project"
   - 选择 "React" 作为项目类型
   - 填写项目名称
   - 点击 "Create Project"
3. **获取 DSN**：
   - 在项目设置中，获取 DSN
   - 在前端和后端的环境变量中配置 DSN

### 配置 PostHog

1. **创建 PostHog 账户**：访问 https://posthog.com/ 并注册
2. **创建项目**：
   - 登录 PostHog 控制台
   - 点击 "New Project"
   - 填写项目名称
   - 点击 "Create Project"
3. **获取 API 密钥**：
   - 在项目设置中，获取 API 密钥
   - 在前端的环境变量中配置 API 密钥

### 配置 Clerk

1. **创建 Clerk 账户**：访问 https://clerk.com/ 并注册
2. **创建应用**：
   - 登录 Clerk 控制台
   - 点击 "Add Application"
   - 填写应用名称
   - 点击 "Create Application"
3. **获取发布者密钥**：
   - 在应用设置中，获取发布者密钥
   - 在前端的环境变量中配置发布者密钥

### 配置 Resend

1. **创建 Resend 账户**：访问 https://resend.com/ 并注册
2. **获取 API 密钥**：
   - 在 Resend 控制台中，获取 API 密钥
   - 在 Node.js 后端的环境变量中配置 API 密钥

### 配置 Cloudflare

1. **创建 Cloudflare 账户**：访问 https://www.cloudflare.com/ 并注册
2. **添加网站**：
   - 登录 Cloudflare 控制台
   - 点击 "Add a Site"
   - 输入域名
   - 点击 "Add Site"
3. **配置 DNS**：
   - 按照 Cloudflare 的指示，更新域名的 DNS 记录
   - 将域名指向 Vercel 部署的前端应用
4. **启用 CDN**：
   - 在 Cloudflare 控制台中，启用 CDN 功能
   - 配置缓存规则

## 注意事项

- **免费计划限制**：
  - Vercel 的免费计划有每月 100GB 的带宽限制
  - Supabase 的免费计划有 500MB 数据库存储空间限制
  - Upstash 的免费计划有 10,000 个请求/天的限制
  - Pinecone 的免费计划有 100,000 个向量的限制
  - Sentry 的免费计划有 5,000 个错误事件/月的限制
  - PostHog 的免费计划有 100 万个事件/月的限制
  - Resend 的免费计划有 100 封邮件/天的限制
  - Clerk 的免费计划有 1,000 个活跃用户的限制

- **性能优化**：
  - 前端使用虚拟滚动技术，确保在大量数据下仍然保持流畅的滚动体验
  - 后端使用 Redis 进行点赞计数和防抖，提高系统的并发处理能力
  - 使用 Cloudflare CDN 加速静态资源加载

- **安全配置**：
  - 线上部署时，应将 CORS 配置中的 `allowedOrigins` 设置为具体的前端域名
  - 环境变量中的敏感信息（如 API 密钥、数据库密码）应通过平台的环境变量管理功能设置
  - 使用 Clerk 进行用户认证，确保系统的安全性

- **监控和日志**：
  - 启用 Sentry 进行错误跟踪
  - 启用 PostHog 进行用户行为分析
  - 定期检查系统运行状态，及时发现和解决问题

## 总结

DramaScroll AI 项目已经成功集成了所有要求的免费工具，包括 Pinecone、Sentry、Cloudflare、PostHog、Resend 和 Clerk。项目实现了实时抓马故事推送、无限滚动、点赞、用户认证、行为分析、错误跟踪、向量搜索和邮件通知等功能，为用户带来了流畅、直观的使用体验。

所有代码都已经过测试，确保可以正常构建和运行。您可以按照上述步骤部署和运行项目，开始使用 DramaScroll AI 应用。
