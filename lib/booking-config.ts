/**
 * CONFIGURAÇÃO DA RESERVA — é aqui que a equipe da WL ajusta valores, Pix e datas.
 * Depois de salvar qualquer alteração, é preciso publicar o site de novo (deploy).
 */

/** WhatsApp que recebe os dados do contrato (somente números, com 55 + DDD). */
export const WHATSAPP_NUMBER = '5581996703456'

/** Valor da locação em reais. */
export const TOTAL_PRICE = 650

/** Percentual cobrado no ato da reserva da data. */
export const DEPOSIT_PERCENT = 50

/**
 * Dados do Pix que aparecem para o cliente.
 * IMPORTANTE: preencha `key` antes de publicar. Enquanto estiver vazio, o site
 * não mostra Pix e orienta o cliente a pedir a chave pelo WhatsApp.
 */
export const PIX = {
  /** A chave Pix (CPF/CNPJ, e-mail, telefone ou chave aleatória). */
  key: '',
  /** Tipo da chave, só para exibição. Ex.: 'CNPJ', 'Telefone', 'E-mail', 'Chave aleatória'. */
  keyType: '',
  /** Nome que aparece no banco quando o cliente confere o pagamento. Ex.: 'WL Recepções e Eventos'. */
  holderName: '',
}

/**
 * Por quantas horas a data fica segurada esperando o pagamento do sinal.
 * Depois disso ela volta a ficar livre sozinha. Se passar de 25, ajuste também
 * o prazo máximo em firestore.rules.
 */
export const HOLD_HOURS = 24

/** Quantos meses à frente o calendário deixa o cliente navegar. */
export const MAX_MONTHS_AHEAD = 18

export const DEPOSIT_AMOUNT = Math.round(TOTAL_PRICE * DEPOSIT_PERCENT) / 100
export const REMAINING_AMOUNT = TOTAL_PRICE - DEPOSIT_AMOUNT

export const EVENT_TYPES = [
  'Aniversário',
  'Festa de 15 anos',
  'Confraternização',
  'Chá revelação',
  'Chá de lingerie',
  'Festa temática',
  'Outro',
]
