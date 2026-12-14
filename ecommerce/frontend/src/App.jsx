import React, { useState } from 'react'
import ProductList from './pages/ProductList'
import { Routes, Route } from 'react-router-dom'
import ProductDetails from './pages/ProductDetails'
import Navbar from './components/Navbar'
import CartPage from './pages/CartPage'
import CheckOutPage from './pages/CheckOutPage'
import LogIn from './pages/LogIn'
import RegisterPage from './pages/RegisterPage'
import PrivateRouter from './components/PrivateRouter'
const App = () => {
  return (
    <div className="w-full h-screen bg-gray-200 pt-25  overflow-auto">
      <Navbar />
      <Routes>
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:product_id" element={<ProductDetails />} />
        <Route path="/cart" element={<CartPage />} />
        <Route element={<PrivateRouter />}>
          <Route path="/checkout" element={<CheckOutPage />} />
        </Route>
        <Route path="/login" element={<LogIn />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </div>
  )
}

export default App
