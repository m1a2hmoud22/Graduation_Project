import { createContext, useContext, useEffect, useState, useCallback } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { clearSession, getStoredUser, getToken, saveSession, setUnauthorizedHandler } from './api'

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export const homeFor = (role) => (role === 'admin' ? '/admin' : role === 'doctor' ? '/doctor' : '/patient')

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (getToken() ? getStoredUser() : null))

  const signIn = useCallback((data) => { saveSession(data); setUser(data?.data?.user || null) }, [])
  const signOut = useCallback(() => { clearSession(); setUser(null) }, [])
  const updateUser = useCallback((u) => {
    setUser((prev) => {
      const next = { ...prev, ...u }
      localStorage.setItem('shifa.user', JSON.stringify(next))
      return next
    })
  }, [])

  useEffect(() => { setUnauthorizedHandler(signOut) }, [signOut])

  return <AuthContext.Provider value={{ user, signIn, signOut, updateUser }}>{children}</AuthContext.Provider>
}

// Only lets the listed roles in. Others are sent to login, or to their own home if logged in.
export function RequireRole({ roles, children }) {
  const { user } = useAuth()
  const loc = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />
  if (!roles.includes(user.role)) return <Navigate to={homeFor(user.role)} replace />
  return children
}
