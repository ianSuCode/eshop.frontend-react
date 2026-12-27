import { Navigate, Outlet } from 'react-router-dom'

const ProtectedRoute = ({ userInfo, isRestoring, children }) => {
  // Wait for the saved session instead of sending the user to the login page
  if (isRestoring) return <div>Loading...</div>
  if (userInfo) {
    return children ? children : <Outlet />
  }
  return <Navigate to="/auth/login" replace />
}


export default ProtectedRoute