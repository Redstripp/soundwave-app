// src/pages/Profile.jsx
// Tela de perfil do usuário

import { auth } from '../firebase'

export default function Profile({ usuario }) {
  const handleSair = () => auth.signOut()

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Perfil</h1>

      <div style={styles.profileCard}>
        <div style={styles.avatar}>
          {usuario?.displayName?.[0]?.toUpperCase() || '🎵'}
        </div>
        <h2 style={styles.nome}>{usuario?.displayName || 'Usuário'}</h2>
        <p style={styles.email}>{usuario?.email}</p>
      </div>

      <div style={styles.statsRow}>
        <div style={styles.statCard}>
          <span style={styles.statNum}>0</span>
          <span style={styles.statLabel}>Músicas</span>
        </div>
        <div style={styles.statCard}>
          <span style={styles.statNum}>0</span>
          <span style={styles.statLabel}>Playlists</span>
        </div>
        <div style={styles.statCard}>
          <span style={styles.statNum}>0</span>
          <span style={styles.statLabel}>Seguidores</span>
        </div>
      </div>

      <div style={styles.menu}>
        <div style={styles.menuItem}>
          <span>🎵</span>
          <span>Minhas músicas</span>
          <span style={styles.arrow}>›</span>
        </div>
        <div style={styles.menuItem}>
          <span>💬</span>
          <span>Chat</span>
          <span style={styles.arrow}>›</span>
        </div>
        <div style={styles.menuItem}>
          <span>⚙️</span>
          <span>Configurações</span>
          <span style={styles.arrow}>›</span>
        </div>
      </div>

      <button style={styles.btnSair} onClick={handleSair}>
        Sair da conta
      </button>
    </div>
  )
}

const styles = {
  container: { padding: '24px 20px 100px', maxWidth: '600px', margin: '0 auto' },
  title: { color: '#fff', fontSize: '28px', fontWeight: '800', margin: '0 0 28px 0' },
  profileCard: {
    textAlign: 'center',
    padding: '32px 20px',
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '20px',
    marginBottom: '20px',
    border: '1px solid rgba(255,255,255,0.08)',
  },
  avatar: {
    width: '80px',
    height: '80px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #1db954, #17a344)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#000',
    fontWeight: '800',
    fontSize: '32px',
    margin: '0 auto 16px',
  },
  nome: { color: '#fff', fontSize: '22px', fontWeight: '700', margin: '0 0 4px 0' },
  email: { color: 'rgba(255,255,255,0.4)', fontSize: '14px', margin: 0 },
  statsRow: {
    display: 'flex',
    gap: '12px',
    marginBottom: '20px',
  },
  statCard: {
    flex: 1,
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '16px',
    padding: '16px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
    border: '1px solid rgba(255,255,255,0.08)',
  },
  statNum: { color: '#1db954', fontSize: '24px', fontWeight: '800' },
  statLabel: { color: 'rgba(255,255,255,0.4)', fontSize: '12px' },
  menu: {
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '16px',
    marginBottom: '20px',
    border: '1px solid rgba(255,255,255,0.08)',
    overflow: 'hidden',
  },
  menuItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '16px 20px',
    color: '#fff',
    fontSize: '15px',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    cursor: 'pointer',
  },
  arrow: { marginLeft: 'auto', color: 'rgba(255,255,255,0.3)', fontSize: '20px' },
  btnSair: {
    width: '100%',
    background: 'transparent',
    color: '#ff6b6b',
    border: '1px solid rgba(255,107,107,0.3)',
    borderRadius: '12px',
    padding: '16px',
    fontSize: '15px',
    fontWeight: '600',
    cursor: 'pointer',
  },
}