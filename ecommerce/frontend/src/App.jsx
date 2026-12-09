import React, { useState } from 'react'
import ProductList from './pages/ProductList'
import { Routes, Route } from 'react-router-dom'
import ProductDetails from './pages/ProductDetails'
import Navbar from './components/Navbar'
import CartPage from './pages/CartPage'
import CheckOutPage from './pages/CheckOutPage'
const App = () => {
  return (
    <div className="w-full h-screen bg-gray-200 ">
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:product_id" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/checkout" element={<CheckOutPage />} />
      </Routes>
    </div>
  )
}

export default App
