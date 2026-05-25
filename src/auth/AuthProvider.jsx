import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { buildSession, readStoredSession, storeSession, defaultRole } from './auth-data.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [status, setStatus] = useState('booting')
  const [user, setUser] = useState(null)

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const stored = readStoredSession()
      const session = stored ?? buildSession(defaultRole)
      setUser(session.user)
      setStatus('ready')
    }, 450)

    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (status !== 'ready') {
      return
    }

    storeSession(user ? { user } : null)
  }, [status, user])

  const value = useMemo(() => {
    return {
      status,
      user,
      setRole(roleKey) {
        const session = buildSession(roleKey)
        setUser(session.user)
      },
      clearSession() {
        setUser(null)
      },
      restoreSession(roleKey = defaultRole) {
        const session = buildSession(roleKey)
        setUser(session.user)
        return session
      },
    }
  }, [status, user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }

  return context
}
