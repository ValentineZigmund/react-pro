import { Outlet, Navigate } from "react-router"
import { useAuth } from "./useAuth"

export const ProtectedRoute = () => {
  const { authInfo } = useAuth()

  return authInfo ? <Outlet /> : <Navigate to='/login' replace />
}