import { useState, useRef, useMemo } from 'react'
import useFetch from './Usefetch'
import './App.css'

function App() {
  const { data: products, loading } = useFetch('https://fakestoreapi.com/products')
  const [search, setSearch] = useState('')
  const searchRef = useRef(null)

  const focusSearch = () => {
    searchRef.current.focus()
  }

  const filteredProducts = useMemo(() => {
    return products.filter(p => 
      p.title.toLowerCase().includes(search.toLowerCase())
    )
  }, [products, search])

  if (loading) return <h1 className="loading">Loading...</h1>

  return (
    <div className="app">
      <h1 className="title">Search Products </h1>

      <div className="search-box">
        <input
          ref={searchRef}
          className="search-input"
          placeholder="Search products... eg. shirt"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="focus-btn" onClick={focusSearch}>Focus</button>
      </div>

      <p className="count">{filteredProducts.length} items found</p>

      <div className="products">
        {filteredProducts.map(p => (
          <div key={p.id} className="card">
            <img src={p.image} className="card-img" alt={p.title} />
            <h3 className="card-name">{p.title.slice(0, 25)}...</h3>
            <p className="card-price">₹{Math.round(p.price * 80)}</p>
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <p className="empty">No products found</p>
      )}
    </div>
  )
}

export default App