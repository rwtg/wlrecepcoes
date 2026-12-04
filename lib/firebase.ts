import { getApps, initializeApp, type FirebaseApp } from 'firebase/app'
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check'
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

/**
 * Chave pública do reCAPTCHA v3 para o App Check (opcional). Com ela, o Firebase passa a
 * aceitar gravações só de quem está usando o site de verdade, e não de robôs.
 */
const recaptchaSiteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY

let app: FirebaseApp | null = null
let db: Firestore | null = null

export function getFirebaseApp(): FirebaseApp | null {
  if (!firebaseEnabled) return null
  if (!app) {
    const existing = getApps()[0]
    app = existing ?? initializeApp(config)
    if (!existing && recaptchaSiteKey && typeof window !== 'undefined') {
      try {
        initializeAppCheck(app, { provider: new ReCaptchaV3Provider(recaptchaSiteKey), isTokenAutoRefreshEnabled: true })
      } catch (error) {
        console.error('[firebase] App Check não iniciou:', error)
      }
    }
  }
  return app
}

export function getDb(): Firestore | null {
  const firebaseApp = getFirebaseApp()
  if (!firebaseApp) return null
  if (!db) db = getFirestore(firebaseApp)
  return db
}
