import { useState } from 'react'
import {
  ArrowUpRight,
  CalendarDays,
  ChefHat,
  ChevronDown,
  Clock3,
  MapPin,
  Menu,
  Sparkles,
  Utensils,
  Wine,
  X,
} from 'lucide-react'

const navigation = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Carta', href: '#carta' },
  { label: 'Menús', href: '#carta' },
  { label: 'Pintxos', href: '#carta' },
  { label: 'El restaurante', href: '#restaurante' },
  { label: 'Contacto', href: '#contacto' },
]

const assetPath = (path: string) => `${import.meta.env.BASE_URL}${path}`

const highlights = [
  { icon: Utensils, title: 'Cocina navarra', detail: 'Producto y raíz' },
  { icon: Sparkles, title: 'Pintxos de autor', detail: 'Pequeños bocados' },
  { icon: ChefHat, title: 'Reconocimientos gastronómicos', detail: 'Un espacio por completar' },
  { icon: MapPin, title: 'Ubicación en Pamplona', detail: 'Casco antiguo · datos por confirmar' },
]

function BrandMark() {
  return (
    <a className="brand-mark" href="#inicio" aria-label="Iruñazarra, volver al inicio">
      <span className="brand-mark__name">Iruñazarra</span>
      <span className="brand-mark__descriptor">restaurante</span>
    </a>
  )
}

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header className={`site-header ${isOpen ? 'site-header--open' : ''}`}>
      <div className="site-header__inner shell">
        <BrandMark />

        <nav className="desktop-nav" aria-label="Navegación principal">
          {navigation.map((item, index) => (
            <a className={index === 0 ? 'is-active' : ''} href={item.href} key={item.label}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="button button--light button--small header-cta" href="#contacto">
          <CalendarDays aria-hidden="true" size={17} strokeWidth={1.7} />
          <span>Reservar mesa</span>
        </a>

        <button
          aria-controls="mobile-navigation"
          aria-expanded={isOpen}
          aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          className="menu-toggle"
          onClick={() => setIsOpen((open) => !open)}
          type="button"
        >
          {isOpen ? <X aria-hidden="true" size={25} /> : <Menu aria-hidden="true" size={25} />}
        </button>
      </div>

      <nav className="mobile-nav" id="mobile-navigation" aria-label="Navegación móvil">
        {navigation.map((item) => (
          <a href={item.href} key={item.label} onClick={closeMenu}>
            {item.label}
            <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.7} />
          </a>
        ))}
        <a className="button button--light mobile-nav__cta" href="#contacto" onClick={closeMenu}>
          <CalendarDays aria-hidden="true" size={17} strokeWidth={1.7} />
          Reservar mesa
        </a>
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <img
        alt="Pintxo servido sobre una barra de madera en un restaurante de ambiente cálido"
        className="hero__image"
        fetchPriority="high"
        src={assetPath('images/pintxos/hero-provisional.webp')}
      />
      <div className="hero__veil" />
      <div className="hero__content shell">
        <h1 className="display-heading hero__title">Iruñazarra</h1>
        <p className="hero__intro">
          Cocina navarra, producto y creatividad en el corazón de Pamplona.
        </p>
        <div className="hero__actions">
          <a className="button button--light" href="#contacto">
            <CalendarDays aria-hidden="true" size={18} strokeWidth={1.7} />
            Reservar mesa
          </a>
          <a className="button button--outline" href="#carta">
            <Utensils aria-hidden="true" size={18} strokeWidth={1.7} />
            Ver carta
          </a>
        </div>
      </div>
      <a className="hero__scroll" href="#esencia">
        <span>Descubrir</span>
        <ChevronDown aria-hidden="true" size={17} strokeWidth={1.5} />
      </a>
      <span className="provisional-stamp provisional-stamp--hero">imagen provisional</span>
    </section>
  )
}

function HighlightStrip() {
  return (
    <section aria-label="Lo esencial de Iruñazarra" className="highlight-strip">
      <div className="shell highlight-strip__grid">
        {highlights.map(({ icon: Icon, title, detail }) => (
          <div className="highlight" key={title}>
            <Icon aria-hidden="true" className="highlight__icon" size={30} strokeWidth={1.35} />
            <div>
              <h2>{title}</h2>
              <p>{detail}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

function SectionHeading({ title, children }: { title: string; children: string }) {
  return (
    <div className="section-heading">
      <h2 className="display-heading">{children}</h2>
      <p>{title}</p>
    </div>
  )
}

function EssenceSection() {
  return (
    <section className="section essence" id="esencia">
      <div className="shell essence__grid">
        <div className="essence__media">
          <img
            alt="Sala de restaurante con piedra, madera y mesas vestidas de marfil"
            loading="lazy"
            src={assetPath('images/restaurante/sala-provisional.webp')}
          />
          <span className="provisional-stamp">imagen provisional</span>
        </div>
        <div className="essence__copy">
          <SectionHeading title="Nuestra esencia">Lo que entra en la mesa importa.</SectionHeading>
          <p>
            Una propuesta gastronómica que parte del producto navarro y busca nuevas formas de
            disfrutarlo, entre la barra, la mesa y el ritmo del casco antiguo.
          </p>
          <a className="text-link" href="#restaurante">
            Conocer el restaurante <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.6} />
          </a>
        </div>
      </div>
    </section>
  )
}

function MenuSection() {
  return (
    <section className="section menu-section" id="carta">
      <div className="shell">
        <div className="menu-section__intro">
          <SectionHeading title="Carta, menús y pintxos">Una carta para volver.</SectionHeading>
          <p>
            Tres formas de sentarse a la mesa. Elige tu ritmo y deja que el producto haga el resto.
          </p>
        </div>
        <div className="menu-section__list">
          <a className="menu-line" href="#contacto">
            <span className="menu-line__number">01</span>
            <span className="menu-line__name">Carta</span>
            <span className="menu-line__description">Platos para compartir y saborear sin prisa.</span>
            <ArrowUpRight aria-hidden="true" size={24} strokeWidth={1.4} />
          </a>
          <a className="menu-line" href="#contacto">
            <span className="menu-line__number">02</span>
            <span className="menu-line__name">Menús</span>
            <span className="menu-line__description">Una lectura más completa de la cocina.</span>
            <ArrowUpRight aria-hidden="true" size={24} strokeWidth={1.4} />
          </a>
          <a className="menu-line" href="#contacto">
            <span className="menu-line__number">03</span>
            <span className="menu-line__name">Pintxos</span>
            <span className="menu-line__description">La barra como punto de encuentro.</span>
            <ArrowUpRight aria-hidden="true" size={24} strokeWidth={1.4} />
          </a>
        </div>
      </div>
    </section>
  )
}

function RecognitionSection() {
  return (
    <section className="recognition" aria-labelledby="recognition-title">
      <div className="recognition__image-wrap">
        <img
          alt="Plato de producto de temporada servido en cerámica artesanal"
          loading="lazy"
          src={assetPath('images/platos/plato-provisional.webp')}
        />
        <span className="provisional-stamp">imagen provisional</span>
      </div>
      <div className="recognition__copy">
        <h2 className="display-heading" id="recognition-title">
          Una mesa que se reconoce por lo que hace.
        </h2>
        <p className="section-heading__label">Reconocimientos gastronómicos</p>
        <p>
          Este espacio queda preparado para incorporar reconocimientos, menciones y referencias
          verificadas del restaurante cuando dispongamos de la información final.
        </p>
        <a className="text-link text-link--light" href="#contacto">
          Ver la propuesta <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.6} />
        </a>
      </div>
    </section>
  )
}

function RestaurantSection() {
  return (
    <section className="section restaurant" id="restaurante">
      <div className="shell restaurant__grid">
        <div>
          <SectionHeading title="El restaurante">Pamplona se disfruta a pie.</SectionHeading>
          <p className="restaurant__lead">
            En el casco antiguo, Iruñazarra propone una pausa con barra, mesa y producto. Un lugar
            pensado para entrar por un pintxo y quedarse a cenar.
          </p>
        </div>
        <div className="restaurant__details">
          <div className="detail-block">
            <MapPin aria-hidden="true" size={22} strokeWidth={1.4} />
            <div>
              <h3>Ven a visitarnos</h3>
              <p>Casco antiguo de Pamplona<br />Dirección final pendiente de confirmar.</p>
            </div>
          </div>
          <div className="detail-block">
            <Clock3 aria-hidden="true" size={22} strokeWidth={1.4} />
            <div>
              <h3>Horarios</h3>
              <p>Información pendiente de confirmar<br />antes de la publicación.</p>
            </div>
          </div>
          <div className="detail-block">
            <Wine aria-hidden="true" size={22} strokeWidth={1.4} />
            <div>
              <h3>Reservas</h3>
              <p>Conexión con el sistema real<br />pendiente en esta demo.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section className="contact" id="contacto">
      <div className="shell contact__inner">
        <div>
          <h2 className="display-heading">Nos vemos en el centro.</h2>
          <p className="section-heading__label">Ubicación, contacto y reservas</p>
        </div>
        <div className="contact__actions">
          <span className="button button--light button--disabled">
            Contacto pendiente <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.7} />
          </span>
          <p>Cuando se confirmen los datos reales, aquí aparecerán teléfono, email y reservas.</p>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__top">
        <BrandMark />
        <p>Una propuesta de cocina navarra en Pamplona.</p>
        <a className="text-link" href="#inicio">
          Volver arriba <ArrowUpRight aria-hidden="true" size={18} strokeWidth={1.6} />
        </a>
      </div>
      <div className="shell site-footer__bottom">
        <span>© {new Date().getFullYear()} Iruñazarra</span>
        <span className="footer-credit">Demo diseñada por Quiroz Studio</span>
      </div>
    </footer>
  )
}

function MobileBar() {
  return (
    <div className="mobile-bar" aria-label="Accesos rápidos">
      <a href="#carta">
        <Utensils aria-hidden="true" size={18} strokeWidth={1.6} />
        <span>Carta</span>
      </a>
      <a className="mobile-bar__primary" href="#contacto">
        <CalendarDays aria-hidden="true" size={18} strokeWidth={1.6} />
        <span>Reservar</span>
      </a>
    </div>
  )
}

export default function App() {
  return (
    <div className="app-shell">
      <a className="sr-only focus:not-sr-only" href="#main-content">
        Saltar al contenido
      </a>
      <Header />
      <main id="main-content">
        <Hero />
        <HighlightStrip />
        <EssenceSection />
        <MenuSection />
        <RecognitionSection />
        <RestaurantSection />
        <ContactSection />
      </main>
      <Footer />
      <MobileBar />
    </div>
  )
}
