// src/App.jsx
import { useState, useEffect } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from './firebase'
import { PlayerProvider } from './context/PlayerContext'
import Login from './pages/Login'
import Register from './pages/Register'
import Home from './pages/Home'
import Search from './pages/Search'
import Library from './pages/Library'
import Profile from './pages/Profile'
import Chat from './pages/Chat'
import NavBar from './components/NavBar'
import Player from './components/Player'

export default function App() {
  const [usuario, setUsuario] = useState(null)
  const [pagina, setPagina] = useState('login')
  const [paginaApp, setPaginaApp] = useState('home')
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      setUsuario(user)
      setCarregando(false)
    })
    return () => unsub()
  }, [])

  if (carregando) {
    return (
      <div style={styles.loading}>
        <div style={styles.loadingIcon}>🎵</div>
        <p style={styles.loadingText}>Carregando SoundWave...</p>
      </div>
    )
  }

  if (!usuario) {
    return pagina === 'login'
      ? <Login onNavigate={setPagina} />
      : <Register onNavigate={setPagina} />
  }

  const renderPagina = () => {
    switch (paginaApp) {
      case 'home':     return <Home usuario={usuario} />
      case 'search':   return <Search />
      case 'library':  return <Library usuario={usuario} />
      case 'chat':     return <Chat />
      case 'profile':  return <Profile usuario={usuario} />
      default:         return <Home usuario={usuario} />
    }
  }

  return (
    <PlayerProvider>
      <div style={styles.app}>
        {renderPagina()}
        <Player />
        <NavBar paginaAtual={paginaApp} onNavegar={setPaginaApp} />
      </div>
    </PlayerProvider>
  )
}

const styles = {
  app: {
    minHeight: '100vh',
    background: 'linear-gradient(180deg, #0f0f1a 0%, #1a1a2e 100%)',
    fontFamily: "'Segoe UI', sans-serif",
  },
  loading: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    background: '#0f0f1a',
  },
  loadingIcon: { fontSize: '48px', marginBottom: '16px' },
  loadingText: {
    color: 'rgba(255,255,255,0.5)',
    fontFamily: "'Segoe UI', sans-serif",
    fontSize: '16px',
  },
}