import { initializeApp, type FirebaseApp } from 'firebase/app'
import {
  getDatabase,
  ref,
  onValue,
  runTransaction,
  push,
  serverTimestamp,
  type Database,
} from 'firebase/database'
import { PRODUCTS } from '../data/content'

export interface GuestbookEntry {
  id: string
  name: string
  message: string
  createdAt: number
}

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
}

const hasFirebaseConfig = Boolean(firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.databaseURL)

let app: FirebaseApp | null = null
let db: Database | null = null

if (hasFirebaseConfig) {
  try {
    app = initializeApp(firebaseConfig)
    db = getDatabase(app)
  } catch {
    db = null
  }
}

export const isFirebaseConnected = Boolean(db)

const STORAGE_KEYS = {
  likes: 'thangnct_product_likes_v1',
  coffees: 'thangnct_coffee_cheers_v1',
  guestbook: 'thangnct_guestbook_v1',
}

const DEFAULT_GUESTBOOK: GuestbookEntry[] = [
  {
    id: 'seed-1',
    name: 'Minh Khôi · Phòng 302',
    message: 'Ghé phòng 204 uống chén trà mạn, xé tờ lịch bloc đỏ mà nhớ khu tập thể cũ quá!',
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
  },
  {
    id: 'seed-2',
    name: 'Lan Anh',
    message: 'Bật đài Rigonda nghe tiếng mưa chiều rồi vặn tivi Neptun xem sản phẩm mê tít luôn.',
    createdAt: Date.now() - 1000 * 60 * 60 * 19,
  },
]

function getDefaultLikes(): Record<string, number> {
  const map: Record<string, number> = {}
  PRODUCTS.forEach((p) => {
    map[p.id] = p.initialLikes
  })
  return map
}

export function subscribeDeskStats(callbacks: {
  onLikes: (likes: Record<string, number>) => void
  onCoffees: (count: number) => void
  onGuestbook: (entries: GuestbookEntry[]) => void
}): () => void {
  if (db) {
    const likesRef = ref(db, 'desk/likes')
    const coffeesRef = ref(db, 'desk/coffees')
    const guestbookRef = ref(db, 'desk/guestbook')

    const u1 = onValue(likesRef, (snap) => {
      const val = snap.val() as Record<string, number> | null
      callbacks.onLikes({ ...getDefaultLikes(), ...(val ?? {}) })
    })
    const u2 = onValue(coffeesRef, (snap) => {
      const val = snap.val() as number | null
      callbacks.onCoffees(typeof val === 'number' ? val : 128)
    })
    const u3 = onValue(guestbookRef, (snap) => {
      const val = snap.val() as Record<string, Omit<GuestbookEntry, 'id'>> | null
      if (!val) {
        callbacks.onGuestbook(DEFAULT_GUESTBOOK)
        return
      }
      const list = Object.entries(val)
        .map(([id, item]) => ({ id, ...item }))
        .sort((a, b) => (b.createdAt ?? 0) - (a.createdAt ?? 0))
        .slice(0, 30)
      callbacks.onGuestbook(list)
    })

    return () => {
      u1()
      u2()
      u3()
    }
  }

  // Local fallback mode when Firebase env vars aren't configured yet
  try {
    const savedLikes = JSON.parse(localStorage.getItem(STORAGE_KEYS.likes) || 'null')
    callbacks.onLikes(savedLikes ? { ...getDefaultLikes(), ...savedLikes } : getDefaultLikes())
  } catch {
    callbacks.onLikes(getDefaultLikes())
  }

  try {
    const savedCoffees = Number(localStorage.getItem(STORAGE_KEYS.coffees) || '128')
    callbacks.onCoffees(Number.isFinite(savedCoffees) ? savedCoffees : 128)
  } catch {
    callbacks.onCoffees(128)
  }

  try {
    const savedGb = JSON.parse(localStorage.getItem(STORAGE_KEYS.guestbook) || 'null')
    callbacks.onGuestbook(Array.isArray(savedGb) && savedGb.length > 0 ? savedGb : DEFAULT_GUESTBOOK)
  } catch {
    callbacks.onGuestbook(DEFAULT_GUESTBOOK)
  }

  return () => {}
}

export async function incrementProductLike(productId: string, currentLikes: Record<string, number>): Promise<Record<string, number>> {
  const nextCount = (currentLikes[productId] ?? 0) + 1
  const next = { ...currentLikes, [productId]: nextCount }

  if (db) {
    await runTransaction(ref(db, `desk/likes/${productId}`), (curr) => (typeof curr === 'number' ? curr + 1 : nextCount))
    return next
  }

  try {
    localStorage.setItem(STORAGE_KEYS.likes, JSON.stringify(next))
  } catch {
    // ignore storage errors
  }
  return next
}

export async function incrementCoffeeCheers(currentCount: number): Promise<number> {
  const next = currentCount + 1
  if (db) {
    await runTransaction(ref(db, 'desk/coffees'), (curr) => (typeof curr === 'number' ? curr + 1 : next))
    return next
  }
  try {
    localStorage.setItem(STORAGE_KEYS.coffees, String(next))
  } catch {
    // ignore
  }
  return next
}

export async function addGuestbookEntry(
  name: string,
  message: string,
  currentEntries: GuestbookEntry[]
): Promise<GuestbookEntry[]> {
  const cleanName = name.trim().slice(0, 40) || 'Khách ghé thăm'
  const cleanMessage = message.trim().slice(0, 240)
  if (!cleanMessage) return currentEntries

  if (db) {
    await push(ref(db, 'desk/guestbook'), {
      name: cleanName,
      message: cleanMessage,
      createdAt: serverTimestamp(),
    })
    return currentEntries
  }

  const newEntry: GuestbookEntry = {
    id: `local-${Date.now()}`,
    name: cleanName,
    message: cleanMessage,
    createdAt: Date.now(),
  }
  const updated = [newEntry, ...currentEntries].slice(0, 30)
  try {
    localStorage.setItem(STORAGE_KEYS.guestbook, JSON.stringify(updated))
  } catch {
    // ignore
  }
  return updated
}
