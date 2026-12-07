import { useState } from 'react'
import styles from './Header.module.scss'
import menuIcon from '@/assets/images/icon-menu.svg'
import logo from '@/assets/images/logo.svg'
import closeIcon from '@/assets/images/icon-close.svg'
import cartIcon from '@/assets/images/icon-cart.svg'
import avatar from '@/assets/images/image-avatar.png'
import { useCart } from '@/context/useCart.js'

const NAV_LINKS = ['Collections', 'Men', 'Women', 'About', 'Contact']

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { totalQuantity } = useCart()

  const openMenu = () => setIsMenuOpen(true)
  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <button
          className={styles.burger}
          type={'button'}
          onClick={openMenu}
          aria-label="Open menu"
          aria-expanded={isMenuOpen}
          aria-controls="main-nav"
        >
          <img src={menuIcon} alt="" />
        </button>

        <a className={styles.logo} href="/">
          <img src={logo} alt="sneakers" />
        </a>

        <nav
          className={`${styles.nav} ${isMenuOpen ? styles.isOpen : ''}`}
          id="main-nav"
          aria-label="Main"
        >
          <button
            className={styles.close}
            type={'button'}
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <img src={closeIcon} alt="" />
          </button>

          <ul className={styles.list}>
            {NAV_LINKS.map((link) => (
              <li key={link}>
                <a className={styles.link} href="#" onClick={closeMenu}>
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className={styles.right}>
        <button
          type="button"
          className={styles.cart}
          aria-label={`Cart, ${totalQuantity} items`}
        >
          <img src={cartIcon} alt="" />
          {totalQuantity > 0 && (
            <span className={styles.badge} aria-hidden="true">
              {totalQuantity}
            </span>
          )}
        </button>
        <img className={styles.avatar} src={avatar} alt="User avatar" />
      </div>

      {isMenuOpen && (
        <div className={styles.backdrop} onClick={closeMenu}></div>
      )}
    </header>
  )
}
