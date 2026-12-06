import { createContext, useContext } from 'react'

const ContentModalContext = createContext<((id: string) => void) | null>(null)

const useContentModal = () => {
  const open = useContext(ContentModalContext)
  if (!open) throw new Error('ContentModalProvider is missing.')
  return open
}

export { ContentModalContext, useContentModal }
