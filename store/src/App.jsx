import { useState } from 'react'
import {BrowserRouter as Router, Route, Routes} from 'react-router'
import './App.css'
import ProductCatalog  from './components/ProductCatalog'
import ProductDetail from './components/ProductDetail'
function App() {
  

  return (
    <Router>
      <Routes>
        <Route path="/" element={<ProductCatalog />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>
    </Router>
  )
}

export default App
