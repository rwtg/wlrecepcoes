import { ChevronDown, MessageCircle } from 'lucide-react'

const faqGroups = [
  {
    title: 'Reserva e atendimento',
    questions: [
      {
        question: 'Como consulto uma data para o meu evento?',
        answer: 'Escolha a data e o tipo de evento no calendário do site e envie a consulta pelo WhatsApp. A equipe verifica a disponibilidade e orienta os próximos passos.',
      },
      {
        question: 'Enviar a consulta já confirma a reserva?',
        answer: 'Não. O envio é apenas uma consulta: não confirma disponibilidade nem bloqueia a data. Aguarde a confirmação da equipe pelo WhatsApp antes de considerar a reserva concluída.',
      },
      {
        question: 'Qual é o valor informado para a locação?',
        answer: 'O valor informado é R$ 650. Ele pode mudar; confirme o preço atualizado com a equipe antes de pagar.',
      },
      {
        question: 'Como funciona o sinal para reservar?',
        answer: 'Para reservar, é necessário pagar 50% do valor da locação. Confirme o valor vigente com a equipe antes de pagar o sinal.',
      },
      {
        question: 'Como funcionam cancelamentos e reagendamentos?',
        answer: 'As condições de cancelamento e reagendamento, Pergunte à equipe antes de fechar a reserva.',
      },
      {
        question: 'Quais são o horário e a duração da locação?',
        answer: 'O atendimento funciona todos os dias, das 8h às 17h. Os horários de início e término e a duração de cada evento devem ser combinados com a equipe.',
      },
      {
        question: 'Qual é a capacidade do espaço?',
        answer: 'A capacidade média é de 120 pessoas; esse número não é uma lotação máxima garantida. Informe a quantidade de convidados à equipe para confirmar se o espaço atende ao formato da sua festa.',
      },
    ],
  },
  {
    title: 'Estrutura e serviços',
    questions: [
      {
        question: 'O que há na estrutura do Espaço WL?',
        answer: 'A estrutura inclui piscina com ducha externa, área coberta e climatizada, mini palco, cozinha completa, churrasqueira, mesas e cadeiras, Wi-Fi e três banheiros, sendo um acessível.',
      },
      {
        question: 'Que tipos de evento posso realizar?',
        answer: 'O espaço recebe aniversários infantis e adultos, festas de 15 anos, confraternizações, chá revelação, chá de lingerie e festas temáticas.',
      },
      {
        question: 'O espaço tem acessibilidade?',
        answer: 'Sim. Entrada, estacionamento e banheiro acessíveis.',
      },
      {
        question: 'Buffet, decoração ou som estão incluídos?',
        answer: 'Confirme disponibilidade e condições diretamente com a equipe antes de fechar o evento.',
      },
      {
        question: 'Quais formas de pagamento são aceitas?',
        answer: 'O espaço aceita cartões de crédito e débito. Consulte a equipe sobre outras formas de pagamento e condições da reserva.',
      },
      {
        question: 'O site guarda a data e o número de convidados?',
        answer: 'Não. O site não salva esses dados. Ao consultar, ele prepara a mensagem e abre o WhatsApp para você revisar e enviar.',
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
            <p>Veja as condições informadas e confirme o preço vigente, cancelamento e disponibilidade com a equipe.</p>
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
