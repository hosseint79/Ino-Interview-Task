import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState, type ReactNode } from 'react'
import { ContentModalProvider } from '../src/contexts/content-modal/content-modal-context'
import { ThemeProvider } from '../src/contexts/theme/theme-context'

const AppProviders = ({ children }: { children: ReactNode }) => {
  const [queryClient] = useState(
    () => new QueryClient({ defaultOptions: { queries: { retry: false } } }),
  )

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider initialTheme="light">
        <ContentModalProvider>{children}</ContentModalProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}

export { AppProviders }
