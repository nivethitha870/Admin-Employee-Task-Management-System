import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { getAuthUser } from '../utils/auth'

export default function ProtectedRoute({ role }) {
  const user = getAuthUser()
  if (!user) return <Navigate to="/" replace />
  if (role && user.role !== role) return <Navigate to="/" replace />
  return <Outlet />
}

