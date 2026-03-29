// src/context/PlayerContext.jsx
import { createContext, useContext, useState, useRef, useEffect } from 'react'

// Cria o "contexto" — é como uma variável global que qualquer tela pode acessar
const PlayerContext = createContext()

export function PlayerProvider({ children }) {
  const [currentSong, setCurrentSong] = useState(null)  // Música tocando agora
  const [playlist, setPlaylist] = useState([])           // Lista de músicas
  const [isPlaying, setIsPlaying] = useState(false)      // Está tocando?
  const [progress, setProgress] = useState(0)            // Progresso (0 a 1)
  const [currentTime, setCurrentTime] = useState(0)      // Segundos atuais
  const [duration, setDuration] = useState(0)            // Duração total
  const [volume, setVolume] = useState(1)                // Volume (0 a 1)

  // audioRef é a referência ao elemento de áudio do HTML5
  // É como um controle remoto para o áudio
  const audioRef = useRef(new Audio())

  // Quando a música muda, carrega o novo áudio
  useEffect(() => {
    if (!currentSong) return

    const audio = audioRef.current
    audio.src = currentSong.audioUrl
    audio.volume = volume
    audio.play()
    setIsPlaying(true)
  }, [currentSong])

  // Atualiza a barra de progresso enquanto a música toca
  useEffect(() => {
    const audio = audioRef.current

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime)
      setProgress(audio.duration ? audio.currentTime / audio.duration : 0)
    }

    const handleLoadedMetadata = () => {
      setDuration(audio.duration)
    }

    // Quando a música termina, toca a próxima automaticamente
    const handleEnded = () => {
      playNext()
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)

    // Remove os listeners quando o componente desmonta
    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [playlist])

  // Toca uma música específica
  const playSong = (song, songList = []) => {
    if (songList.length > 0) setPlaylist(songList)
    setCurrentSong(song)
  }

  // Play ou Pause
  const togglePlay = () => {
    const audio = audioRef.current
    if (isPlaying) {
      audio.pause()
    } else {
      audio.play()
    }
    setIsPlaying(!isPlaying)
  }

  // Próxima música
  const playNext = () => {
    if (playlist.length === 0) return
    const index = playlist.findIndex(s => s.id === currentSong?.id)
    const nextIndex = (index + 1) % playlist.length
    setCurrentSong(playlist[nextIndex])
  }

  // Música anterior
  const playPrev = () => {
    if (playlist.length === 0) return
    const index = playlist.findIndex(s => s.id === currentSong?.id)
    const prevIndex = (index - 1 + playlist.length) % playlist.length
    setCurrentSong(playlist[prevIndex])
  }

  // Quando o usuário arrasta a barra de progresso
  const seekTo = (ratio) => {
    const audio = audioRef.current
    if (audio.duration) {
      audio.currentTime = ratio * audio.duration
    }
  }

  // Formata segundos em "0:00"
  const formatTime = (secs) => {
    if (!secs || isNaN(secs)) return '0:00'
    const m = Math.floor(secs / 60)
    const s = Math.floor(secs % 60)
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <PlayerContext.Provider value={{
      currentSong,
      isPlaying,
      progress,
      currentTime,
      duration,
      playlist,
      playSong,
      togglePlay,
      playNext,
      playPrev,
      seekTo,
      formatTime
    }}>
      {children}
    </PlayerContext.Provider>
  )
}

// Hook para usar o player em qualquer componente
export const usePlayer = () => useContext(PlayerContext)