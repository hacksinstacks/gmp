// import { useState } from 'react'

import './App.css'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Navbar from './components/Navbar'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <Navbar />
    <main>

      <Hero/>
    </main>
    <Footer />
    </>
  )
}

export default App
