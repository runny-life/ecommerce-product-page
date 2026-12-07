import styles from './ProductInfo.module.scss'
import { product } from '@/data/product.js'
import { formatPrice } from '@/utils/formatPrice.js'

function ProductInfo() {
  return (
    <div className={styles.info}>
      <p className={styles.company}>{product.company}</p>
      <h1 className={styles.title}>{product.name}</h1>
      <p className={styles.description}>{product.description}</p>

      <div className={styles.prices}>
        <p className={styles.current}>
          <span className={styles.price}>{formatPrice(product.price)}</span>
          <span className={styles.discount}>
            <span className={styles.srOnly}>Discount: </span>
            {product.discountPercent}%
          </span>
        </p>
        <p className={styles.original}>
          <span className={styles.srOnly}>Original price: </span>
          <s>{formatPrice(product.originalPrice)}</s>
        </p>
      </div>
    </div>
  )
}

export default ProductInfo
