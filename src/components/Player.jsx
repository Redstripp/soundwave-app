// src/components/Player.jsx
import { useState } from 'react'
import { usePlayer } from '../context/PlayerContext'

export default function Player() {
  const {
    currentSong,
    isPlaying,
    progress,
    currentTime,
    duration,
    togglePlay,
    playNext,
    playPrev,
    seekTo,
    formatTime
  } = usePlayer()

  const [dragging, setDragging] = useState(false)

  // Se não tem música selecionada, não mostra o player
  if (!currentSong) return null

  // Quando o usuário clica na barra de progresso
  const handleSeek = (e) => {
    const bar = e.currentTarget
    const rect = bar.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    seekTo(Math.max(0, Math.min(1, ratio)))
  }

  const styles = {
    // Player fixo na parte inferior, acima da NavBar
    container: {
      position: 'fixed',
      bottom: '60px', // Altura da NavBar
      left: 0,
      right: 0,
      backgroundColor: '#1a1a2e',
      borderTop: '1px solid #2a2a3e',
      padding: '10px 16px 8px',
      zIndex: 500,
      boxShadow: '0 -4px 20px rgba(0,0,0,0.4)'
    },
    // Linha superior: capa + info + controles
    topRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      marginBottom: '8px'
    },
    // Capa da música
    cover: {
      width: '40px',
      height: '40px',
      borderRadius: '6px',
      backgroundColor: '#2a2a3e',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '18px',
      flexShrink: 0,
      overflow: 'hidden'
    },
    // Nome e artista
    songInfo: {
      flex: 1,
      minWidth: 0
    },
    songName: {
      color: '#ffffff',
      fontSize: '13px',
      fontWeight: '600',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    artistName: {
      color: '#b3b3b3',
      fontSize: '12px',
      overflow: 'hidden',
      textOverflow: 'ellipsis',
      whiteSpace: 'nowrap'
    },
    // Botões de controle (anterior, play/pause, próximo)
    controls: {
      display: 'flex',
      alignItems: 'center',
      gap: '16px',
      flexShrink: 0
    },
    controlBtn: {
      background: 'none',
      border: 'none',
      color: '#b3b3b3',
      fontSize: '18px',
      cursor: 'pointer',
      padding: '4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    // Botão play/pause (maior e verde)
    playBtn: {
      background: '#1db954',
      border: 'none',
      borderRadius: '50%',
      width: '36px',
      height: '36px',
      color: '#000',
      fontSize: '16px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    },
    // Linha inferior: tempo + barra de progresso
    bottomRow: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px'
    },
    timeText: {
      color: '#b3b3b3',
      fontSize: '11px',
      flexShrink: 0,
      minWidth: '32px'
    },
    // Barra de progresso (fundo)
    progressBar: {
      flex: 1,
      height: '3px',
      backgroundColor: '#2a2a3e',
      borderRadius: '2px',
      cursor: 'pointer',
      position: 'relative'
    },
    // Barra de progresso (parte colorida)
    progressFill: {
      height: '100%',
      backgroundColor: '#1db954',
      borderRadius: '2px',
      width: `${progress * 100}%`,
      pointerEvents: 'none'
    }
  }

  return (
    <div style={styles.container}>

      {/* Linha superior: capa + nome + controles */}
      <div style={styles.topRow}>

        {/* Capa da música */}
        <div style={styles.cover}>
          {currentSong.coverUrl ? (
            <img
              src={currentSong.coverUrl}
              alt={currentSong.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : '🎵'}
        </div>

        {/* Nome e artista */}
        <div style={styles.songInfo}>
          <div style={styles.songName}>{currentSong.name}</div>
          <div style={styles.artistName}>{currentSong.artist}</div>
        </div>

        {/* Botões: anterior, play/pause, próximo */}
        <div style={styles.controls}>
          <button style={styles.controlBtn} onClick={playPrev}>⏮</button>
          <button style={styles.playBtn} onClick={togglePlay}>
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button style={styles.controlBtn} onClick={playNext}>⏭</button>
        </div>

      </div>

      {/* Linha inferior: tempo + barra de progresso */}
      <div style={styles.bottomRow}>
        <span style={styles.timeText}>{formatTime(currentTime)}</span>

        {/* Barra de progresso clicável */}
        <div style={styles.progressBar} onClick={handleSeek}>
          <div style={styles.progressFill} />
        </div>

        <span style={{ ...styles.timeText, textAlign: 'right' }}>
          {formatTime(duration)}
        </span>
      </div>

    </div>
  )
}