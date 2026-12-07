import styles from './ProductInfo.module.scss'
import { formatPrice } from '@/utils/formatPrice.js'
import QuantityCounter from '@/components/QuantityCounter/QuantityCounter.jsx'
import { useState } from 'react'
import CartIcon from '@/components/icons/CartIcons.jsx'
import { useCart } from '@/context/useCart.js'
import { productImages, product } from '@/data/product.js'

export default function ProductInfo() {
  const [quantity, setQuantity] = useState(0)

  const { addItem } = useCart()

  const handleAddToCart = () => {
    addItem(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        thumbnail: productImages[0].thumbnail,
      },
      quantity,
    )
    setQuantity(0)
  }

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
          onClick={handleAddToCart}
        >
          <CartIcon />
          Add to cart
        </button>
      </div>
    </div>
  )
}
