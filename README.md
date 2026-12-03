# WL Recepções e Eventos

Site em Next.js. Rodar localmente: `npm install` e `npm run dev`.

## Reserva online (calendário + Pix + contrato)

Tudo que a equipe precisa ajustar fica em dois arquivos. Depois de salvar, publique o site de novo.

- `lib/booking-config.ts`: valor da locação, percentual do sinal, **chave Pix** (preencher `PIX.key` antes de publicar), WhatsApp.
- `lib/datas-reservadas.ts`: datas já fechadas (viram "Reservado" no calendário). Aceita datas soltas e intervalos.

Fluxo do cliente: escolhe a data, vê o valor e o sinal, paga o Pix, preenche nome, CPF e tipo de evento, e o WhatsApp abre com a mensagem pronta (anexar o comprovante e enviar). Nada é guardado no site.
