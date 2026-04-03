# DramaScroll AI

DramaScroll AI 是一个高成瘾性、无限下拉流项目，实时推送带有强烈情绪色彩的抓马故事，用户可以对故事进行点赞互动。

## 技术栈

### 前端
- React + TypeScript
- TailwindCSS
- Zustand (状态管理)
- react-virtualized (虚拟滚动)

### 后端
- **Node.js (内容引擎)**: Express, OpenAI SDK, SSE
- **Java Spring Boot (高并发清算)**: Spring Web, Spring Data JPA, PostgreSQL, Redis

### 数据存储
- **Redis**: 用于防抖和点赞计数
- **PostgreSQL**: 用于持久化存储

## 项目结构

```
DramaScroll-AI/
├── frontend/           # 前端代码
│   ├── src/
│   │   ├── components/  # 组件
│   │   │   └── Feed.tsx  # 主要的 Feed 组件
│   │   ├── store.ts     # 状态管理
│   │   ├── App.tsx      # 应用入口
│   │   └── index.css    # 样式文件
│   ├── package.json     # 前端依赖
│   └── tailwind.config.js # Tailwind 配置
├── backend-node/       # Node.js 后端
│   ├── index.js        # 服务器主文件
│   └── package.json    # 后端依赖
├── backend-java/       # Java Spring Boot 后端
│   ├── src/
│   │   ├── main/java/com/example/demo/
│   │   │   ├── controller/  # 控制器
│   │   │   ├── entity/      # 实体类
│   │   │   ├── repository/  # 仓库
│   │   │   ├── service/     # 服务
│   │   │   └── DemoApplication.java # 应用入口
│   │   └── main/resources/
│   │       └── application.properties # 配置文件
│   └── pom.xml         # Maven 配置
└── docker-compose.yml  # Docker 配置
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
4. **情绪分类**：故事分为 exciting、surprising、heartwarming、shocking 四种情绪类型

## 注意事项

- 本项目使用了模拟的 OpenAI API 调用，实际使用时需要配置真实的 API 密钥
- 点赞功能使用了固定的用户 ID，实际项目中应该从认证系统获取
- 本项目仅作为示例，实际生产环境需要添加更多的安全措施和错误处理
