import { createContext, useContext } from 'react'
import type { ExploreItem } from '../../services/explore-types'

const ContentModalContext = createContext<((item: ExploreItem) => void) | null>(null)

const useContentModal = () => {
  const open = useContext(ContentModalContext)
  if (!open) throw new Error('ContentModalProvider is missing.')
  return open
}

export { ContentModalContext, useContentModal }
