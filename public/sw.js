// public/sw.js
// Service Worker — faz o app funcionar offline

const CACHE_NAME = 'soundwave-v1'

// Arquivos que vão ser guardados no cache para funcionar offline
const ARQUIVOS_CACHE = [
  '/',
  '/index.html',
  '/manifest.json'
]

// Quando o Service Worker é instalado, guarda os arquivos no cache
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ARQUIVOS_CACHE)
    })
  )
  self.skipWaiting()
})

// Quando o Service Worker é ativado, remove caches antigos
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((nomes) => {
      return Promise.all(
        nomes
          .filter((nome) => nome !== CACHE_NAME)
          .map((nome) => caches.delete(nome))
      )
    })
  )
  self.clients.claim()
})

// Quando o app faz uma requisição, tenta buscar da internet
// Se não tiver internet, usa o cache
self.addEventListener('fetch', (event) => {
  // Ignora requisições que não são GET
  if (event.request.method !== 'GET') return

  // Ignora requisições do Firebase e Cloudinary (precisam de internet)
  const url = event.request.url
  if (
    url.includes('firestore.googleapis.com') ||
    url.includes('firebase') ||
    url.includes('cloudinary') ||
    url.includes('googleapis')
  ) return

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        // Salva uma cópia da resposta no cache
        const copia = response.clone()
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, copia)
        })
        return response
      })
      .catch(() => {
        // Se não tiver internet, usa o cache
        return caches.match(event.request).then((cached) => {
          return cached || caches.match('/')
        })
      })
  )
})