import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

const AuthContext = createContext(null)
const STORAGE_KEY = 'clinic-saas-auth'

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [token, setToken] = useState(null)
  const [user, setUser] = useState(null)
  const [tenant, setTenant] = useState(null)
  const [isBootstrapping, setIsBootstrapping] = useState(true)

  useEffect(() => {
    const rawState = window.localStorage.getItem(STORAGE_KEY)
    if (rawState) {
      try {
        const parsed = JSON.parse(rawState)
        setToken(parsed.token || null)
        setUser(parsed.user || null)
        setTenant(parsed.tenant || null)
      } catch {
        window.localStorage.removeItem(STORAGE_KEY)
      }
    }

    setIsBootstrapping(false)
  }, [])

  const persist = (authState) => {
    setToken(authState.token)
    setUser(authState.user)
    setTenant(authState.tenant)
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(authState))
  }

  const register = async (payload) => {
    const response = await api.post('/auth/register', payload)
    persist(response.data)
    navigate('/', { replace: true })
  }

  const login = async (payload) => {
    const response = await api.post('/auth/login', payload)
    persist(response.data)
    navigate('/', { replace: true })
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    setTenant(null)
    window.localStorage.removeItem(STORAGE_KEY)
    navigate('/login', { replace: true })
  }

  const value = useMemo(
    () => ({
      token,
      user,
      tenant,
      isBootstrapping,
      login,
      register,
      logout,
    }),
    [token, user, tenant, isBootstrapping],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }

  return context
}
