import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// 集成 Sentry
import * as Sentry from '@sentry/react'
import { BrowserTracing } from '@sentry/tracing'

// 集成 PostHog
import posthog from 'posthog-js'

// 集成 Clerk
import { ClerkProvider } from '@clerk/clerk-react'

// 初始化 Sentry
Sentry.init({
  dsn: import.meta.env.VITE_SENTRY_DSN || '',
  integrations: [new BrowserTracing() as any],
  tracesSampleRate: 1.0,
})

// 初始化 PostHog
posthog.init(import.meta.env.VITE_POSTHOG_KEY || '', {
  api_host: 'https://app.posthog.com',
  capture_pageview: true,
  capture_pageleave: true,
})

//  Clerk 发布者键
const clerkPublishableKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY || ''

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ClerkProvider publishableKey={clerkPublishableKey}>
      <App />
    </ClerkProvider>
  </StrictMode>,
)
