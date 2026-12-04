# WL Recepções e Eventos

Site em Next.js. Rodar localmente: `npm install` e `npm run dev`.

## Reserva online (calendário + Pix + contrato)

Tudo que a equipe precisa ajustar fica em dois arquivos. Depois de salvar, publique o site de novo.

- `lib/booking-config.ts`: valor da locação, percentual do sinal, **chave Pix** (preencher `PIX.key` antes de publicar), WhatsApp.
- `lib/datas-reservadas.ts`: datas já fechadas (viram "Reservado" no calendário). Aceita datas soltas e intervalos.

Fluxo do cliente: escolhe a data, vê o valor e o sinal, paga o Pix, preenche nome, CPF e tipo de evento, e o WhatsApp abre com a mensagem pronta (anexar o comprovante e enviar). Nada é guardado no site.

## Bloqueio automático de datas (Firebase)

- O calendário lê a coleção `reservas` do Firestore em tempo real. Quando alguém envia o formulário, a data fica **segurada** por 24 horas (`HOLD_HOURS`); se o Pix não vier, ela volta a ficar livre sozinha.
- As regras de segurança ficam em `firestore.rules`. **Sempre que mudarem, é preciso colar o arquivo em Firebase > Firestore > Regras e clicar em Publicar.**
- Variáveis na Vercel: `NEXT_PUBLIC_FIREBASE_API_KEY`, `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`, `NEXT_PUBLIC_FIREBASE_PROJECT_ID`, `NEXT_PUBLIC_FIREBASE_APP_ID` (e, opcional, `NEXT_PUBLIC_RECAPTCHA_SITE_KEY`).

## Painel da equipe (`/gestao-wl-30kfv1`)

Endereço: `seu-site/gestao-wl-30kfv1` (não aparece no Google). Entra com Google e permite:
**Pix recebido** (a data passa a *reservada*), **Liberar** uma data, **bloquear** um dia fechado direto pelo WhatsApp e anotar uma observação (só o administrador vê).

Para ativar:
1. Firebase > Authentication > Método de login > ative **Google**.
2. Authentication > Configurações > Domínios autorizados > adicione o domínio do site (ex.: `wlrecepcoes.vercel.app`).
3. Em `firestore.rules`, inclua o e-mail Google da equipe na lista de `isAdmin()` e publique as regras.

## Proteção contra robôs (App Check, opcional)

1. Crie uma chave **reCAPTCHA v3** em https://www.google.com/recaptcha/admin (domínio do site).
2. Firebase > App Check > registre o app Web com essa chave (reCAPTCHA v3).
3. Coloque a chave **pública** em `NEXT_PUBLIC_RECAPTCHA_SITE_KEY` na Vercel e publique o site.
4. Confira que o site e o painel continuam funcionando e, só então, em App Check > Firestore, clique em **Aplicar** (enforce).
