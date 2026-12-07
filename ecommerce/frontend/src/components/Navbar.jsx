import React from 'react'
import { Link } from 'react-router-dom'
import { FaShoppingCart } from "react-icons/fa";
import { useContext } from 'react';
import { CartContextObject } from '../context/CartContext.jsx';

const Navbar = () => {
    const { cartItems } = useContext(CartContextObject);
    const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);
    return (
        <div className="w-full h-16 bg-white text-black flex items-center mb-5 justify-between px-4 shadow-lg">
            <Link to="/" className="text-2xl font-bold">E-Commerce</Link>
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
