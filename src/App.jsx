import styles from './App.module.scss'
import Header from '@/components/Header/Header.jsx'

function App() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <p>page</p>
      </main>
    </>
  )
}

export default App
