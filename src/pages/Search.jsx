// src/pages/Search.jsx
// Tela de busca de músicas

import { useState } from 'react'

export default function Search() {
  const [busca, setBusca] = useState('')

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Buscar</h1>

      <div style={styles.searchBox}>
        <span style={styles.searchIcon}>🔍</span>
        <input
          style={styles.input}
          type="text"
          placeholder="Músicas, artistas..."
          value={busca}
          onChange={e => setBusca(e.target.value)}
        />
      </div>

      {busca === '' ? (
        <div style={styles.categorias}>
          <h2 style={styles.subtitle}>Explorar categorias</h2>
          <div style={styles.grid}>
            {categorias.map(cat => (
              <div key={cat.nome} style={{...styles.catCard, background: cat.cor}}>
                <span style={styles.catIcon}>{cat.icon}</span>
                <span style={styles.catNome}>{cat.nome}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div style={styles.resultados}>
          <p style={styles.semResultado}>
            Buscando por "<strong>{busca}</strong>"...
          </p>
          <p style={styles.hint}>Upload de músicas disponível na aba Biblioteca</p>
        </div>
      )}
    </div>
  )
}

const categorias = [
  { nome: 'Pop', icon: '🎤', cor: '#e91e8c' },
  { nome: 'Rock', icon: '🎸', cor: '#e53935' },
  { nome: 'Hip Hop', icon: '🎧', cor: '#8e24aa' },
  { nome: 'Eletrônica', icon: '🎛️', cor: '#00acc1' },
  { nome: 'Sertanejo', icon: '🤠', cor: '#f57c00' },
  { nome: 'Funk', icon: '🔥', cor: '#43a047' },
  { nome: 'Gospel', icon: '✝️', cor: '#1e88e5' },
  { nome: 'Clássico', icon: '🎻', cor: '#6d4c41' },
]

const styles = {
  container: { padding: '24px 20px 100px', maxWidth: '600px', margin: '0 auto' },
  title: { color: '#fff', fontSize: '28px', fontWeight: '800', margin: '0 0 20px 0' },
  searchBox: {
    display: 'flex',
    alignItems: 'center',
    background: 'rgba(255,255,255,0.1)',
    borderRadius: '12px',
    padding: '12px 16px',
    marginBottom: '28px',
    border: '1px solid rgba(255,255,255,0.15)',
  },
  searchIcon: { fontSize: '18px', marginRight: '10px' },
  input: {
    background: 'transparent',
    border: 'none',
    outline: 'none',
    color: '#fff',
    fontSize: '16px',
    width: '100%',
  },
  subtitle: { color: '#fff', fontSize: '18px', fontWeight: '700', margin: '0 0 16px 0' },
  grid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '12px',
  },
  catCard: {
    borderRadius: '12px',
    padding: '20px 16px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'pointer',
  },
  catIcon: { fontSize: '24px' },
  catNome: { color: '#fff', fontWeight: '700', fontSize: '15px' },
  resultados: { textAlign: 'center', padding: '40px 0' },
  semResultado: { color: 'rgba(255,255,255,0.6)', fontSize: '15px', marginBottom: '8px' },
  hint: { color: 'rgba(255,255,255,0.3)', fontSize: '13px' },
}