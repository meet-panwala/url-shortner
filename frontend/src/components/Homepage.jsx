import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { createShortUrl, getUrls } from '../utils/api'

function Homepage() {
  const [url, setUrl] = useState('')
  const [shortUrl, setShortUrl] = useState('')
  const [urls, setUrls] = useState([])
  const [loading, setLoading] = useState(false)
  const [fetching, setFetching] = useState(true)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    // Only fetch URLs if we're authenticated (ProtectedRoute should handle this, but double-check)
    fetchUrls()
  }, [])

  const fetchUrls = async () => {
    try {
      setFetching(true)
      const data = await getUrls()
      setUrls(data.urls || [])
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        navigate('/login')
      } else {
        setError('Failed to fetch URLs')
      }
    } finally {
      setFetching(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!url.trim()) {
      setError('Please enter a valid URL')
      return
    }

    setError('')
    setLoading(true)

    try {
      const data = await createShortUrl(url)
      // Use the backend URL for the short link
      const backendUrl = import.meta.env.DEV ? 'http://localhost:8003' : window.location.origin
      setShortUrl(`${backendUrl}/url/${data.shortId}`)
      setUrl('')
      await fetchUrls() // Refresh the list
    } catch (err) {
      if (err.response?.status === 401 || err.response?.status === 403) {
        navigate('/login')
      } else {
        setError(err.response?.data?.msg || 'Failed to create short URL')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    document.cookie = 'token=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;'
    navigate('/login')
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    alert('Copied to clipboard!')
  }

  return (
    <div className="homepage">
      <button className="logout-btn" onClick={handleLogout}>
        Logout
      </button>
      
      <div className="header">
        <h1>URL Shortener</h1>
        <p>Shorten your long URLs instantly</p>
      </div>

      <div className="container">
        <div className="main-card">
          <form onSubmit={handleSubmit} className="url-form">
            <input
              type="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value)
                setError('')
              }}
              placeholder="https://example.com"
              required
            />
            <button type="submit" disabled={loading}>
              {loading ? 'Shortening...' : 'Shorten URL'}
            </button>
          </form>

          {error && <div className="error-message">{error}</div>}

          {shortUrl && (
            <div className="short-url-result">
              <p>Your shortened URL:</p>
              <a 
                href={shortUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                onClick={(e) => {
                  e.preventDefault()
                  copyToClipboard(shortUrl)
                }}
              >
                {shortUrl}
              </a>
              <p style={{ marginTop: '10px', fontSize: '0.9rem', color: '#666' }}>
                Click to copy
              </p>
            </div>
          )}

          <h2 style={{ marginTop: '40px', marginBottom: '20px', color: '#333' }}>
            Your URLs
          </h2>

          {fetching ? (
            <div className="loading">Loading your URLs...</div>
          ) : urls.length === 0 ? (
            <div className="empty-state">
              <p>No URLs created yet.</p>
              <p>Create your first shortened URL above!</p>
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table className="urls-table">
                <thead>
                  <tr>
                    <th>S. No</th>
                    <th>Original URL</th>
                    <th>Short URL</th>
                    <th>Clicks</th>
                  </tr>
                </thead>
                <tbody>
                  {urls.map((item, index) => {
                    const backendUrl = import.meta.env.DEV ? 'http://localhost:8003' : window.location.origin
                    const shortUrlFull = `${backendUrl}/url/${item.shortid}`
                    return (
                      <tr key={item._id || item.shortid}>
                        <td>{index + 1}</td>
                        <td>
                          <a 
                            href={item.redirectURL} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            style={{ maxWidth: '300px', display: 'inline-block', overflow: 'hidden', textOverflow: 'ellipsis' }}
                          >
                            {item.redirectURL}
                          </a>
                        </td>
                        <td>
                          <a 
                            href={shortUrlFull}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => {
                              e.preventDefault()
                              copyToClipboard(shortUrlFull)
                            }}
                          >
                            {shortUrlFull}
                          </a>
                        </td>
                        <td>{item.visitedHistory?.length || 0}</td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Homepage
