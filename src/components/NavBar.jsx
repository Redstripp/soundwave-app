// src/components/NavBar.jsx
export default function NavBar({ paginaAtual, onNavegar }) {
  const itens = [
    { id: 'home', icon: '🏠', label: 'Início' },
    { id: 'search', icon: '🔍', label: 'Buscar' },
    { id: 'library', icon: '🎵', label: 'Biblioteca' },
    { id: 'chat', icon: '💬', label: 'Chat' },
    { id: 'profile', icon: '👤', label: 'Perfil' },
  ]

  return (
    <nav style={styles.nav}>
      {itens.map(item => (
        <button
          key={item.id}
          style={{
            ...styles.btn,
            ...(paginaAtual === item.id ? styles.btnAtivo : {})
          }}
          onClick={() => onNavegar(item.id)}
        >
          <span style={styles.icon}>{item.icon}</span>
          <span style={{
            ...styles.label,
            color: paginaAtual === item.id ? '#1db954' : 'rgba(255,255,255,0.4)'
          }}>
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  )
}

const styles = {
  nav: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    background: '#0f0f1a',
    borderTop: '1px solid rgba(255,255,255,0.08)',
    display: 'flex',
    justifyContent: 'space-around',
    padding: '8px 0 16px',
    zIndex: 100,
  },
  btn: {
    background: 'transparent',
    border: 'none',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '4px',
    cursor: 'pointer',
    padding: '8px 12px',
  },
  btnAtivo: {},
  icon: { fontSize: '22px' },
  label: { fontSize: '11px', fontWeight: '600' },
}