/**
 * CONFIGURAÇÃO DA RESERVA — é aqui que a equipe da WL ajusta valores, Pix e prazos.
 * Depois de salvar qualquer alteração, é preciso publicar o site de novo (deploy).
 */

/** WhatsApp que recebe os dados do contrato (somente números, com 55 + DDD). */
export const WHATSAPP_NUMBER = '5581996703456'

/** Percentual cobrado no ato da reserva da data. */
export const DEPOSIT_PERCENT = 50

/**
 * Tabela de valores da diária, em reais (já incluem a taxa de limpeza).
 *  - semana: segunda a quinta
 *  - especial: sexta, sábado, domingo e feriados
 */
export const PRICES = {
  externa: { semana: 350, especial: 500 },
  completa: { semana: 500, especial: 650 },
} as const

export type AreaId = keyof typeof PRICES

export const AREAS: ReadonlyArray<{ id: AreaId; name: string; detail: string }> = [
  { id: 'externa', name: 'Área externa', detail: 'Piscina, área coberta e churrasqueira' },
  { id: 'completa', name: 'Área interna + externa', detail: 'Salão interno e toda a área externa' },
]

/**
 * Feriados que contam como dia "especial", além dos nacionais, da Sexta-feira Santa e da
 * segunda e terça de Carnaval (que já entram automaticamente).
 * Use 'MM-DD' para valer todo ano (ex.: '06-24') ou 'AAAA-MM-DD' para um ano só.
 */
export const EXTRA_HOLIDAYS: Record<string, string> = {
  // '03-06': 'Data Magna de Pernambuco',
  // '06-24': 'São João',
}

/**
 * Dados do Pix que aparecem para o cliente.
 * Enquanto `key` estiver vazio, o site não mostra Pix e orienta o cliente a pedir a chave pelo WhatsApp.
 */
export const PIX = {
  /** A chave Pix (CPF/CNPJ, e-mail, telefone ou chave aleatória). */
  key: 'Luanwilson1@gmail.com',
  /** Tipo da chave, só para exibição. Ex.: 'CNPJ', 'Telefone', 'E-mail', 'Chave aleatória'. */
  keyType: 'E-mail',
  /** Nome que aparece no banco quando o cliente confere o pagamento. */
  holderName: 'Wilson Luan da Silva',
  /** Banco do titular, para o cliente conferir. */
  bank: 'Itaú',
}

/**
 * Por quantas horas a data fica segurada esperando o pagamento do sinal.
 * Depois disso ela volta a ficar livre sozinha. Se passar de 25, ajuste também
 * o prazo máximo em firestore.rules.
 */
export const HOLD_HOURS = 24

/** Quantos meses à frente o calendário deixa o cliente navegar. */
export const MAX_MONTHS_AHEAD = 18

export const EVENT_TYPES = [
  'Aniversário',
  'Festa de 15 anos',
  'Confraternização',
  'Chá revelação',
  'Chá de lingerie',
  'Festa temática',
  'Outro',
]
