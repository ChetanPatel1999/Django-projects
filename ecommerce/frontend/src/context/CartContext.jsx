import React from 'react'
import { createContext, useState } from 'react'

export const CartContextObject = createContext()

const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([])
    console.log(cartItems)
    const addToCart = (item) => {
        const itemExists = cartItems.find((cartItem) => cartItem.id === item.id)
        if (itemExists) {
            const updatedCartItems = cartItems.map((cartItem) =>
                cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
            )
            setCartItems(updatedCartItems)
        }
        else {
            setCartItems([...cartItems, { ...item, quantity: 1 }])
        }
    }

    const removeFromCart = (itemId) => {
        const updatedCartItems = cartItems.filter((cartItem) => cartItem.id !== itemId)
        setCartItems(updatedCartItems)
    }

    const updateCartItemQuantity = (itemId, quantity) => {
        const updatedCartItems = cartItems.map((cartItem) =>
            cartItem.id === itemId ? { ...cartItem, quantity } : cartItem
        )
        setCartItems(updatedCartItems)
    }

    return (
        <CartContextObject.Provider value={{ cartItems, addToCart, removeFromCart, updateCartItemQuantity }}>
            {children}
        </CartContextObject.Provider>
    )
}

export default CartProvider
