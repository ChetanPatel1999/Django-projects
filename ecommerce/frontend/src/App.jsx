import React, { useState } from 'react'
import ProductList from './pages/ProductList'
import { Routes, Route } from 'react-router-dom'
import ProductDetails from './pages/ProductDetails'
import Navbar from './components/Navbar'
import CartPage from './pages/CartPage'
const App = () => {
  return (
    <div className="w-full h-screen bg-gray-200 ">
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:product_id" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage />} />
      </Routes>
    </div>
  )
}

export default App
