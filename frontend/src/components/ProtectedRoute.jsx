import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import { getUrls } from '../utils/api'

function ProtectedRoute({ children }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false) // Default to false for safety
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      // Try to fetch URLs - if successful, user is authenticated
      const response = await getUrls()
      // Double check we got a valid response with urls array
      if (response && Array.isArray(response.urls)) {
        setIsAuthenticated(true)
      } else {
        // Invalid response - not authenticated
        console.log('Invalid response format, not authenticated')
        setIsAuthenticated(false)
      }
    } catch (err) {
      // Any error (401, 403, 404, network error, etc.) means not authenticated
      const status = err.response?.status
      console.log('Auth check failed:', status || 'No response', err.message)
      
      // Clear any invalid cookies
      if (status === 401 || status === 403) {
        // Clear the token cookie if authentication failed
        document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
      }
      
      setIsAuthenticated(false)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div style={{ 
        minHeight: '100vh', 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        fontSize: '1.2rem'
      }}>
        Loading...
      </div>
    )
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />
  }

  return children
}

export default ProtectedRoute
