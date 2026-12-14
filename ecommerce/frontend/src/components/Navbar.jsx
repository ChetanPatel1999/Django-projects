import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";
import { useContext } from 'react';
import { CartContextObject } from '../context/CartContext.jsx';
import { clearTokens } from '../util/auth'
import { getAccessToken } from '../util/auth'
import { useState } from 'react';
import { useEffect } from 'react';
const Navbar = () => {
    const { cartItems, isLoggedIn } = useContext(CartContextObject);
    const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    const handleLogout = () => {
        clearTokens();
        window.location.href = '/';
    }

    return (
        <div className="w-full h-16 bg-white fixed top-0 left-0 z-50  text-black flex items-center mb-5 justify-between px-4 shadow-lg">
            <Link to="/" className="text-2xl font-bold">E-Commerce</Link>

            {isLoggedIn ? (
                <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 font-medium active:scale-95 cursor-pointer transition-all">Logout</button>
            ) : (
                <div className="flex gap-4">
                    <Link to="/login" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 font-medium active:scale-95 cursor-pointer transition-all">Login</Link>
                    <Link to="/register" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 font-medium active:scale-95 cursor-pointer transition-all">Register</Link>
                </div>
            )}

            <Link to="/cart" className="text-lg relative font-medium flex items-center">
                <FaShoppingCart className="text-3xl" />
                <span className="bg-red-500 text-white text-xs absolute -top-3 -right-3 rounded-full w-5 h-5 flex items-center justify-center ml-2">
                    {cartItemCount}
                </span>
            </Link>
        </div>
    )
}

export default Navbar
