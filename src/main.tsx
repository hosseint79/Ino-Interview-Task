import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { QueryClientProvider } from '@tanstack/react-query'
import './index.css'
import App from './App.tsx'
import { queryClient } from './app/query-client.ts'
import { ThemeProvider } from './contexts/theme/theme-context.tsx'
import { initializeTheme } from './contexts/theme/theme.ts'
import { ContentModalProvider } from './components/content-detail/content-modal/content-modal-context'

const initialTheme = initializeTheme()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider initialTheme={initialTheme}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>
          <ContentModalProvider>
            <App />
          </ContentModalProvider>
        </BrowserRouter>
      </QueryClientProvider>
    </ThemeProvider>
  </StrictMode>,
)
