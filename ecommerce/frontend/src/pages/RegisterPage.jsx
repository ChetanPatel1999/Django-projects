import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const RegisterPage = () => {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        password2: ''

    })
    const [message, setMessage] = useState('')
    const navigate = useNavigate()
    const apiUrl = import.meta.env.VITE_API_URL
    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            const response = await fetch(`${apiUrl}/store/register/`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            })
            const data = await response.json()
            if (response.ok) {
                setMessage('Registration successful')
                setTimeout(() => {
                    navigate('/login')
                }, 1000)
            } else {
                console.error('Registration failed:', data)
                setMessage(data.detail || 'Registration failed')
            }
        } catch (error) {
            console.error('Error during registration:', error)
            setMessage('An error occurred during registration')
        }
    }

    return (
        <div className="w-full h-screen flex justify-center items-center bg-gray-200">
            <div className="bg-white p-6 rounded shadow">
                <h2 className="text-2xl font-bold mb-4">Register</h2>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Username"
                        value={formData.username}
                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
          />
                    <input
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    />
                    <input
                        type="password"
                        placeholder="Confirm Password"
                        value={formData.password2}
                        onChange={(e) => setFormData({ ...formData, password2: e.target.value })}
                        className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    />
                    <button
                        type="submit"
                        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
                    >
                        Register
                    </button>
                </form>
                {message && <p className="mt-4 text-green-600 text-center">{message}</p>}
            </div>
        </div>
    )
}

export default RegisterPage
