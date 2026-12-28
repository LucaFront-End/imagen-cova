import { useRef, type CSSProperties, type TouchEvent } from 'react'
import { photo } from './content'
import { Arrow } from './UI'
import { Silk } from './Silk'
import { useLookbookScroll } from './useLookbookScroll'
import './lookbook.css'

const looks = [
  {
    id: 'dia', title: 'Fin de semana', headline: 'Sin prisa.',
    alt: 'La camisa blanca con jeans, lentes de sol y bolso de cuero.',
    tip: 'Remanga la camisa y mete solo un lado dentro del jean. La línea diagonal deja ver la cintura y el otro lado se mueve al caminar.',
    detail: 'Completa el conjunto con piel color miel y lentes oscuros.',
    palette: ['#f5f0e4', '#6f899b', '#a16a39', '#28211e'],
  },
  {
    id: 'oficina', title: 'En la oficina', headline: 'Líneas limpias.',
    alt: 'La misma camisa bajo un traje sastre gris con cinturón negro.',
    tip: 'Lleva la camisa por dentro del pantalón de pinzas. Deja el saco abierto para que el blanco dibuje una línea vertical al centro.',
    detail: 'Usa un cinturón delgado y deja que se asome el puño de la camisa.',
    palette: ['#f5f0e4', '#c2a673', '#52504d', '#201f1e'],
  },
  {
    id: 'noche', title: 'Por la noche', headline: 'Un giro de noche.',
    alt: 'La camisa blanca anudada sobre una falda de satén borgoña.',
    tip: 'Anuda los extremos de la camisa justo donde empieza la falda. El volumen del algodón contrasta con la caída del satén.',
    detail: 'Sube las mangas, recoge el pelo y enmarca el rostro con aretes dorados.',
    palette: ['#f5f0e4', '#c89c53', '#772436', '#2d1d21'],
  },
]

export function Lookbook({ book }: { book: () => void }) {
  const { root, stage, pinned, overview, front, select } = useLookbookScroll()
  const start = useRef<[number, number, number] | null>(null)

  function move(direction: number) {
    select((front + direction + looks.length) % looks.length)
  }

  function touchStart(e: TouchEvent) {
    const p = e.touches[0]
    start.current = e.touches.length === 1 ? [p.clientX, p.clientY, e.timeStamp] : null
  }

  function touchEnd(e: TouchEvent) {
    if (!pinned || !start.current) return
    const p = e.changedTouches[0]
    const dx = p.clientX - start.current[0]
    const dy = p.clientY - start.current[1]
    const duration = e.timeStamp - start.current[2]
    start.current = null
    if (Math.abs(dx) > Math.max(40, Math.abs(dy) * 1.5)) {
      move(-Math.sign(dx))
      return
    }
    if (e.cancelable && duration < 500 && Math.hypot(dx, dy) < 9) {
      const button = (e.target as Element).closest<HTMLButtonElement>('.print')
      if (button) {
        e.preventDefault()
        button.click()
      }
    }
  }

  return <section id="lookbook" className="lookbook" ref={root} aria-labelledby="lookbook-title"
    onKeyDown={event => {
      if (!pinned || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
      event.preventDefault()
      move(event.key === 'ArrowRight' ? 1 : -1)
    }}>
    <div className="look-stage" ref={stage}>
      <Silk />
      <div className="look-intro">
        <p className="eyebrow">Lookbook</p>
        <h2 id="lookbook-title">Una camisa, <em>tres looks.</em></h2>
      </div>
      <div className="look-gallery" onTouchStart={touchStart} onTouchEnd={touchEnd}>
        {looks.map(({id, title, alt, headline, palette, tip, detail}, i) => {
          const active = i === front
          const print = <>
            <span className="print-photo"><img src={photo('look-' + id)} alt={alt} loading="lazy" draggable="false" /></span>
            <span className="print-label">
              <span>{title}</span>
              <span className="print-index" aria-hidden="true">0{i + 1} / 03</span>
              <Arrow angle={-45} />
            </span>
          </>
          return <div className="look-feature" key={id}>
            <div className="print-slot" data-active={active} style={{'--order': i - 1} as CSSProperties}>
              {pinned
                ? <button className="print" onClick={() => select(i)} aria-controls={'look-' + id}
                    aria-pressed={!overview && active} aria-label={title}>{print}</button>
                : <div className="print">{print}</div>}
            </div>
            <div className="look-story" id={'look-' + id} data-active={active}
              aria-hidden={pinned && (overview || !active)}>
              <div className="look-heading">
                <h3>{headline}</h3>
                <div className="look-palette" aria-hidden="true">
                  {palette.map(color => <span key={color} style={{ backgroundColor: color }} />)}
                </div>
              </div>
              <p>{tip}</p><p>{detail}</p>
            </div>
          </div>
        })}
        {pinned && <div className="look-steer" inert={overview}>
          <button className="circle" aria-label="Look anterior" onClick={() => move(-1)}><Arrow angle={180}/></button>
          <div className="look-progress" aria-hidden="true">{looks.map(({id}, i) =>
            <span key={id} data-current={i === front} />)}</div>
          <button className="circle" aria-label="Look siguiente" onClick={() => move(1)}><Arrow /></button>
          <span className="sr-only" aria-live="polite">{looks[front].title}</span>
        </div>}
        <button className="look-booking text-link" inert={pinned && overview} onClick={book}>
          Armar mis looks <Arrow angle={-45} />
        </button>
      </div>
    </div>
  </section>
}
