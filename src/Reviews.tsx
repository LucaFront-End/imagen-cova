import { useEffect, useRef, useState } from 'react'
import { photo } from './content'
import { Arrow } from './UI'
import './reviews.css'

// Fragmentos de las cinco reseñas que aparecen en la portada original de Cova.
const reviews = [
  {
    name: 'Rebeca Canon',
    quote: 'Recomiendo ampliamente comprar el paquete completo de asesorías, closet detox y personal shopping.',
    source: '0bcea8812897471596957b162dd5d52e',
  },
  {
    name: 'Alan Cowco',
    quote: 'He mejorado muchísimo mi auto percepción y por ende mi autoestima.',
    source: 'c698856089aa493d8e1b274ca4c93992',
  },
  {
    name: 'Odette Lara Rullan',
    quote: 'El equipo es súper amable y te brindan material de apoyo muy profesional y completo.',
    source: '9ff843a612344210b0e6624ff01b844b',
  },
  {
    name: 'Arturo Hernández',
    quote: 'No sabía nada acerca del visagismo (la asesoría que tomé) y quedé increíblemente bien satisfecho.',
    source: 'a0bd6e20a5f44972beddf26f91e33486',
  },
  {
    name: 'Jean Arreola',
    quote: 'Todo lo explica muy claro, y demuestra mucho dominio de los temas.',
    source: '8170c3f6d713402da1455b9ff21d08b6',
  },
]

export function Reviews() {
  const [position, setPosition] = useState(0)
  const section = useRef<HTMLElement>(null)
  const from = useRef<number | null>(null)
  const index = ((position % reviews.length) + reviews.length) % reviews.length
  const current = reviews[index]
  const move = (step: number) => setPosition(p => p + step)

  useEffect(() => {
    const node = section.current!
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      node.toggleAttribute('data-closed', !entry.isIntersecting)
    }, {threshold: .14})
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return <section id="resenas" className="letters" ref={section} aria-labelledby="letters-title"
    onKeyDown={e => {
      if (e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowLeft') move(-1)
      if (e.key === 'ArrowRight') move(1)
    }}>
    <div className="letters-heading">
      <p className="eyebrow">Reseñas</p>
      <h2 id="letters-title">Lo que dicen <em>de Cova.</em></h2>
    </div>
    <div className="correspondence">
      <div className="envelope">
        <div className="envelope-lining" />
        <div className="envelope-paper" aria-live="polite" aria-atomic="true">
          <figure key={position}>
            <div className="review-stars" role="img" aria-label="5 de 5 estrellas">
              {[1,2,3,4,5].map(n => <svg key={n} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                <path d="m10 1 2.4 6.1 6.6.4-5.1 4.3 1.65 6.5L10 14.6l-5.55 3.7 1.65-6.5L1 7.5 7.6 7.1z" />
              </svg>)}
            </div>
            <blockquote>“{current.quote}”</blockquote>
            <figcaption>{current.name}</figcaption>
          </figure>
        </div>
        <div className="envelope-face"><i/><i/><i/></div>
        <img className="wax" src={photo('lacre')} alt="" width="320" height="320" loading="lazy" />
        <button className="letter-next" aria-label="Leer otra reseña"
          onPointerDown={e => {
            if (e.isPrimary && e.button === 0) {
              from.current = e.clientX
              e.currentTarget.setPointerCapture(e.pointerId)
            }
          }}
          onPointerCancel={() => { from.current = null }}
          onClick={e => {
            move(e.detail > 0 && from.current !== null && e.clientX - from.current > 30 ? -1 : 1)
            from.current = null
          }}
        />
      </div>
    </div>
    <div className="letters-nav">
      <div className="letters-pager">
        <button className="circle" aria-label="Reseña anterior" onClick={() => move(-1)}><Arrow angle={180}/></button>
        <span>0{index + 1}</span>
        <div className="letter-track" aria-hidden="true"><i style={{transform:'translateX(' + 100 * index + '%)'}} /></div>
        <span>0{reviews.length}</span>
        <button className="circle" aria-label="Reseña siguiente" onClick={() => move(1)}><Arrow/></button>
      </div>
      <a className="text-link" href={'https://static.wixstatic.com/media/45119e_' + current.source + '~mv2.png'}
        target="_blank" rel="noopener noreferrer">Leer reseña original <Arrow angle={-45} /></a>
    </div>
  </section>
}
