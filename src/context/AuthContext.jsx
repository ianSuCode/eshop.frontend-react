import { useCallback, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AuthContext } from './contexts'

const apiUrl = `${import.meta.env.VITE_API_URL}/api`

export const AuthProvider = ({ children }) => {
  const [userInfo, setUserInfo] = useState(null)
  const [accessToken, setAccessToken] = useState(localStorage.getItem('accessToken'))
  const navigate = useNavigate()

  const login = useCallback((userInfo, accessToken) => {
    setUserInfo(userInfo)
    setAccessToken(accessToken)
  }, [])

  const logout = useCallback(() => {
    setUserInfo(null)
    setAccessToken('')
    localStorage.removeItem('accessToken')
    navigate('/')
  }, [navigate])

  const retrieveUserInfo = useCallback(async () => {
    try {
      const res = await fetch(`${apiUrl}/auth/user-info/${accessToken}`)
      const result = await res.json()
      if (res.status === 200) {
        setUserInfo(result)
        return true
      }
      logout()
    } catch (error) {
      console.error(error)
      logout()
    }
    return false
  }, [accessToken, logout])

  // A saved token whose user info has not been loaded yet (e.g. right after a page reload)
  const isRestoring = Boolean(accessToken) && !userInfo

  const value = useMemo(
    () => ({ userInfo, accessToken, isRestoring, login, logout, retrieveUserInfo }),
    [userInfo, accessToken, isRestoring, login, logout, retrieveUserInfo]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
