import React, { useEffect, useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './Introduction'
import Portfolio from './3DProfi'
import ContactInfo from './ContactInfo'
import PaymentInfo from './PaymentInfo'
import GuiProfile from './GuiProfile'
import './index.css'

// Shows the page that matches the address: #3d-profile, #contact-info, #payment-info, #gui-profile or the home page.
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

  if (hash === '#3d-profile') return <Portfolio />
  if (hash === '#contact-info') return <ContactInfo />
  if (hash === '#payment-info') return <PaymentInfo />
  if (hash === '#gui-profile') return <GuiProfile />
  return <App />
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <Pages />
  </React.StrictMode>,
)
