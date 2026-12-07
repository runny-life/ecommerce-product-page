import { useState } from 'react'
import Gallery from '@/components/Gallery/Gallery.jsx'
import { productImages, productName } from '@/data/product.js'

export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0)

  return (
    <Gallery
      images={productImages}
      activeIndex={activeIndex}
      onChange={setActiveIndex}
      productName={productName}
    />
  )
}
