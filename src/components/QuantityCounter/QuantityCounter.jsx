import styles from './QuantityCounter.module.scss'
import minusIcon from '@/assets/images/icon-minus.svg'
import plusIcon from '@/assets/images/icon-plus.svg'

export default function QuantityCounter({ value, onChange, min = 0 }) {
  const decrease = () => onChange(Math.max(min, value - 1))
  const increase = () => onChange(value + 1)

  return (
    <div className={styles.counter} role="group" aria-label="Quantity">
      <button
        type="button"
        className={styles.button}
        onClick={decrease}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <img src={minusIcon} alt="" />
      </button>

      <output className={styles.value}>{value}</output>

      <button
        type="button"
        className={styles.button}
        onClick={increase}
        aria-label="Increase quantity"
      >
        <img src={plusIcon} alt="" />
      </button>
    </div>
  )
}
