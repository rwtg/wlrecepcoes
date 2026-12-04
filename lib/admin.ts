import { collection, deleteDoc, doc, onSnapshot, serverTimestamp, setDoc, Timestamp } from 'firebase/firestore'
import { GoogleAuthProvider, getAuth, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth'
import { getDb, getFirebaseApp } from '@/lib/firebase'
import type { Reserva } from '@/lib/reservas'

/** Funções do painel /gestao-wl-30kfv1. As regras do Firestore (firestore.rules) decidem quem pode gravar. */

export type AdminUser = { email: string | null; name: string | null }

function auth() {
  const app = getFirebaseApp()
  if (!app) throw new Error('Firebase não configurado')
  return getAuth(app)
}

export function observarLogin(callback: (user: AdminUser | null) => void): () => void {
  if (!getFirebaseApp()) {
    callback(null)
    return () => {}
  }
  return onAuthStateChanged(auth(), (u) => callback(u ? { email: u.email, name: u.displayName } : null))
}

export async function entrarComGoogle() {
  await signInWithPopup(auth(), new GoogleAuthProvider())
}

export async function sair() {
  await signOut(auth())
}

/**
 * Escuta as datas e as observações. A coleção "notas" só o administrador consegue ler:
 * se ela for negada, esta conta não é de administrador (onNegado).
 */
export function ouvirTudo(
  onDatas: (lista: Reserva[]) => void,
  onNotas: (notas: Record<string, string>) => void,
  onNegado: () => void,
  onErro: () => void,
): () => void {
  const db = getDb()
  if (!db) {
    onErro()
    return () => {}
  }
  const stopDatas = onSnapshot(
    collection(db, 'reservas'),
    (snap) =>
      onDatas(
        snap.docs.map((d) => {
          const data = d.data() as { status?: unknown; expiraEm?: unknown }
          return {
            id: d.id,
            status: typeof data.status === 'string' ? data.status : '',
            expiraEm: data.expiraEm instanceof Timestamp ? data.expiraEm.toMillis() : null,
          }
        }),
      ),
    () => onErro(),
  )
  const stopNotas = onSnapshot(
    collection(db, 'notas'),
    (snap) => {
      const notas: Record<string, string> = {}
      for (const d of snap.docs) {
        const texto = (d.data() as { texto?: unknown }).texto
        if (typeof texto === 'string') notas[d.id] = texto
      }
      onNotas(notas)
    },
    (error) => ((error as { code?: string }).code === 'permission-denied' ? onNegado() : onErro()),
  )
  return () => {
    stopDatas()
    stopNotas()
  }
}

function requireDb() {
  const db = getDb()
  if (!db) throw new Error('Firebase não configurado')
  return db
}

/** Pix conferido: a data passa a "reservada" e não volta a ficar livre sozinha. */
export async function confirmar(iso: string) {
  await setDoc(doc(requireDb(), 'reservas', iso), { status: 'reservada', confirmadaEm: serverTimestamp() })
}

/** Libera a data (e apaga a observação dela). */
export async function liberar(iso: string) {
  const db = requireDb()
  await deleteDoc(doc(db, 'reservas', iso))
  await deleteDoc(doc(db, 'notas', iso))
}

export async function salvarNota(iso: string, texto: string) {
  const ref = doc(requireDb(), 'notas', iso)
  if (texto.trim()) await setDoc(ref, { texto: texto.trim().slice(0, 300), atualizadoEm: serverTimestamp() })
  else await deleteDoc(ref)
}
