import { useState } from 'react'
import Gallery from '@/components/Gallery/Gallery'
import Lightbox from '@/components/Lightbox/Lightbox'
import { productImages, product } from '@/data/product.js'
import { useMediaQuery } from '@/hooks/useMediaQuery.js'
import { DESKTOP_QUERY } from '@/constants/breakpoints.js'

export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const isDesktop = useMediaQuery(DESKTOP_QUERY)

  const openLightbox = () => setIsLightboxOpen(true)
  const closeLightbox = () => setIsLightboxOpen(false)

  return (
    <>
      <Gallery
        images={productImages}
        activeIndex={activeIndex}
        onChange={setActiveIndex}
        onImageClick={isDesktop ? openLightbox : undefined}
        productName={product.name}
      />

      {isLightboxOpen && isDesktop && (
        <Lightbox
          images={productImages}
          initialIndex={activeIndex}
          productName={product.name}
          onClose={closeLightbox}
        />
      )}
    </>
  )
}
