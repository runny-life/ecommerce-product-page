import { useState } from 'react'
import Gallery from '../Gallery/Gallery.jsx'
import Lightbox from '../Lightbox/LightBox.jsx'
import { productImages, productName } from '@/data/product.js'

const DESKTOP_QUERY = '(min-width: 62.5rem)'

export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)

  const openLightbox = () => {
    if (window.matchMedia(DESKTOP_QUERY).matches) {
      setIsLightboxOpen(true)
    }
  }

  const closeLightbox = () => setIsLightboxOpen(false)

  return (
    <>
      <Gallery
        images={productImages}
        activeIndex={activeIndex}
        onChange={setActiveIndex}
        onImageClick={openLightbox}
        productName={productName}
      />

      {isLightboxOpen && (
        <Lightbox
          images={productImages}
          initialIndex={activeIndex}
          productName={productName}
          onClose={closeLightbox}
        />
      )}
    </>
  )
}
