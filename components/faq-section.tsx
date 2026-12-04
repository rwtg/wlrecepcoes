import { ChevronDown, MessageCircle } from 'lucide-react'
import { DEPOSIT_PERCENT, HOLD_HOURS, PRICES } from '@/lib/booking-config'
import { formatBRL } from '@/lib/br'

const faqGroups = [
  {
    title: 'Reserva e atendimento',
    questions: [
      {
        question: 'Como reservo uma data para o meu evento?',
        answer: `Escolha um dia livre no calendário e a área que você quer, e preencha os dados do contrato. Ao enviar, nós seguramos a data por ${HOLD_HOURS} horas e abrimos o WhatsApp com a mensagem pronta. Aí é só pagar o sinal de ${DEPOSIT_PERCENT}% por Pix e mandar o comprovante para a gente. Terminamos o atendimento por lá.`
      },
      {
        question: 'Escolher a data no calendário já garante a reserva?',
        answer: `Escolher a data ainda não garante. Quando você envia os dados, nós seguramos o dia por ${HOLD_HOURS} horas para você pagar o sinal. A reserva fica confirmada quando conferimos o seu Pix e avisamos você pelo WhatsApp. Se o pagamento não chegar nesse prazo, o dia volta a ficar livre no calendário.`
      },
      {
        question: 'Qual é o valor da diária?',
        answer: `Nossos valores são por diária e já incluem a taxa de limpeza. Na área externa, cobramos ${formatBRL(PRICES.externa.semana)} de segunda a quinta e ${formatBRL(PRICES.externa.especial)} de sexta a domingo e feriados. Na área interna + externa, cobramos ${formatBRL(PRICES.completa.semana)} de segunda a quinta e ${formatBRL(PRICES.completa.especial)} de sexta a domingo e feriados. No calendário, ao escolher a data, você já vê o nosso valor para o dia.`
      },
      {
        question: 'Como funciona o sinal para reservar?',
        answer: `Para reservar a data, nós pedimos um sinal de ${DEPOSIT_PERCENT}% do valor da diária, pago por Pix. A nossa chave aparece no calendário depois que você escolhe a data e a área. O restante você paga para a gente até o dia do evento.`
      },
      {
        question: 'Como funcionam cancelamentos e reagendamentos?',
        answer: 'Depois que confirmamos a reserva, cobramos uma taxa para alterar a data. Se você desistir, nós não reembolsamos o valor pago. Para saber o valor da taxa de alteração, fale com a gente.'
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
        answer: 'Nossos serviços de buffet, decoração e som dependem da disponibilidade e das condições do evento. Fale com a gente para confirmarmos o que podemos oferecer para a sua festa.'
      },
      {
        question: 'Quais formas de pagamento são aceitas?',
        answer: 'Nós recebemos o sinal da reserva por Pix. O restante você paga até o dia do evento, e também aceitamos cartões de crédito e débito. Para combinar como vai pagar o restante, fale com a gente.'
      },
      {
        question: 'O site guarda meu nome, CPF e demais dados?',
        answer: 'Guardamos no site só a data que você escolheu, para bloquear o dia no calendário. Seu nome, CPF, tipo de evento e número de convidados não ficam guardados aqui: nós preparamos uma mensagem e abrimos o WhatsApp para você revisar antes de enviar. Se você enviar, nós recebemos esses dados para preparar o contrato; o WhatsApp também trata as informações conforme a própria política de privacidade.'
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
