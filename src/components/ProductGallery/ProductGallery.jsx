import styles from './ProductGallery.module.scss'
import { useState } from 'react'
import { productImages } from '@/data/product.js'
import previousIcon from '@/assets/images/icon-previous.svg'
import nextIcon from '@/assets/images/icon-next.svg'

export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0)

  const total = productImages.length
  const activeImages = productImages[activeIndex]

  const showPrevious = () => {
    setActiveIndex((current) => (current - 1 + total) % total)
  }
  const showNext = () => {
    setActiveIndex((current) => (current + 1) % total)
  }

  return (
    <section className={styles.gallery} aria-label="Product Gallery">
      <div className={styles.main}>
        <img
          className={styles.mainImage}
          src={activeImages.full}
          alt={`Fall Limited Edition Sneakers, photo ${activeIndex + 1} of ${total}`}
        />
        <button
          className={`${styles.arrow} ${styles.arrowPrevious}`}
          type={'button'}
          onClick={showPrevious}
          aria-label="Previous image"
        >
          <img src={previousIcon} alt="" />
        </button>
        <button
          className={`${styles.arrow} ${styles.arrowNext}`}
          type={'button'}
          onClick={showNext}
          aria-label="Next image"
        >
          <img src={nextIcon} alt="" />
        </button>
      </div>
      <ul className={styles.thumbnails}>
        {productImages.map((image, index) => (
          <li key={image.id}>
            <button
              className={`${styles.thumbnail} ${
                index === activeIndex ? styles.isActive : ''
              }`}
              type={'button'}
              onClick={() => setActiveIndex(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-pressed={index === activeIndex}
            >
              <img src={image.thumbnail} alt="" />
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}
