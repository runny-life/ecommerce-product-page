import { useEffect, useRef, useState } from 'react'
import styles from './LightBox.module.scss'
import CloseIcon from '@/components/icons/CloseIcon.jsx'
import Gallery from '@/components/Gallery/Gallery.jsx'

export default function LightBox({
  images,
  initialIndex,
  productName,
  onClose,
}) {
  const [activeIndex, setActiveIndex] = useState(initialIndex)
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    const previouslyFocused = document.activeElement

    dialog.showModal()

    return () => {
      dialog.close()
      previouslyFocused?.focus()
    }
  }, [])

  const handleCancel = (event) => {
    event.preventDefault()
    onClose()
  }

  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget) {
      onClose()
    }
  }

  return (
    <dialog
      className={styles.dialog}
      ref={dialogRef}
      aria-label="Enlarged product photos"
      onCancel={handleCancel}
      onClick={handleBackdropClick}
    >
      <div className={styles.content}>
        <button
          className={styles.close}
          type={'button'}
          onClick={onClose}
          aria-label="Close gallery"
        >
          <CloseIcon />
        </button>

        <Gallery
          variant="lightbox"
          images={images}
          activeIndex={activeIndex}
          onChange={setActiveIndex}
          productName={productName}
        />
      </div>
    </dialog>
  )
}
