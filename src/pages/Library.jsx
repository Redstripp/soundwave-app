// src/pages/Library.jsx
import { useState, useEffect } from 'react'
import { db } from '../firebase'
import { collection, query, orderBy, onSnapshot } from 'firebase/firestore'
import { usePlayer } from '../context/PlayerContext'
import UploadModal from '../components/UploadModal'

export default function Library() {
  const [songs, setSongs] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [loading, setLoading] = useState(true)

  // Pega as funções do player global
  const { playSong, currentSong, isPlaying } = usePlayer()

  useEffect(() => {
    const q = query(collection(db, 'songs'), orderBy('createdAt', 'desc'))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
      setSongs(list)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const formatDuration = (seconds) => {
    if (!seconds) return '--:--'
    const min = Math.floor(seconds / 60)
    const sec = Math.floor(seconds % 60)
    return `${min}:${sec.toString().padStart(2, '0')}`
  }

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#0f0f1a',
      paddingBottom: '140px' // Espaço para o player + NavBar
    },
    header: {
      background: 'linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%)',
      padding: '48px 20px 24px',
    },
    headerTop: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '8px'
    },
    title: {
      color: '#ffffff',
      fontSize: '28px',
      fontWeight: 'bold'
    },
    uploadBtn: {
      backgroundColor: '#1db954',
      color: '#000',
      border: 'none',
      borderRadius: '20px',
      padding: '10px 20px',
      fontSize: '14px',
      fontWeight: '700',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      gap: '6px'
    },
    subtitle: {
      color: '#b3b3b3',
      fontSize: '14px'
    },
    content: {
      padding: '16px 20px'
    },
    emptyState: {
      textAlign: 'center',
      padding: '60px 20px'
    },
    emptyIcon: { fontSize: '64px', marginBottom: '16px' },
    emptyTitle: {
      color: '#ffffff',
      fontSize: '20px',
      fontWeight: 'bold',
      marginBottom: '8px'
    },
    emptyText: {
      color: '#b3b3b3',
      fontSize: '14px',
      lineHeight: '1.5'
    },
    sectionTitle: {
      color: '#ffffff',
      fontSize: '18px',
      fontWeight: 'bold',
      marginBottom: '16px'
    },
    songCard: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '10px 12px',
      borderRadius: '8px',
      marginBottom: '4px',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    coverThumb: {
      width: '48px',
      height: '48px',
      borderRadius: '6px',
      backgroundColor: '#2a2a3e',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '20px',
      flexShrink: 0,
      overflow: 'hidden',
      position: 'relative'
    },
    songInfo: {
      flex: 1,
      minWidth: 0
    },
    songName: {
      fontSize: '15px',
      fontWeight: '600',
      marginBottom: '2px',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    artistName: {
      color: '#b3b3b3',
      fontSize: '13px',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    duration: {
      color: '#b3b3b3',
      fontSize: '13px',
      flexShrink: 0
    },
    loadingText: {
      color: '#b3b3b3',
      textAlign: 'center',
      padding: '40px',
      fontSize: '15px'
    },
    // Barra verde animada embaixo da capa quando a música está tocando
    playingBar: {
      position: 'absolute',
      bottom: 0, left: 0, right: 0,
      height: '3px',
      backgroundColor: '#1db954'
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <div style={styles.headerTop}>
          <div style={styles.title}>Sua Biblioteca</div>
          <button style={styles.uploadBtn} onClick={() => setShowModal(true)}>
            ➕ Upload
          </button>
        </div>
        <div style={styles.subtitle}>
          {songs.length} {songs.length === 1 ? 'música' : 'músicas'}
        </div>
      </div>

      <div style={styles.content}>
        {loading && (
          <div style={styles.loadingText}>🎵 Carregando músicas...</div>
        )}

        {!loading && songs.length === 0 && (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>🎵</div>
            <div style={styles.emptyTitle}>Nenhuma música ainda</div>
            <div style={styles.emptyText}>
              Clique em "Upload" para adicionar sua primeira música!
            </div>
          </div>
        )}

        {!loading && songs.length > 0 && (
          <>
            <div style={styles.sectionTitle}>Suas músicas</div>
            {songs.map((song) => {
              // Verifica se essa música está tocando agora
              const isThisSongPlaying = currentSong?.id === song.id && isPlaying

              return (
                <div
                  key={song.id}
                  style={styles.songCard}
                  onClick={() => playSong(song, songs)}
                  onMouseEnter={e => e.currentTarget.style.backgroundColor = '#1a1a2e'}
                  onMouseLeave={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  {/* Capa */}
                  <div style={styles.coverThumb}>
                    {song.coverUrl ? (
                      <img
                        src={song.coverUrl}
                        alt={song.name}
                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      />
                    ) : '🎵'}
                    {/* Barra verde se estiver tocando */}
                    {isThisSongPlaying && <div style={styles.playingBar} />}
                  </div>

                  {/* Nome e artista — verde se estiver tocando */}
                  <div style={styles.songInfo}>
                    <div style={{
                      ...styles.songName,
                      color: isThisSongPlaying ? '#1db954' : '#ffffff'
                    }}>
                      {isThisSongPlaying ? '▶ ' : ''}{song.name}
                    </div>
                    <div style={styles.artistName}>{song.artist}</div>
                  </div>

                  {/* Duração */}
                  <div style={styles.duration}>
                    {formatDuration(song.duration)}
                  </div>
                </div>
              )
            })}
          </>
        )}
      </div>

      {showModal && (
        <UploadModal
          onClose={() => setShowModal(false)}
          onUploadSuccess={() => setShowModal(false)}
        />
      )}
    </div>
  )
}