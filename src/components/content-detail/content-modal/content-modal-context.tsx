import { useState, type ReactNode } from 'react'
import { ContentModal } from './content-modal'
import { ContentModalContext } from './use-content-modal'

const ContentModalProvider = ({ children }: { children: ReactNode }) => {
  const [contentId, setContentId] = useState<string | null>(null)

  return (
    <ContentModalContext.Provider value={setContentId}>
      {children}
      {contentId && (
        <ContentModal
          initialContentId={contentId}
          onClose={() => setContentId(null)}
        />
      )}
    </ContentModalContext.Provider>
  )
}

export { ContentModalProvider }
