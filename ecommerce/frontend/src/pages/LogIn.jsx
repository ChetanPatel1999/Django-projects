import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { saveTokens } from '../util/auth'
import { useContext } from 'react'
import { CartContextObject } from '../context/CartContext.jsx'
const LogIn = () => {
    const { handleAuthChange } = useContext(CartContextObject);

    const [formData, setFormData] = useState({
        username: '',
        password: ''
    })
    const [message, setMessage] = useState('')
    const navigate = useNavigate()
    const apiUrl = import.meta.env.VITE_API_URL

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await fetch(`${apiUrl}/store/token/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            const data = await response.json()
            if (response.ok) {
                saveTokens(data)
                setMessage('Login successful')
                setTimeout(() => {
                    handleAuthChange(); // Update authentication state in context
                    navigate('/')
                }, 1000)
            } else {
                setMessage(data.detail || 'Login failed')
            }
        } catch (error) {
            console.error('Error during login:', error)
            setMessage('An error occurred during login')
        }
    }

    return (
        <div className="w-full h-screen flex justify-center items-center bg-gray-200">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow">
                <h2 className="text-2xl font-bold mb-4">Login</h2>
                <div className="mb-4">
                    <input
                        type="text"
                        placeholder="Username"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    />
                </div>
                <div className="mb-4">
                    <input
                        type="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    />
                </div>
                <button
                    type="submit"
                    className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                >
                    Login
                </button>
                {message && (
                    <p className={`mt-4 ${message.includes('successful') ? 'text-green-500' : 'text-red-500'}`}>
                        {message}
                    </p>
                )}
                <div className="mt-4 text-center">
                    <p className="text-gray-600">Don't have an account? <a href="/register" className="text-blue-500 hover:underline">Register</a></p>
                </div>
            </form>
        </div>
    )
}

export default LogIn
