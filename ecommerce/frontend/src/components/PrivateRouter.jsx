import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { getAccessToken } from '../util/auth'
const PrivateRouter = () => {
    const token = !!getAccessToken()
    if (!token) {
        return <Navigate to="/login" />
    }
    return (
        <div>
            <Outlet />
        </div>
    )
}


export default PrivateRouter
