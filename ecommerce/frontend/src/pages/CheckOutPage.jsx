import React from 'react'
import { useContext } from 'react'
import { CartContextObject } from '../context/CartContext.jsx'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {authFatch} from '../util/auth.js'
const CheckOutPage = () => {
    const apiUrl = import.meta.env.VITE_API_URL
    const navigate = useNavigate()
    const { clearCart } = useContext(CartContextObject)
    const [form, setForm] = useState({
        name: '',
        address: '',
        phone: '',
        payment_method: 'cash',
    })
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState(null);

    const formHandler = async (e) => {
        e.preventDefault()
        setLoading(true)
        setMessage("")
        const response = await authFatch(`${apiUrl}/store/orders/create/`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(form)
        });

        const data = await response.json()
        setLoading(false)
        if (data.error) {
            setMessage(data.error)
        } else {
            setMessage(data.message)
            clearCart()
            setTimeout(() => {
                navigate('/')
            }, 2000)
        }
    }
    return (

        <div className="w-full h-screen flex justify-center items-center">
            <div className="w-1/2 bg-white shadow-md p-4 rounded-lg">
                <h1 className="text-2xl text-center font-bold mb-4">Checkout</h1>
                <form onSubmit={formHandler} className="flex flex-col gap-4">
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Name"
                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                    <textarea
                        name="address"
                        value={form.address}
                        onChange={(e) => setForm({ ...form, address: e.target.value })}
                        placeholder="Address"
                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                    <input
                        type="text"
                        name="phone"
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="Phone"
                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                        required
                    />
                    <select
                        name="payment_method"
                        value={form.payment_method}
                        onChange={(e) => setForm({ ...form, payment_method: e.target.value })}
                        className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >

                        <option value="cash">Cash</option>
                        <option value="card">online</option>

                    </select>
                    <button
                        type="submit"
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 font-medium active:scale-95 cursor-pointer transition-all"
                    >
                        {loading ? "processing" : "place order"}
                    </button>
                    <p className='text-green-500 text-center font-semibold'>{message}</p>
                </form>
            </div>
        </div>

    )
}

export default CheckOutPage
