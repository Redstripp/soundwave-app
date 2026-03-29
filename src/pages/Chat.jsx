// src/pages/Chat.jsx
import { useState, useEffect, useRef } from 'react'
import { db, auth } from '../firebase'
import {
  collection, addDoc, query, orderBy,
  onSnapshot, serverTimestamp, doc,
  setDoc, getDocs, where
} from 'firebase/firestore'

export default function Chat() {
  const [aba, setAba] = useState('global')        // 'global' ou 'dm'
  const [mensagemGlobal, setMensagemGlobal] = useState('')
  const [mensagensDM, setMensagensDM] = useState('')
  const [chatsGlobal, setChatsGlobal] = useState([])
  const [usuarios, setUsuarios] = useState([])    // Lista de usuários para DM
  const [dmAtivo, setDmAtivo] = useState(null)    // Usuário selecionado no DM
  const [mensagensDMList, setMensagensDMList] = useState([])
  const [carregando, setCarregando] = useState(true)

  const fimGlobalRef = useRef(null)  // Para rolar para o final automaticamente
  const fimDMRef = useRef(null)

  const eu = auth.currentUser

  // --- CHAT GLOBAL: escuta mensagens em tempo real ---
  useEffect(() => {
    const q = query(
      collection(db, 'chat_global'),
      orderBy('createdAt', 'asc')
    )
    const unsub = onSnapshot(q, (snap) => {
      const lista = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      setChatsGlobal(lista)
      setCarregando(false)
    })
    return () => unsub()
  }, [])

  // Rola para o final quando chega nova mensagem no global
  useEffect(() => {
    fimGlobalRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [chatsGlobal])

  // --- LISTA DE USUÁRIOS para DM ---
  useEffect(() => {
    const buscarUsuarios = async () => {
      const snap = await getDocs(collection(db, 'usuarios'))
      const lista = snap.docs
        .map(d => ({ id: d.id, ...d.data() }))
        .filter(u => u.id !== eu.uid) // Remove o próprio usuário
      setUsuarios(lista)
    }
    buscarUsuarios()
  }, [])

  // --- DM: escuta mensagens do chat privado selecionado ---
  useEffect(() => {
    if (!dmAtivo) return

    // O ID da sala DM é formado pelos dois UIDs em ordem alfabética
    // Isso garante que os dois usuários acessem a mesma sala
    const salaId = [eu.uid, dmAtivo.id].sort().join('_')

    const q = query(
      collection(db, 'chat_dm', salaId, 'mensagens'),
      orderBy('createdAt', 'asc')
    )
    const unsub = onSnapshot(q, (snap) => {
      const lista = snap.docs.map(d => ({ id: d.id, ...d.data() }))
      setMensagensDMList(lista)
    })
    return () => unsub()
  }, [dmAtivo])

  // Rola para o final quando chega nova mensagem no DM
  useEffect(() => {
    fimDMRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensagensDMList])

  // --- SALVAR perfil do usuário no Firestore (para aparecer na lista de DM) ---
  useEffect(() => {
    const salvarPerfil = async () => {
      await setDoc(doc(db, 'usuarios', eu.uid), {
        uid: eu.uid,
        email: eu.email,
        nome: eu.displayName || eu.email.split('@')[0],
        fotoUrl: eu.photoURL || ''
      }, { merge: true })
    }
    salvarPerfil()
  }, [])

  // --- ENVIAR mensagem no chat global ---
  const enviarGlobal = async () => {
    if (!mensagemGlobal.trim()) return
    const texto = mensagemGlobal.trim()
    setMensagemGlobal('')
    await addDoc(collection(db, 'chat_global'), {
      texto,
      userId: eu.uid,
      userNome: eu.displayName || eu.email.split('@')[0],
      userEmail: eu.email,
      createdAt: serverTimestamp()
    })
  }

  // --- ENVIAR mensagem no DM ---
  const enviarDM = async () => {
    if (!mensagensDM.trim() || !dmAtivo) return
    const texto = mensagensDM.trim()
    setMensagensDM('')
    const salaId = [eu.uid, dmAtivo.id].sort().join('_')
    await addDoc(collection(db, 'chat_dm', salaId, 'mensagens'), {
      texto,
      userId: eu.uid,
      userNome: eu.displayName || eu.email.split('@')[0],
      createdAt: serverTimestamp()
    })
  }

  // Enviar com Enter
  const handleKeyGlobal = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      enviarGlobal()
    }
  }
  const handleKeyDM = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      enviarDM()
    }
  }

  // Formata hora — ex: "14:32"
  const formatarHora = (timestamp) => {
    if (!timestamp) return ''
    const data = timestamp.toDate ? timestamp.toDate() : new Date(timestamp)
    return data.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
  }

  // Pega as iniciais do nome para o avatar — ex: "Everton" → "E"
  const iniciais = (nome) => nome ? nome.charAt(0).toUpperCase() : '?'

  // Cor do avatar baseada no nome (sempre a mesma cor para o mesmo usuário)
  const corAvatar = (userId) => {
    const cores = ['#e74c3c','#e67e22','#f1c40f','#2ecc71','#1abc9c','#3498db','#9b59b6','#e91e63']
    let hash = 0
    for (let i = 0; i < userId.length; i++) hash += userId.charCodeAt(i)
    return cores[hash % cores.length]
  }

  // --- ESTILOS ---
  const s = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#0f0f1a',
      display: 'flex',
      flexDirection: 'column',
      paddingBottom: '140px'
    },
    header: {
      background: 'linear-gradient(180deg, #1a1a2e 0%, #0f0f1a 100%)',
      padding: '48px 20px 0px',
    },
    titulo: {
      color: '#fff',
      fontSize: '28px',
      fontWeight: 'bold',
      marginBottom: '16px'
    },
    // Abas: Global e Mensagens
    abas: {
      display: 'flex',
      gap: '0',
      borderBottom: '1px solid #2a2a3e'
    },
    aba: (ativo) => ({
      flex: 1,
      padding: '12px',
      background: 'transparent',
      border: 'none',
      borderBottom: ativo ? '2px solid #1db954' : '2px solid transparent',
      color: ativo ? '#1db954' : '#b3b3b3',
      fontSize: '14px',
      fontWeight: '700',
      cursor: 'pointer',
      textAlign: 'center'
    }),
    // Área das mensagens (rolável)
    mensagensArea: {
      flex: 1,
      overflowY: 'auto',
      padding: '16px 16px 8px',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      maxHeight: 'calc(100vh - 320px)'
    },
    // Balão de mensagem
    balao: (minha) => ({
      display: 'flex',
      flexDirection: minha ? 'row-reverse' : 'row',
      alignItems: 'flex-end',
      gap: '8px'
    }),
    avatar: (userId) => ({
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      backgroundColor: corAvatar(userId),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: '#fff',
      fontSize: '13px',
      fontWeight: 'bold',
      flexShrink: 0
    }),
    bolha: (minha) => ({
      maxWidth: '70%',
      backgroundColor: minha ? '#1db954' : '#1a1a2e',
      color: minha ? '#000' : '#fff',
      padding: '10px 14px',
      borderRadius: minha ? '18px 18px 4px 18px' : '18px 18px 18px 4px',
      fontSize: '14px',
      lineHeight: '1.4',
      border: minha ? 'none' : '1px solid #2a2a3e'
    }),
    nomeHora: (minha) => ({
      fontSize: '11px',
      color: '#b3b3b3',
      marginBottom: '4px',
      textAlign: minha ? 'right' : 'left'
    }),
    // Campo de texto + botão enviar
    inputArea: {
      position: 'fixed',
      bottom: '125px',
      left: 0,
      right: 0,
      padding: '10px 16px',
      backgroundColor: '#0f0f1a',
      borderTop: '1px solid #2a2a3e',
      display: 'flex',
      gap: '10px',
      alignItems: 'center'
    },
    input: {
      flex: 1,
      padding: '12px 16px',
      backgroundColor: '#1a1a2e',
      border: '1px solid #2a2a3e',
      borderRadius: '24px',
      color: '#fff',
      fontSize: '14px',
      outline: 'none'
    },
    enviarBtn: {
      width: '44px',
      height: '44px',
      borderRadius: '50%',
      backgroundColor: '#1db954',
      border: 'none',
      color: '#000',
      fontSize: '18px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0
    },
    // Lista de usuários no DM
    usuarioItem: (ativo) => ({
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 16px',
      cursor: 'pointer',
      backgroundColor: ativo ? '#1a1a2e' : 'transparent',
      borderBottom: '1px solid #1a1a2e'
    }),
    usuarioNome: {
      color: '#fff',
      fontSize: '15px',
      fontWeight: '600'
    },
    usuarioEmail: {
      color: '#b3b3b3',
      fontSize: '12px'
    },
    voltarBtn: {
      background: 'none',
      border: 'none',
      color: '#1db954',
      fontSize: '14px',
      cursor: 'pointer',
      padding: '12px 16px',
      fontWeight: '600',
      textAlign: 'left'
    },
    carregando: {
      color: '#b3b3b3',
      textAlign: 'center',
      padding: '40px'
    },
    semMensagens: {
      color: '#b3b3b3',
      textAlign: 'center',
      padding: '40px 20px',
      fontSize: '14px'
    }
  }

  return (
    <div style={s.container}>

      {/* Cabeçalho */}
      <div style={s.header}>
        <div style={s.titulo}>💬 Chat</div>
        <div style={s.abas}>
          <button style={s.aba(aba === 'global')} onClick={() => setAba('global')}>
            🌍 Global
          </button>
          <button style={s.aba(aba === 'dm')} onClick={() => setAba('dm')}>
            👤 Mensagens
          </button>
        </div>
      </div>

      {/* ===== ABA GLOBAL ===== */}
      {aba === 'global' && (
        <>
          <div style={s.mensagensArea}>
            {carregando && <div style={s.carregando}>Carregando mensagens...</div>}
            {!carregando && chatsGlobal.length === 0 && (
              <div style={s.semMensagens}>
                Nenhuma mensagem ainda.{'\n'}Seja o primeiro a escrever! 👋
              </div>
            )}
            {chatsGlobal.map(msg => {
              const minha = msg.userId === eu.uid
              return (
                <div key={msg.id} style={s.balao(minha)}>
                  <div style={s.avatar(msg.userId)}>
                    {iniciais(msg.userNome)}
                  </div>
                  <div>
                    <div style={s.nomeHora(minha)}>
                      {minha ? 'Você' : msg.userNome} · {formatarHora(msg.createdAt)}
                    </div>
                    <div style={s.bolha(minha)}>{msg.texto}</div>
                  </div>
                </div>
              )
            })}
            <div ref={fimGlobalRef} />
          </div>

          {/* Input global */}
          <div style={s.inputArea}>
            <input
              style={s.input}
              placeholder="Mensagem para todos..."
              value={mensagemGlobal}
              onChange={e => setMensagemGlobal(e.target.value)}
              onKeyDown={handleKeyGlobal}
            />
            <button style={s.enviarBtn} onClick={enviarGlobal}>➤</button>
          </div>
        </>
      )}

      {/* ===== ABA DM ===== */}
      {aba === 'dm' && (
        <>
          {/* Se nenhum usuário foi selecionado, mostra a lista */}
          {!dmAtivo && (
            <div>
              {usuarios.length === 0 && (
                <div style={s.semMensagens}>
                  Nenhum outro usuário cadastrado ainda.
                </div>
              )}
              {usuarios.map(u => (
                <div
                  key={u.id}
                  style={s.usuarioItem(false)}
                  onClick={() => setDmAtivo(u)}
                >
                  <div style={s.avatar(u.id)}>{iniciais(u.nome)}</div>
                  <div>
                    <div style={s.usuarioNome}>{u.nome}</div>
                    <div style={s.usuarioEmail}>{u.email}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Se um usuário foi selecionado, mostra o chat privado */}
          {dmAtivo && (
            <>
              <button style={s.voltarBtn} onClick={() => setDmAtivo(null)}>
                ← Voltar
              </button>
              <div style={{ padding: '0 16px 12px', borderBottom: '1px solid #2a2a3e' }}>
                <div style={{ color: '#fff', fontWeight: 'bold', fontSize: '16px' }}>
                  {dmAtivo.nome}
                </div>
                <div style={{ color: '#b3b3b3', fontSize: '12px' }}>{dmAtivo.email}</div>
              </div>

              <div style={s.mensagensArea}>
                {mensagensDMList.length === 0 && (
                  <div style={s.semMensagens}>
                    Nenhuma mensagem ainda.{'\n'}Diga olá! 👋
                  </div>
                )}
                {mensagensDMList.map(msg => {
                  const minha = msg.userId === eu.uid
                  return (
                    <div key={msg.id} style={s.balao(minha)}>
                      <div style={s.avatar(msg.userId)}>
                        {iniciais(msg.userNome)}
                      </div>
                      <div>
                        <div style={s.nomeHora(minha)}>
                          {minha ? 'Você' : msg.userNome} · {formatarHora(msg.createdAt)}
                        </div>
                        <div style={s.bolha(minha)}>{msg.texto}</div>
                      </div>
                    </div>
                  )
                })}
                <div ref={fimDMRef} />
              </div>

              {/* Input DM */}
              <div style={s.inputArea}>
                <input
                  style={s.input}
                  placeholder={`Mensagem para ${dmAtivo.nome}...`}
                  value={mensagensDM}
                  onChange={e => setMensagensDM(e.target.value)}
                  onKeyDown={handleKeyDM}
                />
                <button style={s.enviarBtn} onClick={enviarDM}>➤</button>
              </div>
            </>
          )}
        </>
      )}

    </div>
  )
}