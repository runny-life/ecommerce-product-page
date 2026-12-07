import styles from './App.module.scss'
import Header from '@/components/Header/Header.jsx'
import ProductGallery from '@/components/ProductGallery/ProductGallery.jsx'

function App() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <ProductGallery />
      </main>
    </>
  )
}

export default App
