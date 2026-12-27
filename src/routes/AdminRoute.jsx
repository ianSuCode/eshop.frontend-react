import { Navigate, Outlet } from 'react-router-dom'

const AdminRoute = ({ userInfo, isRestoring, children }) => {
  // Wait for the saved session instead of sending the user to the login page
  if (isRestoring) return <div>Loading...</div>
  if (userInfo?.roles?.includes('Admin')) {
    return children ? children : <Outlet />
  }
  return <Navigate to="/auth/login" replace />
}


export default AdminRoute