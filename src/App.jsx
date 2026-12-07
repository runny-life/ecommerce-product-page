import styles from './App.module.scss'
import Header from '@/components/Header/Header.jsx'
import ProductGallery from '@/components/ProductGallery/ProductGallery.jsx'
import ProductInfo from '@/components/ProductInfo/ProductInfo.jsx'

function App() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <ProductGallery />
        <ProductInfo />
      </main>
    </>
  )
}

export default App
