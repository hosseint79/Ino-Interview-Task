import { useContent } from '../../../services/apis/content/content.api'
import { Modal } from '../../shared/modal/modal'
import { ContentReel } from './content-reel/content-reel'
import type { ContentModalProperties } from './content-modal.types'

const ContentModal = ({ initialContentId, onClose }: ContentModalProperties) => {
  const { data: selectedItem, isPending, isError, refetch } = useContent(initialContentId, true)
  return (
    <Modal label="Content details" onClose={onClose}>
      {selectedItem ? (
        <div className="h-full min-h-0 w-full overflow-y-auto bg-black"><ContentReel item={selectedItem} /></div>
      ) : isError ? (
        <div role="alert" className="m-auto text-center"><p>Could not load content.</p><button type="button" className="mt-3 underline" onClick={() => void refetch()}>Try again</button></div>
      ) : (
        <p role="status" className="m-auto">{isPending ? 'Loading content…' : 'Content unavailable.'}</p>
      )}
    </Modal>
  )
}
export { ContentModal }
