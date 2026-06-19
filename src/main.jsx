import React, { useState } from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { AuthProvider } from './contexts/AuthContext.jsx'
import { FavouritesProvider } from './contexts/FavouritesContext.jsx'
import { LanguageProvider } from './contexts/LanguageContext.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'

function Root() {
  const [ready, setReady] = useState(false)
  return (
    <>
      {!ready && <LoadingScreen onComplete={() => setReady(true)} />}
      <div style={{ opacity: ready ? 1 : 0, transition: 'opacity 0.4s ease' }}>
        <App />
      </div>
    </>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <LanguageProvider>
      <AuthProvider>
        <FavouritesProvider>
          <Root />
        </FavouritesProvider>
      </AuthProvider>
    </LanguageProvider>
  </React.StrictMode>
)
