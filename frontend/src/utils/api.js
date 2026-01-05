import axios from 'axios'

const API_BASE = '/api'

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true, // Important for cookies
  headers: {
    'Content-Type': 'application/json',
  },
})

export const signup = async (userData) => {
  const response = await api.post('/user/signup', userData)
  return response.data
}

export const login = async (credentials) => {
  try {
    console.log('Attempting login to:', '/api/user/login')
    console.log('Credentials:', { email: credentials.email, hasPassword: !!credentials.password })
    const response = await api.post('/user/login', credentials)
    console.log('Login response:', response.data)
    return response.data
  } catch (error) {
    console.error('Login API error:', {
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message,
      url: error.config?.url
    })
    throw error
  }
}

export const createShortUrl = async (url) => {
  const response = await api.post('/url', { url })
  return response.data
}

export const getUrls = async () => {
  const response = await api.get('/url/list')
  return response.data
}

export default api
