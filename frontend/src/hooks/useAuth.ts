import { useState, useEffect } from 'react'
import { authAPI } from '../utils/api'
import { useNavigate } from 'react-router-dom'

interface User {
  id: string
  username: string
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await authAPI.checkAuth()
      if (response.success) {
        setUser(response.user)
      } else {
        setUser(null)
      }
    } catch (error) {
      setUser(null)
    } finally {
      setLoading(false)
    }
  }

  const login = async (username: string, password: string) => {
    try {
      const response = await authAPI.login(username, password)
      if (response.success) {
        setUser(response.user)
        return { success: true }
      }
      return { success: false, message: response.message }
    } catch (error: any) {
      return {
        success: false,
        message: error.response?.data?.message || 'Login failed',
      }
    }
  }

  const logout = async () => {
    try {
      await authAPI.logout()
      setUser(null)
      navigate('/admin/login')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  return { user, loading, login, logout, checkAuth }
}


