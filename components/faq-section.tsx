import { ChevronDown, MessageCircle } from 'lucide-react'
import { DEPOSIT_AMOUNT, DEPOSIT_PERCENT, TOTAL_PRICE } from '@/lib/booking-config'
import { formatBRL } from '@/lib/br'

const faqGroups = [
  {
    title: 'Reserva e atendimento',
    questions: [
      {
        question: 'Como reservo uma data para o meu evento?',
        answer: `Escolha um dia livre no calendário, pague o sinal de ${DEPOSIT_PERCENT}% por Pix e preencha os dados do contrato. Ao enviar, o WhatsApp abre com a mensagem pronta; é só anexar o comprovante do Pix e mandar. O restante do atendimento acontece por lá.`
      },
      {
        question: 'Escolher a data no calendário já garante a reserva?',
        answer: 'Ainda não. A data só fica reservada depois que nossa equipe confere o Pix do sinal e confirma pelo WhatsApp.'
      },
      {
        question: 'Qual é o valor informado para a locação?',
        answer: `O valor informado da nossa locação é ${formatBRL(TOTAL_PRICE)}, mas pode mudar. Fale com a gente para confirmar o preço atualizado, o que está incluído e se há custos adicionais antes de fechar a reserva.`
      },
      {
        question: 'Como funciona o sinal para reservar?',
        answer: `Para reservar, pedimos um sinal de ${DEPOSIT_PERCENT}% do valor da locação (${formatBRL(DEPOSIT_AMOUNT)}), pago por Pix no ato da reserva. A chave aparece no calendário depois que você escolhe a data. O restante é combinado com a equipe.`
      },
      {
        question: 'Como funcionam cancelamentos e reagendamentos?',
        answer: 'As condições de cancelamento e reagendamento variam conforme a reserva. Antes de pagar, fale com a gente e peça que as condições aplicáveis ao seu evento sejam informadas por escrito.'
      },
      {
        question: 'Quais são o horário e a duração da locação?',
        answer: 'Nosso atendimento funciona todos os dias, das 8h às 17h. Esse horário não define a duração da locação; fale com a gente para combinar os horários de início e término da sua festa.'
      },
      {
        question: 'Qual é a capacidade do espaço?',
        answer: 'Nossa capacidade média informada é de 120 pessoas, mas esse número não é uma lotação máxima garantida. Conte para a gente quantas pessoas pretende receber e confirmamos se o espaço atende ao formato da sua festa.'
      },
    ],
  },
  {
    title: 'Estrutura e serviços',
    questions: [
      {
        question: 'O que há na estrutura do Espaço WL?',
        answer: 'Nosso espaço conta com piscina e ducha externa, área coberta e climatizada, mini palco, cozinha completa, churrasqueira, mesas e cadeiras, Wi-Fi e três banheiros, incluindo um acessível.'
      },
      {
        question: 'Que tipos de evento posso realizar?',
        answer: 'Recebemos aniversários infantis e adultos, festas de 15 anos, confraternizações, chás revelação e de lingerie, além de festas temáticas.'
      },
      {
        question: 'O espaço tem acessibilidade?',
        answer: 'Nosso espaço conta com entrada, estacionamento e banheiro acessíveis. Se você precisar de alguma adaptação específica, fale com a gente para confirmarmos os detalhes antes do evento.'
      },
      {
        question: 'Buffet, decoração ou som estão incluídos?',
        answer: 'Os serviços de buffet, decoração e som dependem da disponibilidade e das condições do evento. Fale com a gente para confirmar o que podemos oferecer para a sua festa.'
      },
      {
        question: 'Quais formas de pagamento são aceitas?',
        answer: 'O sinal da reserva é pago por Pix. Aceitamos também cartões de crédito e débito; para saber como pagar o restante, fale com a gente.'
      },
      {
        question: 'O site guarda meu nome, CPF e demais dados?',
        answer: 'Não. Nome, CPF, data, tipo de evento e número de convidados não são armazenados neste site. Ao enviar, preparamos uma mensagem e abrimos o WhatsApp para você revisar antes de mandar. Se você enviar, nós recebemos esses dados para preparar o contrato; o WhatsApp também trata as informações conforme a própria política de privacidade.'
      },
    ],
  },
]

export default function FaqSection() {
  return (
    <section className="faq-section" id="duvidas" aria-labelledby="faq-title">
      <div className="section-wrap faq-layout">
        <div className="faq-intro">
          <p className="eyebrow">Perguntas frequentes</p>
          <h2 id="faq-title">Dúvidas sobre<br /><em>a reserva?</em></h2>
          <div className="faq-intro-copy">
            <p>Tem dúvidas sobre valores, disponibilidade ou condições da reserva? Fale com a gente pelo WhatsApp; nossa equipe ajuda você a organizar os detalhes.</p>
            <a className="text-link dark-link faq-contact" href="https://wa.me/5581996703456?text=Ol%C3%A1!%20Tenho%20uma%20d%C3%BAvida%20sobre%20a%20reserva%20do%20Espa%C3%A7o%20WL." target="_blank" rel="noreferrer">
              <MessageCircle aria-hidden="true" /> Fale com a equipe
            </a>
          </div>
        </div>
        <div className="faq-groups">
          {faqGroups.map((group, groupIndex) => (
            <section className="faq-group" aria-labelledby={`faq-group-${groupIndex}`} key={group.title}>
              <h3 id={`faq-group-${groupIndex}`}>{group.title}</h3>
              <div className="faq-items">
                {group.questions.map(({ question, answer }) => (
                  <details className="faq-item" key={question}>
                    <summary>
                      <span>{question}</span>
                      <ChevronDown aria-hidden="true" />
                    </summary>
                    <div className="faq-answer"><p>{answer}</p></div>
                  </details>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
