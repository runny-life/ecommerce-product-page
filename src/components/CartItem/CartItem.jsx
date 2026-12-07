import styles from './CartItem.module.scss'
import deleteIcon from '@/assets/images/icon-delete.svg'
import { formatPrice } from '@/utils/formatPrice.js'

function CartItem({ item, onRemove }) {
  const total = item.price * item.quantity

  return (
    <li className={styles.item}>
      <img className={styles.thumbnail} src={item.thumbnail} alt="" />

      <div className={styles.details}>
        <p className={styles.name}>{item.name}</p>
        <p className={styles.price}>
          {formatPrice(item.price)} x {item.quantity}{' '}
          <strong className={styles.total}>{formatPrice(total)}</strong>
        </p>
      </div>

      <button
        type="button"
        className={styles.remove}
        onClick={() => onRemove(item.id)}
        aria-label={`Remove ${item.name} from cart`}
      >
        <img src={deleteIcon} alt="" />
      </button>
    </li>
  )
}

export default CartItem
