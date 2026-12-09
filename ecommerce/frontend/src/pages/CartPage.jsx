import React from 'react'
import { useContext } from 'react'
import { FaShoppingCart } from "react-icons/fa";
import { CartContextObject } from '../context/CartContext.jsx'
import { Link } from 'react-router-dom';
const CartPage = () => {
    const { cartItems, updateCartItemQuantity, removeFromCart,totalPrice } = useContext(CartContextObject)
    const apiUrl = import.meta.env.VITE_API_URL
    console.log(cartItems)      
    return (
        <div className="w-full h-screen bg-gray-200 ">
            <div className="w-1/2 mx-auto bg-white shadow-md p-4 rounded-lg mt-10">
                <h1 className="text-2xl text-center font-bold mb-4 flex justify-center gap-5 items-center "> <FaShoppingCart className="text-3xl" /> Shopping Cart</h1>
                {cartItems.length === 0 ? (
                    <p className="text-center text-gray-500 font-semibold" >Your cart is empty.</p>
                ) : (
                    <div>
                        <div className="flex flex-col gap-4">
                            {cartItems.map(item => (
                                <div className='flex justify-center gap-10 bg-gray-200 p-4 rounded' key={item.id}>
                                    <div className="w-1/3 h-25 rounded">
                                        <img className="w-full h-full object-cover rounded" src={apiUrl + item.product_image} alt={item.name} />
                                    </div>
                                    <div className="flex flex-col justify-center items-center gap-2 w-1/3">
                                        <h2 className="text-lg font-semibold">{item.product_name}</h2>
                                        <p className="text-green-600">Price: ${item.product_price}</p>
                                    </div>
                                    <div className="flex w-1/3 flex-col items-center gap-4">
                                        <div className="flex items-center gap-2">
                                            <button
                                                onClick={() => {
                                                    if (item.quantity > 1) {
                                                        updateCartItemQuantity(item.product, item.quantity - 1)
                                                    }
                                                }}
                                                className="bg-gray-300 text-gray-700 px-3 py-1 rounded hover:bg-gray-400 font-medium active:scale-95 cursor-pointer transition-all">-</button>
                                            <span className="mx-2 font-semibold">{item.quantity}</span>
                                            <button
                                                onClick={() => updateCartItemQuantity(item.product, item.quantity + 1)}
                                                className="bg-gray-300 text-gray-700 px-3 py-1 rounded hover:bg-gray-400 font-medium active:scale-95 cursor-pointer transition-all">+</button>
                                        </div>
                                        <button
                                            onClick={() => removeFromCart(item.product)}
                                            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 font-medium active:scale-95 cursor-pointer transition-all">Remove</button>
                                    </div>
                                    <div>
                                    </div>

                                </div>
                            ))}
                        </div>
                        <div className="mt-6 border-t-2 pt-5 text-center">
                            <p className="text-xl font-bold">Total Price: ${totalPrice}</p>
                            <Link to="/checkout" className="block mt-4 bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 font-medium active:scale-95 cursor-pointer transition-all">Proceed to Checkout</Link>
                        </div>


                    </div>

                )}
                <Link to="/" className="block mt-4 text-center bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 font-medium active:scale-95 cursor-pointer transition-all">Continue Shopping</Link>

            </div>
        </div>
    )
}

export default CartPage
