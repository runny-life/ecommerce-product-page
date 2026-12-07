import styles from './ProductInfo.module.scss'
import { product } from '@/data/product.js'
import { formatPrice } from '@/utils/formatPrice.js'
import QuantityCounter from '@/components/QuantityCounter/QuantityCounter.jsx'
import { useState } from 'react'
import CartIcon from '@/components/icons/CartIcons.jsx'

export default function ProductInfo() {
  const [quantity, setQuantity] = useState(0)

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

      <div className={styles.actions}>
        <QuantityCounter value={quantity} onChange={setQuantity} />

        <button
          type="button"
          className={styles.addButton}
          disabled={quantity === 0}
        >
          <CartIcon />
          Add to cart
        </button>
      </div>
    </div>
  )
}
