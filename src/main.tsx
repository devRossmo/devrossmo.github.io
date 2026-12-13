import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './Introduction'
import Portfolio from './Portfolio'
import './index.css'

// Shows the page that matches the address: #portfolio or the home page.
function Pages() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const change = () => {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])

  return hash === '#portfolio' ? <Portfolio /> : <App />
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Pages />
  </React.StrictMode>,
)
