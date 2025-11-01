import { useState } from 'react'
import './App.css'
import Headers from './components/headers'
import Offers from './pages/offers'
import Categories from './components/categories'
import Topdeals from './pages/topdeals'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="">
        <Headers />
        <Categories />
        <Offers />
        <Topdeals />
      </div>

    </>
  )
}

export default App
