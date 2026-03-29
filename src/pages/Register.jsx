// src/pages/Register.jsx
import { useState } from 'react'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'

export default function Register({ onNavigate }) {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [carregando, setCarregando] = useState(false)

  const handleRegister = async () => {
    if (!nome || !email || !senha) {
      setErro('Preencha todos os campos!')
      return
    }
    if (senha.length < 6) {
      setErro('A senha deve ter pelo menos 6 caracteres!')
      return
    }
    setCarregando(true)
    setErro('')
    try {
      // Cria o usuário no Firebase Auth
      const resultado = await createUserWithEmailAndPassword(auth, email, senha)
      
      // Salva o nome do usuário
      await updateProfile(resultado.user, { displayName: nome })
      
      // Salva dados extras no Firestore
      await setDoc(doc(db, 'usuarios', resultado.user.uid), {
        nome: nome,
        email: email,
        criadoEm: new Date(),
        playlists: [],
        fotoPerfil: ''
      })
      // Cadastro feito! App.jsx vai detectar automaticamente
    } catch (error) {
      if (error.code === 'auth/email-already-in-use') setErro('E-mail já cadastrado!')
      else if (error.code === 'auth/invalid-email') setErro('E-mail inválido!')
      else if (error.code === 'auth/weak-password') setErro('Senha muito fraca!')
      else setErro('Erro ao cadastrar. Tente novamente.')
    }
    setCarregando(false)
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>🎵</div>
        <h1 style={styles.title}>SoundWave</h1>
        <p style={styles.subtitle}>Crie sua conta grátis</p>

        {erro && <div style={styles.erro}>{erro}</div>}

        <input
          style={styles.input}
          type="text"
          placeholder="Seu nome"
          value={nome}
          onChange={e => setNome(e.target.value)}
        />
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
          placeholder="Crie uma senha (mín. 6 caracteres)"
          value={senha}
          onChange={e => setSenha(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleRegister()}
        />

        <button
          style={{...styles.btnPrimary, opacity: carregando ? 0.7 : 1}}
          onClick={handleRegister}
          disabled={carregando}
        >
          {carregando ? 'Criando conta...' : 'Criar conta grátis'}
        </button>

        <p style={styles.linkText}>
          Já tem conta?{' '}
          <span style={styles.link} onClick={() => onNavigate('login')}>
            Entrar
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