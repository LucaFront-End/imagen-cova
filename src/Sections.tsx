import { type CSSProperties } from 'react'
import { contact, seasons } from './content'
import { Silk } from './Silk'
import { useSeasonScroll } from './useSeasonScroll'
import { Arrow } from './UI'

type Action = { book: () => void }

export function Colors({ book }: Action) {
  const { track, panel, selected, selectSeason } = useSeasonScroll()
  const season = seasons[selected]

  return <section id="colorimetria" ref={track} className="color-story" aria-labelledby="color-title">
    <div className="colors spread" ref={panel} style={{ '--paper': season.paper, '--accent': season.colors[8] } as CSSProperties}>
      <div className="color-intro">
        <p className="eyebrow">Colorimetría</p>
        <h2 id="color-title">¿Cuál es <em>tu estación?</em></h2>
        <p className="description">Explora las cuatro paletas. En tu sesión probamos los tonos junto a tu rostro para encontrar los que armonizan con tu piel, ojos y cabello.</p>
      </div>
      <button type="button" className="fan-scene"
        onClick={() => selectSeason((selected + 1) % seasons.length)}
        onPointerMove={event => {
          if (event.pointerType !== 'mouse') return
          const scene = event.currentTarget
          const rect = scene.getBoundingClientRect()
          scene.style.setProperty('--tilt-y', 18 * ((event.clientX - rect.left) / rect.width - .5) + 'deg')
          scene.style.setProperty('--tilt-x', 22 * (.5 - (event.clientY - rect.top) / rect.height) + 'deg')
        }}
        onPointerLeave={event => {
          event.currentTarget.style.removeProperty('--tilt-x')
          event.currentTarget.style.removeProperty('--tilt-y')
        }}>
        <span className="sr-only">Mostrar la siguiente paleta de colores</span>
        <span className="season-signature" aria-hidden="true"><span key={selected}>{season.name}</span></span>
        <span className="fan" aria-hidden="true">
          {season.colors.map((color, i) =>
            <span className="sample" key={i} style={{
              '--angle': (i - 4) * 17.5 + 'deg', '--color': color, '--delay': (8 - i) * 23 + 'ms',
            } as CSSProperties}>
              {i === 8 && <span>COVA</span>}
            </span>
          )}
          <span className="pin" />
        </span>
      </button>
      <div className="color-actions">
        <div className="seasons" role="group" aria-label="Paletas por estación">
          {seasons.map(({name}, i) =>
            <button key={name} aria-pressed={i === selected} onClick={() => selectSeason(i)}>{name}</button>
          )}
        </div>
        <div className="suggestion" aria-live="polite">
          {seasons.map((item, i) =>
            <p key={item.name} aria-hidden={selected !== i}>{item.text}</p>
          )}
        </div>
        <button className="text-link" onClick={book}>Agendar mi análisis de color <Arrow angle={-45} /></button>
      </div>
    </div>
  </section>
}

export function Footer({ book }: Action) {
  return <footer id="contacto" aria-labelledby="contact-title">
    <Silk />
    <div className="footer-top">
      <div>
        <p className="eyebrow">Contacto</p>
        <h2 id="contact-title">Hablemos de <em>tu imagen.</em></h2>
      </div>
      <button className="pill" onClick={book}>Agendar cita <Arrow angle={-45} /></button>
    </div>
    <div className="footer-info">
      <div className="footer-mid">
        <div>
          <h3>Estudio</h3>
          <a href={contact.map} target="_blank" rel="noopener noreferrer">Leibnitz 117, piso 3, oficina 340 <Arrow angle={-45} /><br />Anzures, Miguel Hidalgo<br />11590 Ciudad de México</a>
        </div>
        <div>
          <h3>Contacto</h3>
          <a href={'mailto:' + contact.email}>{contact.email}</a>
          <a href={'tel:' + contact.phone}>{contact.displayPhone}</a>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp <Arrow angle={-45} /></a>
        </div>
        <div>
          <h3>Más de Cova</h3>
          <a href={contact.site + '/productos-de-asesoria-de-imagen'} target="_blank" rel="noopener noreferrer">Catálogo <Arrow angle={-45} /></a>
          <a href={contact.site + '/blog'} target="_blank" rel="noopener noreferrer">Blog <Arrow angle={-45} /></a>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer">Instagram <Arrow angle={-45} /></a>
          <a href={contact.tiktok} target="_blank" rel="noopener noreferrer">TikTok <Arrow angle={-45} /></a>
        </div>
      </div>
      <a href="#inicio" aria-label="Cova, volver al inicio" className="footer-brand">
        <svg viewBox="0 -24 1080 296" aria-hidden="true" preserveAspectRatio="xMidYMin meet">
          <text x="-9" y="256" textLength="1096" lengthAdjust="spacingAndGlyphs">COVA</text>
        </svg>
      </a>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Imagen Cova</span>
        <a href={contact.site + '/aviso-de-privacidad'} target="_blank" rel="noopener noreferrer">Aviso de privacidad</a>
        <a className="back" href="#inicio">Volver arriba <Arrow angle={-90} /></a>
      </div>
    </div>
  </footer>
}
