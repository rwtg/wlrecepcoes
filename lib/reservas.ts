import { collection, doc, getDocFromServer, onSnapshot, setDoc, Timestamp } from 'firebase/firestore'
import { getDb } from '@/lib/firebase'
import { HOLD_HOURS } from '@/lib/booking-config'

/**
 * Coleção "reservas": um documento por data, com o ID no formato AAAA-MM-DD.
 *  - status "segurada": cliente enviou os dados e tem até `expiraEm` para pagar o sinal.
 *  - status "reservada": a equipe confirmou o Pix (definido por vocês no console do Firebase).
 * Nome e CPF NUNCA são gravados aqui; vão só pelo WhatsApp.
 */
export type Reserva = {
  id: string
  status: string
  /** Fim da retenção, em milissegundos (só existe em "segurada"). */
  expiraEm: number | null
}

/** Escuta o banco em tempo real. Devolve a função que para de escutar. */
export function ouvirReservas(onChange: (lista: Reserva[]) => void, onError: () => void): () => void {
  const db = getDb()
  if (!db) {
    onError()
    return () => {}
  }
  return onSnapshot(
    collection(db, 'reservas'),
    (snap) => {
      onChange(
        snap.docs.map((d) => {
          const data = d.data() as { status?: unknown; expiraEm?: unknown }
          return {
            id: d.id,
            status: typeof data.status === 'string' ? data.status : '',
            expiraEm: data.expiraEm instanceof Timestamp ? data.expiraEm.toMillis() : null,
          }
        }),
      )
    },
    () => onError(),
  )
}

/** A data está ocupada neste instante? */
export function estaOcupada(r: Reserva, agora: number) {
  if (r.status === 'reservada') return true
  return r.status === 'segurada' && r.expiraEm !== null && r.expiraEm > agora
}

export type ResultadoSegurar = 'ok' | 'ocupada' | 'erro' | 'desligado'

/** Confere no servidor se a data realmente está ocupada por outra pessoa. */
async function dataEstaOcupadaNoServidor(db: NonNullable<ReturnType<typeof getDb>>, iso: string) {
  const snap = await getDocFromServer(doc(db, 'reservas', iso))
  if (!snap.exists()) return false
  const data = snap.data() as { status?: unknown; expiraEm?: unknown }
  return estaOcupada(
    {
      id: iso,
      status: typeof data.status === 'string' ? data.status : '',
      expiraEm: data.expiraEm instanceof Timestamp ? data.expiraEm.toMillis() : null,
    },
    Date.now(),
  )
}

/**
 * Segura a data. É atômico: se duas pessoas tentarem ao mesmo tempo, o banco
 * recusa a segunda (permission-denied), pois a data já existe e não venceu.
 */
export async function segurarData(iso: string): Promise<ResultadoSegurar> {
  const db = getDb()
  if (!db) return 'desligado'
  try {
    await setDoc(doc(db, 'reservas', iso), {
      status: 'segurada',
      expiraEm: Timestamp.fromMillis(Date.now() + HOLD_HOURS * 3600 * 1000),
    })
    return 'ok'
  } catch (error) {
    const code = (error as { code?: string }).code
    if (code !== 'permission-denied') {
      console.error('[reservas] falha ao segurar a data:', error)
      return 'erro'
    }
    // "permission-denied" também acontece quando as regras do Firestore não estão publicadas
    // ou estão diferentes de firestore.rules. Só diz "ocupada" se a data estiver mesmo ocupada.
    try {
      if (await dataEstaOcupadaNoServidor(db, iso)) return 'ocupada'
    } catch {
      /* cai no erro genérico abaixo */
    }
    console.error('[reservas] o Firestore recusou a gravação, mas a data está livre. Confira se as regras de firestore.rules foram publicadas no console do Firebase.', error)
    return 'erro'
  }
}
