import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// 集成 Sentry（可选）
// import * as Sentry from '@sentry/react'
// import { BrowserTracing } from '@sentry/tracing'

// 集成 PostHog（可选）
// import posthog from 'posthog-js'

// 集成 Clerk（可选）
// import { ClerkProvider } from '@clerk/clerk-react'

// 初始化 Sentry（可选）
// if (import.meta.env.VITE_SENTRY_DSN) {
//   Sentry.init({
//     dsn: import.meta.env.VITE_SENTRY_DSN,
//     integrations: [new BrowserTracing() as any],
//     tracesSampleRate: 1.0,
//   })
// }

// 初始化 PostHog（可选）
// if (import.meta.env.VITE_POSTHOG_KEY) {
//   posthog.init(import.meta.env.VITE_POSTHOG_KEY, {
//     api_host: 'https://app.posthog.com',
//     capture_pageview: true,
//     capture_pageleave: true,
//   })
// }

// 直接渲染 App，不依赖外部服务
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
