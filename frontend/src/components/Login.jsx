import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { login, getUrls } from '../utils/api'

function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    if (location.state?.message) {
      setSuccess(location.state.message)
    }
    
    // Check if user is already logged in (only check once on mount)
    const checkAuth = async () => {
      try {
        await getUrls()
        // If successful, user is already authenticated, redirect to homepage
        navigate('/', { replace: true })
      } catch (err) {
        // Not authenticated (401/403/404) - stay on login page, this is expected
        // Silently ignore the error to avoid console noise
        if (err.response?.status !== 401 && err.response?.status !== 403 && err.response?.status !== 404) {
          console.error('Unexpected auth check error:', err)
        }
      }
    }
    // Only check auth if there's no message (to avoid redirecting immediately after signup)
    if (!location.state?.message) {
      checkAuth()
    }
  }, []) // Empty dependency array - only run on mount

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setError('')
    setSuccess('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const result = await login(formData)
      console.log('Login successful:', result)
      // Small delay to ensure cookie is set and available
      await new Promise(resolve => setTimeout(resolve, 300))
      // Use window.location for a full page reload to ensure cookie is read
      // This ensures the ProtectedRoute will see the cookie
      window.location.href = '/'
    } catch (err) {
      console.error('Login error:', err)
      const errorMessage = err.response?.data?.error || err.message || 'Invalid email or password'
      setError(errorMessage)
      setLoading(false)
    }
  }

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1>Login</h1>
        <p>Welcome back! Please login to continue</p>
        
        {error && <div className="error-message">{error}</div>}
        {success && <div className="success-message">{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter your password"
            />
          </div>
          
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>
        
        <div className="link-text">
          Don't have an account? <Link to="/signup">Sign up here</Link>
        </div>
      </div>
    </div>
  )
}

export default Login
