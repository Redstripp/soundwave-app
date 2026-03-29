// src/pages/Login.jsx
import { useState } from 'react'
import { signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

export default function Login({ onNavigate }) {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  const handleLogin = async () => {
    if (!email || !senha) {
      setErro('Preencha todos os campos!')
      return
    }
    setCarregando(true)
    setErro('')
    try {
      await signInWithEmailAndPassword(auth, email, senha)
      // Login feito! O App.jsx vai detectar automaticamente
    } catch (error) {
      if (error.code === 'auth/user-not-found') setErro('Usuário não encontrado!')
      else if (error.code === 'auth/wrong-password') setErro('Senha incorreta!')
      else if (error.code === 'auth/invalid-email') setErro('E-mail inválido!')
      else if (error.code === 'auth/invalid-credential') setErro('E-mail ou senha incorretos!')
      else setErro('Erro ao entrar. Tente novamente.')
    }
    setCarregando(false)
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>🎵</div>
        <h1 style={styles.title}>SoundWave</h1>
        <p style={styles.subtitle}>Entre na sua conta</p>

        {erro && <div style={styles.erro}>{erro}</div>}

        <input
          style={styles.input}
          type="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <input
          style={styles.input}
          type="password"
          placeholder="Sua senha"
          value={senha}
          onChange={e => setSenha(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleLogin()}
        />

        <button
          style={{...styles.btnPrimary, opacity: carregando ? 0.7 : 1}}
          onClick={handleLogin}
          disabled={carregando}
        >
          {carregando ? 'Entrando...' : 'Entrar'}
        </button>

        <p style={styles.linkText}>
          Não tem conta?{' '}
          <span style={styles.link} onClick={() => onNavigate('register')}>
            Criar conta grátis
          </span>
        </p>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    background: 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 50%, #16213e 100%)',
    padding: '20px',
    boxSizing: 'border-box',
    fontFamily: "'Segoe UI', sans-serif",
  },
  card: {
    background: 'rgba(255,255,255,0.05)',
    backdropFilter: 'blur(20px)',
    borderRadius: '24px',
    padding: '48px 40px',
    maxWidth: '400px',
    width: '100%',
    textAlign: 'center',
    border: '1px solid rgba(255,255,255,0.1)',
    boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
  },
  icon: { fontSize: '48px', marginBottom: '12px', display: 'block' },
  title: { color: '#fff', fontSize: '28px', fontWeight: '800', margin: '0 0 4px 0' },
  subtitle: { color: 'rgba(255,255,255,0.5)', fontSize: '14px', margin: '0 0 32px 0' },
  erro: {
    background: 'rgba(255,50,50,0.15)',
    border: '1px solid rgba(255,50,50,0.3)',
    color: '#ff6b6b',
    borderRadius: '12px',
    padding: '12px',
    marginBottom: '16px',
    fontSize: '14px',
  },
  input: {
    width: '100%',
    background: 'rgba(255,255,255,0.08)',
    border: '1px solid rgba(255,255,255,0.15)',
    borderRadius: '12px',
    padding: '14px 16px',
    color: '#fff',
    fontSize: '15px',
    marginBottom: '12px',
    boxSizing: 'border-box',
    outline: 'none',
  },
  btnPrimary: {
    width: '100%',
    background: '#1db954',
    color: '#000',
    border: 'none',
    borderRadius: '50px',
    padding: '16px',
    fontSize: '16px',
    fontWeight: '700',
    cursor: 'pointer',
    marginTop: '8px',
    marginBottom: '24px',
  },
  linkText: { color: 'rgba(255,255,255,0.5)', fontSize: '14px' },
  link: { color: '#1db954', cursor: 'pointer', fontWeight: '600' },
}