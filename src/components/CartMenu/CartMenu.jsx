import styles from './CartMenu.module.scss'
import cartIcon from '@/assets/images/icon-cart.svg'
import { useCart } from '@/context/useCart.js'

function CartMenu() {
  const { totalQuantity } = useCart()

  return (
    <button
      type="button"
      className={styles.button}
      aria-label={`Cart, ${totalQuantity} items`}
    >
      <img src={cartIcon} alt="" />
      {totalQuantity > 0 && (
        <span className={styles.badge} aria-hidden="true">
          {totalQuantity}
        </span>
      )}
    </button>
  )
}

export default CartMenu
