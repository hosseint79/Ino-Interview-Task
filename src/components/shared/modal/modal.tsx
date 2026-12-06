import { XIcon } from '@phosphor-icons/react'
import { createPortal } from 'react-dom'
import { useModal } from './modal.hooks'
import type { ModalProperties } from './modal.types'

const Modal = ({ children, label, onClose }: ModalProperties) => {
  const { dialogRef, closing, close } = useModal(onClose)
  return createPortal(
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black transition-opacity duration-[180ms] motion-reduce:transition-none sm:bg-black/75 sm:p-6 ${
        closing ? 'opacity-0' : 'opacity-100 starting:opacity-0'
      }`}
      onClick={event => {
        if (event.target === event.currentTarget) close()
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={`relative flex h-full w-full flex-col overflow-hidden bg-background-primary outline-none transition-transform duration-[180ms] motion-reduce:transition-none sm:h-[min(90vh,850px)] sm:max-w-2xl sm:rounded-2xl ${
          closing ? 'translate-y-3' : 'translate-y-0 starting:translate-y-3'
        }`}
      >
        <button
          type="button"
          onClick={close}
          aria-label={`Close ${label}`}
          className="absolute left-2 top-2 z-20 flex size-11 items-center justify-center rounded-full text-white focus-visible:outline-2 focus-visible:outline-primary-500"
        >
          <span className="grid size-8 place-items-center rounded-full bg-black/50">
            <XIcon size={17} aria-hidden="true" />
          </span>
        </button>
        {children}
      </div>
    </div>,
    document.body,
  )
}
export { Modal }
