import Image from 'next/image'
import BookingSection from '@/components/booking-section'
import FaqSection from '@/components/faq-section'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  Accessibility,
  CreditCard,
  Music2,
  ShowerHead,
  ArrowUpRight,
  Check,
  Clock3,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Waves,
  Wifi,
  Wind,
  Utensils,
} from 'lucide-react'

const whatsappUrl = 'https://wa.me/5581996703456?text=Ol%C3%A1!%20Gostaria%20de%20saber%20mais%20sobre%20a%20loca%C3%A7%C3%A3o%20do%20espa%C3%A7o.'
const address = 'R. França, 30 - Centro, Igarassu - PE, 53620-520'
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=R.+Fran%C3%A7a%2C+30%2C+Centro%2C+Igarassu%2C+PE'

function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand" href="#inicio" aria-label="WL Recepções e Eventos — início">
        <span className="brand-symbol" aria-hidden="true">w<span>&</span>l</span>
        <span className="brand-name">recepções <i>&</i> eventos</span>
      </a>
      <nav className="main-nav" aria-label="Navegação principal">
        <a href="#espaco">O espaço</a>
        <a href="#estrutura">Estrutura</a>
        <a href="#avaliacoes">Avaliações</a>
        <a href="#localizacao">Localização</a>
        <a href="#duvidas">FAQ</a>
      </nav>
      <a className="header-cta" href="#consulta">
        Veja as datas <ArrowUpRight aria-hidden="true" />
      </a>
      <details className="mobile-menu">
        <summary><span className="menu-mark" aria-hidden="true"><i /><i /><i /></span>Menu</summary>
        <nav aria-label="Navegação móvel">
          <a href="#espaco">O espaço</a>
          <a href="#estrutura">Estrutura</a>
          <a href="#avaliacoes">Avaliações</a>
          <a href="#localizacao">Localização</a>
          <a href="#duvidas">Perguntas frequentes</a>
        </nav>
      </details>
    </header>
  )
}

function HeroSection() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <Image className="hero-image" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-mvSNZAUT5LEAajsLoxf8zcYt2tYCZT.png" alt="Piscina e área coberta do Espaço WL vistas ao entardecer" fill priority unoptimized sizes="100vw" />
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow hero-eyebrow"><span /> Igarassu, Pernambuco</p>
        <h1 id="hero-title">Festas e encontros<br /><em>em Igarassu.</em></h1>
        <p className="hero-copy">Piscina, salão climatizado e área coberta para aniversários e confraternizações.</p>
        <div className="hero-actions">
          <a className="button button-light" href="#consulta">Ver datas disponíveis <ArrowUpRight aria-hidden="true" /></a>
          <a className="text-link hero-link" href="#espaco">Ver o espaço <ArrowDown aria-hidden="true" /></a>
        </div>
      </div>
      <div className="hero-rating"><Star aria-hidden="true" fill="currentColor" /><strong>5,0</strong><span>no Google<br />71 avaliações</span></div>
    </section>
  )
}

function IntroSection() {
  return (
    <section className="intro section-wrap" id="espaco">
      <div className="intro-label"><span className="eyebrow">Um espaço no Centro de Igarassu</span></div>
      <div className="intro-main">
        <h2>Aniversários, encontros<br /><em>e confraternizações.</em></h2>
        <div className="intro-copy">
          <p>A WL tem piscina, salão climatizado e área coberta para receber família, amigos e colegas. Veja a estrutura, confira as datas livres no calendário e reserve online.</p>
          <a className="text-link dark-link" href={whatsappUrl} target="_blank" rel="noreferrer">Tirar uma dúvida <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}

const amenities = [
  { icon: Waves, title: 'Piscina', text: 'Com ducha externa para aproveitar o dia.' },
  { icon: Wind, title: 'Área climatizada', text: 'Ambiente interno confortável e coberto.' },
  { icon: Music2, title: 'Mini palco', text: 'Um cantinho especial para a sua festa.' },
  { icon: Utensils, title: 'Cozinha completa', text: 'Estrutura de apoio para receber bem.' },
  { icon: Sparkles, title: 'Churrasqueira', text: 'Mais sabor para reunir todo mundo.' },
  { icon: Accessibility, title: 'Acessibilidade', text: 'Entrada, estacionamento e banheiro acessíveis.' },
  { icon: ShowerHead, title: '3 banheiros', text: 'Masculino, feminino e acessível.' },
  { icon: Wifi, title: 'Wi-Fi e cartões', text: 'Conexão e pagamento no crédito ou débito.' },
]

const eventTypes = ['Aniversários', 'Festas de 15 anos', 'Confraternizações', 'Chá revelação', 'Chá de lingerie', 'Festas temáticas']

function SpaceSection() {
  return (
    <section className="space-section" id="estrutura">
      <div className="space-grid section-wrap">
        <div className="space-photo photo-main">
          <Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-1K4DPNM1UtEQyKEb7qgGfiVfdtQBnI.png" alt="Área coberta do Espaço WL com vista para a piscina" fill unoptimized sizes="(max-width: 800px) 100vw, 50vw" />
          <span className="photo-caption">Salão e área coberta</span>
        </div>
        <div className="space-details">
          <p className="eyebrow">O que tem no espaço</p>
          <h2>Conheça o WL<br /><em>e a estrutura.</em></h2>
          <p className="space-desc">Um ambiente pensado para você curtir a celebração junto com seus convidados — com comodidade dentro e fora d’água.</p>
          <div className="amenities-grid">
            {amenities.map(({ icon: Icon, title, text }) => (
              <div className="amenity" key={title}>
                <span className="amenity-icon"><Icon aria-hidden="true" /></span>
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            ))}
          </div>
          <div className="occasions">
            <h3>Para celebrar do seu jeito</h3>
            <div className="occasion-list">
              {eventTypes.map((event) => <span key={event}>{event}</span>)}
            </div>
          </div>
        </div>
        <div className="space-photo photo-secondary">
          <Image src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-TCErlEb1naRwUkjsT99nz8dDAA0DWk.png" alt="Varanda coberta, churrasqueira e jardim do Espaço WL" fill unoptimized sizes="(max-width: 800px) 100vw, 34vw" />
          <span className="photo-caption">Área externa do espaço</span>
        </div>
      </div>
    </section>
  )
}

function TourSection() {
  return (
    <section className="tour-section" aria-labelledby="tour-title">
      <div className="section-wrap tour-layout">
        <div className="tour-copy">
          <p className="eyebrow">Veja o espaço por dentro</p>
          <h2 id="tour-title">O Espaço WL<br /><em>em um minuto.</em></h2>
          <p>Um vídeo rápido para conhecer a piscina, a área coberta e o salão climatizado.</p>
        </div>
        <video className="venue-video" controls preload="metadata" playsInline poster="/images/wl-pool-official.png" aria-label="Vídeo do Espaço WL">
          <source src="/images/wl-tour.mp4" type="video/mp4" />
          Seu navegador não oferece suporte à reprodução de vídeo.
        </video>
      </div>
    </section>
  )
}

const reviewGroups = [
  {
    theme: 'Conforto e climatização',
    reviews: [
      'O espaço é ótimo, arejado e tem ar-condicionado, banheiros limpos e grandes!',
      'Ótima estrutura, espaço climatizado e bem localizado. Voltarei mais vezes!',
    ],
  },
  {
    theme: 'Estrutura e lazer',
    reviews: [
      'Espaço amplo, confortável, com piscina, churrasqueira e área interna climatizada.',
      'Ótimo espaço, com salão climatizado, cozinha completa, banheiros limpos, piscina para adulto e criança.',
    ],
  },
  {
    theme: 'Limpeza e organização',
    reviews: [
      'O espaço é maravilhoso, atende totalmente as necessidades da festa, tudo estava muito limpo e organizado.',
    ],
  },
  {
    theme: 'Ambiente e acolhimento',
    reviews: [
      'Um espaço aconchegante, com piscina, bem ambientado, climatizado e amplo.',
    ],
  },
]

function ReviewSection() {
  return (
    <section className="review-section" id="avaliacoes">
      <div className="section-wrap review-layout">
        <div className="review-score">
          <p className="eyebrow">O que dizem nossos clientes</p>
          <div className="stars" role="img" aria-label="5 de 5 estrelas">{Array.from({ length: 5 }, (_, index) => <Star key={index} fill="currentColor" aria-hidden="true" />)}</div>
          <div className="score-number">5,0</div>
          <p>Nota no Google<br /><span>com 71 avaliações</span></p>
        </div>
        <div className="review-content">
          <h2>Quem já fez festa aqui<br /><em>conta como foi.</em></h2>
          <div className="review-groups">
            {reviewGroups.map((group, groupIndex) => (
              <section className="review-group" aria-labelledby={`review-theme-${groupIndex}`} key={group.theme}>
                <h3 id={`review-theme-${groupIndex}`}>{group.theme}</h3>
                <div className="review-group-quotes">
                  {group.reviews.map((review, reviewIndex) => (
                    <blockquote key={`${group.theme}-${reviewIndex}`}>
                      <span aria-hidden="true">“</span>
                      <p>{review}</p>
                      <cite>Avaliação no Google</cite>
                    </blockquote>
                  ))}
                </div>
              </section>
            ))}
          </div>
          <a className="text-link dark-link" href="https://www.google.com/search?q=WL+recep%C3%A7%C3%B5es+e+eventos+Igarassu" target="_blank" rel="noreferrer">Ver avaliações <ArrowUpRight aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}

function LocationSection() {
  return (
    <section className="location-section section-wrap" id="localizacao">
      <div className="location-copy">
        <p className="eyebrow">Onde fica</p>
        <h2>No Centro<br /><em>de Igarassu.</em></h2>
        <a className="location-address" href={mapUrl} target="_blank" rel="noreferrer"><MapPin aria-hidden="true" /><span>{address}</span><ArrowUpRight aria-hidden="true" /></a>
      </div>
      <div className="hours-card">
        <div className="hours-heading"><Clock3 aria-hidden="true" /><span>Horário de funcionamento</span></div>
        <p>Todos os dias <strong>08h – 17h</strong></p>
        <a href={mapUrl} className="button button-dark" target="_blank" rel="noreferrer">Abrir no mapa <ArrowUpRight aria-hidden="true" /></a>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-inner section-wrap">
        <div className="contact-kicker"><span className="contact-dot" /> Fale direto com a equipe</div>
        <h2>Vamos conversar<br /><em>sobre sua festa?</em></h2>
        <p>Chame pelo WhatsApp para tirar dúvidas e combinar os detalhes da sua festa.</p>
        <a className="button button-light contact-button" href={whatsappUrl} target="_blank" rel="noreferrer"><Phone aria-hidden="true" /> Fale com a gente no WhatsApp <ArrowRight aria-hidden="true" /></a>
      </div>
    </section>
  )
}

function SiteFooter() {
  return (
    <footer className="site-footer section-wrap">
      <a className="brand footer-brand" href="#inicio" aria-label="WL Recepções e Eventos — voltar ao início">
        <span className="brand-symbol" aria-hidden="true">w<span>&</span>l</span>
        <span className="brand-name">recepções <i>&</i> eventos</span>
      </a>
      <p>Festas e confraternizações em Igarassu. <span>© {new Date().getFullYear()} WL Recepções e Eventos</span></p>
      <a className="footer-phone" href="tel:+5581996703456"><Phone aria-hidden="true" /> (81) 99670-3456</a>
      <a className="footer-instagram" href="https://www.instagram.com/espacow.l/" target="_blank" rel="noreferrer">Instagram <ArrowDownRight aria-hidden="true" /></a>
    </footer>
  )
}

export default function WlSite() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <SiteHeader />
      <main id="conteudo">
        <HeroSection />
        <IntroSection />
        <SpaceSection />
        <TourSection />
        <ReviewSection />
        <LocationSection />
        <BookingSection />
        <FaqSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </>
  )
}
