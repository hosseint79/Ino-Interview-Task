import { useCallback, useState, type ReactNode } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { ContentModal } from '../../components/shared/content-modal/content-modal'
import type { ExploreItem } from '../../services/explore-types'
import { ContentModalContext } from './use-content-modal'

const ContentModalProvider = ({ children }: { children: ReactNode }) => {
  const [item, setItem] = useState<ExploreItem | null>(null)
  const queryClient = useQueryClient()

  const open = useCallback((selected: ExploreItem) => {
    queryClient.setQueryData(['content', selected.id], selected)
    setItem(selected)
  }, [queryClient])

  return (
    <ContentModalContext.Provider value={open}>
      {children}
      {item && <ContentModal item={item} onClose={() => setItem(null)} />}
    </ContentModalContext.Provider>
  )
}

export { ContentModalProvider }
