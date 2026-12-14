import React from 'react'
import { createContext, useState } from 'react'
import { useEffect } from 'react'
import { authFatch } from '../util/auth'
import { getAccessToken } from '../util/auth'
export const CartContextObject = createContext()
const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([])
    const [totalPrice, setTotalPrice] = useState(0)
    const [isLoggedIn, setIsLoggedIn] = useState(!!getAccessToken())

    const apiUrl = import.meta.env.VITE_API_URL

    const handleAuthChange = () => {

        setIsLoggedIn(!!getAccessToken());
        fetchCartItems(); // Refresh cart items when authentication state changes
    }
    const fetchCartItems = async () => {
        try {
            const response = await authFatch(`${apiUrl}/store/cart/`);
            const cartData = await response.json();
            setCartItems(cartData.items || []);
            setTotalPrice(cartData.total || 0);
        } catch (error) {
            console.error('Error fetching cart items:', error);
        }
    }

    useEffect(() => {
        fetchCartItems();
    }, []);

    // const addToCart = (item) => {
    //     const itemExists = cartItems.find((cartItem) => cartItem.id === item.id)
    //     if (itemExists) {
    //         const updatedCartItems = cartItems.map((cartItem) =>
    //             cartItem.id === item.id ? { ...cartItem, quantity: cartItem.quantity + 1 } : cartItem
    //         )
    //         setCartItems(updatedCartItems)
    //     }
    //     else {
    //         setCartItems([...cartItems, { ...item, quantity: 1 }])
    //     }
    // }

    const addToCart = async (item) => {
        try {
            const response = await authFatch(`${apiUrl}/store/cart/add/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'

                },
                body: JSON.stringify({ product_id: item.id })
            });
            fetchCartItems(); // Refresh cart items after adding
        } catch (error) {
            console.error('Error adding to cart:', error);
        }
    }

    // const removeFromCart = (itemId) => {
    //     const updatedCartItems = cartItems.filter((cartItem) => cartItem.id !== itemId)
    //     setCartItems(updatedCartItems)
    // }

    const removeFromCart = async (itemId) => {
        try {
            const response = await authFatch(`${apiUrl}/store/cart/remove/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ product_id: itemId })
            });
            fetchCartItems(); // Refresh cart items after removing
        } catch (error) {
            console.error('Error removing from cart:', error);
        }
    }

    // const updateCartItemQuantity = (itemId, quantity) => {
    //     const updatedCartItems = cartItems.map((cartItem) =>
    //         cartItem.id === itemId ? { ...cartItem, quantity } : cartItem
    //     )
    //     setCartItems(updatedCartItems)
    // }

    const updateCartItemQuantity = async (itemId, quantity) => {
        try {
            const response = await authFatch(`${apiUrl}/store/cart/update/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ product_id: itemId, quantity: quantity })
            });
            fetchCartItems(); // Refresh cart items after updating quantity
        } catch (error) {
            console.error('Error updating cart item quantity:', error);
        }
    }

    const clearCart = () => {
        setCartItems([])
        setTotalPrice(0)
    }
    return (
        <CartContextObject.Provider value={{ cartItems, addToCart, clearCart, removeFromCart, updateCartItemQuantity, totalPrice, isLoggedIn, handleAuthChange, setIsLoggedIn, fetchCartItems }}>
            {children}
        </CartContextObject.Provider>
    )
}

export default CartProvider
