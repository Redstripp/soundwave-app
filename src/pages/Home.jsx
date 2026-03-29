// src/pages/Home.jsx
// Tela inicial — mostra músicas recentes e destaques

export default function Home({ usuario }) {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div>
          <p style={styles.greeting}>Olá, {usuario?.displayName || 'Usuário'} 👋</p>
          <h1 style={styles.title}>O que vamos ouvir?</h1>
        </div>
        <div style={styles.avatar}>
          {usuario?.displayName?.[0]?.toUpperCase() || '🎵'}
        </div>
      </div>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>🔥 Em Alta</h2>
        <div style={styles.emptyCard}>
          <p style={styles.emptyText}>🎵</p>
          <p style={styles.emptyLabel}>Suas músicas aparecerão aqui</p>
          <p style={styles.emptyHint}>Faça upload na aba Biblioteca</p>
        </div>
      </section>

      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>🎧 Adicionadas Recentemente</h2>
        <div style={styles.emptyCard}>
          <p style={styles.emptyText}>📂</p>
          <p style={styles.emptyLabel}>Nenhuma música ainda</p>
          <p style={styles.emptyHint}>Comece fazendo upload de uma música!</p>
        </div>
      </section>
    </div>
  )
}

const styles = {
  container: {
    padding: '24px 20px 100px',
    maxWidth: '600px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '32px',
  },
  greeting: {
    color: 'rgba(255,255,255,0.5)',
    fontSize: '14px',
    margin: '0 0 4px 0',
  },
  title: {
    color: '#fff',
    fontSize: '24px',
    fontWeight: '800',
    margin: 0,
  },
  avatar: {
    width: '44px',
    height: '44px',
    borderRadius: '50%',
    background: 'linear-gradient(135deg, #1db954, #17a344)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#000',
    fontWeight: '800',
    fontSize: '18px',
  },
  section: { marginBottom: '32px' },
  sectionTitle: {
    color: '#fff',
    fontSize: '18px',
    fontWeight: '700',
    margin: '0 0 16px 0',
  },
  emptyCard: {
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '16px',
    padding: '32px',
    textAlign: 'center',
    border: '1px dashed rgba(255,255,255,0.1)',
  },
  emptyText: { fontSize: '40px', margin: '0 0 12px 0' },
  emptyLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: '15px',
    margin: '0 0 4px 0',
    fontWeight: '600',
  },
  emptyHint: {
    color: 'rgba(255,255,255,0.3)',
    fontSize: '13px',
    margin: 0,
  },
}