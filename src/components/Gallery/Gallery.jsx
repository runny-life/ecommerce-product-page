import styles from './Gallery.module.scss'
import previousIcon from '@/assets/images/icon-previous.svg'
import nextIcon from '@/assets/images/icon-next.svg'

function Gallery({
  images,
  activeIndex,
  onChange,
  productName,
  onImageClick,
  variant = 'page',
}) {
  const total = images.length
  const activeImage = images[activeIndex]

  const showPrevious = () => onChange((activeIndex - 1 + total) % total)
  const showNext = () => onChange((activeIndex + 1) % total)

  const mainImage = (
    <img
      className={styles.mainImage}
      src={activeImage.full}
      alt={`${productName}, photo ${activeIndex + 1} of ${total}`}
    />
  )

  return (
    <section
      className={`${styles.gallery} ${styles[variant]}`}
      aria-label="Product gallery"
    >
      <div className={styles.main}>
        {onImageClick ? (
          <button
            type="button"
            className={styles.mainButton}
            onClick={onImageClick}
            aria-label={`Enlarge photo ${activeIndex + 1}`}
            aria-haspopup="dialog"
          >
            {mainImage}
          </button>
        ) : (
          mainImage
        )}

        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowPrevious}`}
          onClick={showPrevious}
          aria-label="Previous image"
        >
          <img src={previousIcon} alt="" />
        </button>

        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowNext}`}
          onClick={showNext}
          aria-label="Next image"
        >
          <img src={nextIcon} alt="" />
        </button>
      </div>

      <ul className={styles.thumbnails}>
        {images.map((image, index) => (
          <li key={image.id}>
            <button
              type="button"
              className={`${styles.thumbnail} ${
                index === activeIndex ? styles.isActive : ''
              }`}
              onClick={() => onChange(index)}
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

export default Gallery
