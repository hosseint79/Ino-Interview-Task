import { useContent } from '../../../services/apis/content/content.api'
import { Modal } from '../../shared/modal/modal'
import { ContentDetails } from './content-details/content-details'
import type { ContentModalProperties } from './content-modal.types'

const ContentModal = ({ item, onClose }: ContentModalProperties) => {
  const { data: selectedItem = item } = useContent(item.id, false)

  return (
    <Modal label="Content details" onClose={onClose}>
      <div className="h-full min-h-0 w-full overflow-y-auto bg-black">
        <ContentDetails item={selectedItem} />
      </div>
    </Modal>
  )
}
export { ContentModal }
