import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './Introduction'
import Portfolio from './Portfolio'
import ContactInfo from './ContactInfo'
import './index.css'

// Shows the page that matches the address: #portfolio, #contact or the home page.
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

  if (hash === '#portfolio') return <Portfolio />
  if (hash === '#contact') return <ContactInfo />
  return <App />
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Pages />
  </React.StrictMode>,
)
