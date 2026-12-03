import { getApps, initializeApp } from 'firebase/app'
import { getFirestore, type Firestore } from 'firebase/firestore'

/**
 * Dados do app Web do Firebase (Configurações do projeto > Seus apps).
 * Não são secretos: quem protege o banco são as regras do Firestore (firestore.rules).
 * Eles vêm das variáveis NEXT_PUBLIC_FIREBASE_* (veja .env.example e a Vercel).
 */
const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
}

/** Sem as variáveis, o site continua funcionando só com lib/datas-reservadas.ts. */
export const firebaseEnabled = Boolean(config.apiKey && config.projectId && config.appId)

let db: Firestore | null = null

export function getDb(): Firestore | null {
  if (!firebaseEnabled) return null
  if (!db) {
    const app = getApps()[0] ?? initializeApp(config)
    db = getFirestore(app)
  }
  return db
}
