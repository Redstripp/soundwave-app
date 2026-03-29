// src/components/UploadModal.jsx
import { useState } from 'react'
import { db, auth } from '../firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { uploadToCloudinary } from '../cloudinary'

export default function UploadModal({ onClose, onUploadSuccess }) {
  // Esses são os "estados" — variáveis que a tela usa para se atualizar
  const [songName, setSongName] = useState('')       // Nome da música
  const [artistName, setArtistName] = useState('')   // Nome do artista
  const [audioFile, setAudioFile] = useState(null)   // Arquivo MP3 escolhido
  const [coverFile, setCoverFile] = useState(null)   // Imagem de capa (opcional)
  const [progress, setProgress] = useState(0)        // % do upload (0 a 100)
  const [status, setStatus] = useState('')           // Mensagem de status
  const [loading, setLoading] = useState(false)      // Está carregando?
  const [error, setError] = useState('')             // Mensagem de erro

  // Essa função roda quando o usuário clica em "Fazer Upload"
  const handleUpload = async () => {
    // --- VALIDAÇÕES: verifica se o usuário preencheu tudo ---
    if (!songName.trim()) {
      setError('Por favor, digite o nome da música.')
      return
    }
    if (!artistName.trim()) {
      setError('Por favor, digite o nome do artista.')
      return
    }
    if (!audioFile) {
      setError('Por favor, selecione um arquivo de música (MP3).')
      return
    }

    // Verifica se o arquivo é realmente um áudio
    if (!audioFile.type.startsWith('audio/')) {
      setError('O arquivo selecionado não é um áudio válido.')
      return
    }

    // Verifica se o arquivo é menor que 20MB (limite razoável)
    if (audioFile.size > 20 * 1024 * 1024) {
      setError('O arquivo é muito grande. Use arquivos menores que 20MB.')
      return
    }

    try {
      setLoading(true)
      setError('')

      // --- PASSO 1: Upload do áudio no Cloudinary ---
      setStatus('Enviando música...')
      setProgress(10)

      const audioResult = await uploadToCloudinary(audioFile)
      setProgress(60)

      // --- PASSO 2: Upload da capa (se o usuário escolheu uma) ---
      let coverUrl = ''
      if (coverFile) {
        setStatus('Enviando capa...')
        const coverResult = await uploadToCloudinary(coverFile)
        coverUrl = coverResult.url
        setProgress(80)
      }

      // --- PASSO 3: Salvar os dados no Firestore ---
      setStatus('Salvando informações...')

      await addDoc(collection(db, 'songs'), {
        name: songName.trim(),           // Nome da música
        artist: artistName.trim(),       // Nome do artista
        audioUrl: audioResult.url,       // Link do MP3 no Cloudinary
        publicId: audioResult.publicId,  // ID interno do Cloudinary
        duration: audioResult.duration,  // Duração em segundos
        coverUrl: coverUrl,              // Link da capa (pode ser vazio)
        userId: auth.currentUser.uid,    // ID do usuário que fez upload
        userEmail: auth.currentUser.email,
        createdAt: serverTimestamp()     // Data/hora do upload
      })

      setProgress(100)
      setStatus('Upload concluído com sucesso! 🎉')

      // Espera 1.5 segundos e fecha o modal
      setTimeout(() => {
        onUploadSuccess()  // Avisa a Library para atualizar a lista
        onClose()          // Fecha o modal
      }, 1500)

    } catch (err) {
      console.error('Erro no upload:', err)
      setError('Erro ao fazer upload: ' + err.message)
      setStatus('')
      setProgress(0)
    } finally {
      setLoading(false)
    }
  }

  // --- ESTILOS (CSS em JavaScript) ---
  const styles = {
    // Fundo escuro atrás do modal (cobre a tela toda)
    overlay: {
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.85)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    },
    // A caixa branca/escura do modal
    modal: {
      backgroundColor: '#1a1a2e',
      borderRadius: '16px',
      padding: '32px',
      width: '100%',
      maxWidth: '460px',
      border: '1px solid #2a2a3e',
      boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
    },
    title: {
      color: '#ffffff',
      fontSize: '22px',
      fontWeight: 'bold',
      marginBottom: '24px',
      textAlign: 'center'
    },
    label: {
      display: 'block',
      color: '#b3b3b3',
      fontSize: '13px',
      marginBottom: '6px',
      fontWeight: '600',
      textTransform: 'uppercase',
      letterSpacing: '0.5px'
    },
    input: {
      width: '100%',
      padding: '12px 16px',
      backgroundColor: '#0f0f1a',
      border: '1px solid #2a2a3e',
      borderRadius: '8px',
      color: '#ffffff',
      fontSize: '15px',
      marginBottom: '16px',
      outline: 'none',
      boxSizing: 'border-box'
    },
    // Área de seleção de arquivo
    fileArea: {
      border: '2px dashed #2a2a3e',
      borderRadius: '8px',
      padding: '20px',
      textAlign: 'center',
      marginBottom: '16px',
      cursor: 'pointer',
      backgroundColor: '#0f0f1a'
    },
    fileText: {
      color: '#b3b3b3',
      fontSize: '14px',
      marginBottom: '8px'
    },
    fileName: {
      color: '#1db954',
      fontSize: '13px',
      fontWeight: 'bold'
    },
    // Barra de progresso (fundo cinza)
    progressBar: {
      width: '100%',
      height: '6px',
      backgroundColor: '#2a2a3e',
      borderRadius: '3px',
      marginBottom: '8px',
      overflow: 'hidden'
    },
    // Barra de progresso (parte verde que cresce)
    progressFill: {
      height: '100%',
      backgroundColor: '#1db954',
      borderRadius: '3px',
      transition: 'width 0.3s ease',
      width: `${progress}%`
    },
    statusText: {
      color: '#1db954',
      fontSize: '13px',
      textAlign: 'center',
      marginBottom: '12px'
    },
    errorText: {
      color: '#ff4444',
      fontSize: '13px',
      textAlign: 'center',
      marginBottom: '12px',
      padding: '10px',
      backgroundColor: 'rgba(255,68,68,0.1)',
      borderRadius: '8px'
    },
    // Área dos botões (lado a lado)
    buttonRow: {
      display: 'flex',
      gap: '12px',
      marginTop: '8px'
    },
    cancelBtn: {
      flex: 1,
      padding: '14px',
      backgroundColor: 'transparent',
      border: '1px solid #2a2a3e',
      borderRadius: '8px',
      color: '#b3b3b3',
      fontSize: '15px',
      cursor: 'pointer',
      fontWeight: '600'
    },
    uploadBtn: {
      flex: 2,
      padding: '14px',
      backgroundColor: loading ? '#145c32' : '#1db954',
      border: 'none',
      borderRadius: '8px',
      color: '#000000',
      fontSize: '15px',
      cursor: loading ? 'not-allowed' : 'pointer',
      fontWeight: '700'
    }
  }

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.title}>🎵 Upload de Música</div>

        {/* Campo: Nome da música */}
        <label style={styles.label}>Nome da Música *</label>
        <input
          style={styles.input}
          type="text"
          placeholder="Ex: Blinding Lights"
          value={songName}
          onChange={(e) => setSongName(e.target.value)}
          disabled={loading}
        />

        {/* Campo: Nome do artista */}
        <label style={styles.label}>Artista *</label>
        <input
          style={styles.input}
          type="text"
          placeholder="Ex: The Weeknd"
          value={artistName}
          onChange={(e) => setArtistName(e.target.value)}
          disabled={loading}
        />

        {/* Campo: Selecionar MP3 */}
        <label style={styles.label}>Arquivo de Música (MP3) *</label>
        <div
          style={styles.fileArea}
          onClick={() => !loading && document.getElementById('audioInput').click()}
        >
          <div style={styles.fileText}>
            {audioFile ? '✅ Arquivo selecionado:' : '🎵 Clique aqui para escolher o MP3'}
          </div>
          {audioFile && (
            <div style={styles.fileName}>{audioFile.name}</div>
          )}
          <input
            id="audioInput"
            type="file"
            accept="audio/*"
            style={{ display: 'none' }}
            onChange={(e) => setAudioFile(e.target.files[0])}
            disabled={loading}
          />
        </div>

        {/* Campo: Imagem de capa (opcional) */}
        <label style={styles.label}>Capa da Música (opcional)</label>
        <div
          style={styles.fileArea}
          onClick={() => !loading && document.getElementById('coverInput').click()}
        >
          <div style={styles.fileText}>
            {coverFile ? '✅ Capa selecionada:' : '🖼️ Clique aqui para escolher uma imagem'}
          </div>
          {coverFile && (
            <div style={styles.fileName}>{coverFile.name}</div>
          )}
          <input
            id="coverInput"
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={(e) => setCoverFile(e.target.files[0])}
            disabled={loading}
          />
        </div>

        {/* Barra de progresso (só aparece quando está carregando) */}
        {loading && (
          <>
            <div style={styles.progressBar}>
              <div style={styles.progressFill} />
            </div>
            <div style={styles.statusText}>{status}</div>
          </>
        )}

        {/* Mensagem de sucesso */}
        {!loading && status && (
          <div style={styles.statusText}>{status}</div>
        )}

        {/* Mensagem de erro */}
        {error && (
          <div style={styles.errorText}>⚠️ {error}</div>
        )}

        {/* Botões: Cancelar e Upload */}
        <div style={styles.buttonRow}>
          <button
            style={styles.cancelBtn}
            onClick={onClose}
            disabled={loading}
          >
            Cancelar
          </button>
          <button
            style={styles.uploadBtn}
            onClick={handleUpload}
            disabled={loading}
          >
            {loading ? 'Enviando...' : '⬆️ Fazer Upload'}
          </button>
        </div>

      </div>
    </div>
  )
}