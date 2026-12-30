const DB_NAME = 'skillora-videos'
const STORE = 'videos'

function openDatabase() {
  return new Promise((resolve, reject) => {
    if (!window.indexedDB) {
      reject(new Error('Le stockage local est indisponible dans ce navigateur.'))
      return
    }
    const request = indexedDB.open(DB_NAME, 1)
    request.onupgradeneeded = () => {
      const store = request.result.createObjectStore(STORE, { keyPath: 'id', autoIncrement: true })
      store.createIndex('skill', 'skill')
    }
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(new Error('Impossible d’ouvrir le stockage local.'))
    request.onblocked = () => reject(new Error('Fermez les autres onglets Skillora puis réessayez.'))
  })
}

export async function saveVideo(video) {
  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, 'readwrite')
    transaction.objectStore(STORE).add(video)
    transaction.oncomplete = () => { db.close(); resolve() }
    transaction.onerror = transaction.onabort = () => {
      db.close()
      reject(new Error('Enregistrement impossible. Vérifiez l’espace disponible dans le navigateur.'))
    }
  })
}

export async function listVideos(skill) {
  const db = await openDatabase()
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE, 'readonly')
    const request = transaction.objectStore(STORE).index('skill').getAll(skill)
    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(new Error('Impossible de charger les vidéos locales.'))
    transaction.oncomplete = () => db.close()
    transaction.onabort = () => db.close()
  })
}
