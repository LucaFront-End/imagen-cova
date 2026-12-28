import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { covers, photo } from './content'
import { Arrow } from './UI'

export default function Cover() {
  const [index, setIndex] = useState(0)
  const current = covers[index]
  const start = useRef<{x: number, y: number} | null>(null)
  const backdrop = useRef<HTMLDivElement>(null)
  const next = (delta: number) => setIndex(i => (i + delta + covers.length) % covers.length)

  useEffect(() => {
    const layer = backdrop.current!
    const motion = matchMedia('(prefers-reduced-motion: no-preference) and (pointer: fine)')
    function move(e: PointerEvent) {
      if (!motion.matches || window.scrollY > innerHeight) return
      layer.style.setProperty('--x', ((.5 - e.clientX / innerWidth) * 14) + 'px')
      layer.style.setProperty('--y', ((.5 - e.clientY / innerHeight) * 10) + 'px')
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])

  return <section className="cover" aria-roledescription="carrusel" aria-label="Asesoría de imagen"
    onKeyDown={e => {
      if (e.key === 'ArrowLeft') next(-1)
      if (e.key === 'ArrowRight') next(1)
    }}
    onTouchStart={e => {
      const touch = e.touches[0]
      start.current = e.touches.length === 1 ? { x: touch.clientX, y: touch.clientY } : null
    }}
    onTouchEnd={e => {
      if (!start.current) return
      const touch = e.changedTouches[0]
      const dx = touch.clientX - start.current.x
      const dy = touch.clientY - start.current.y
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) next(dx < 0 ? 1 : -1)
      start.current = null
    }}>
    <div className="covers" ref={backdrop}>
      {covers.map(({id, alt}, i) => (
        <picture className={'portrait portrait-' + id} key={id} aria-hidden={index !== i}
          style={{ '--reflection': 'url("' + photo(id) + '")' } as CSSProperties}>
          <source media="(max-width: 700px) and (orientation: portrait)" srcSet={photo(id + '-retrato')} />
          <img src={photo(id)} fetchPriority={i === 0 ? 'high' : 'low'} alt={alt} draggable="false" />
        </picture>
      ))}
    </div>
    <div className="cover-copy">
      <p className="eyebrow">Asesoría de imagen <span className="dot" /> CDMX</p>
      <div aria-live="polite" aria-atomic="true">
        <h1 key={current.id}>
          <span><span>{current.title[0]}</span></span>
          <span><em>{current.title[1]}</em></span>
        </h1>
        <p className="intro" key={current.text}>{current.text}</p>
      </div>
      <a className="pill primary" href={'#' + current.section}>
        {current.action}<Arrow angle={90} />
      </a>
    </div>
    <a className="look-seal" href="#lookbook">
      <span className="sr-only">Ver lookbook</span>
      <svg viewBox="0 0 120 120" aria-hidden="true">
        <defs><path id="round-type" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0" /></defs>
        <text><textPath href="#round-type" textLength="288">VER LOOKBOOK ✦ VER LOOKBOOK ✦ </textPath></text>
      </svg>
      <Arrow angle={90} />
    </a>
    <div className="cover-controls">
      <div className="pager">
        <button type="button" className="circle" onClick={() => next(-1)} aria-label="Portada anterior"><Arrow angle={180} /></button>
        <button type="button" className="circle" onClick={() => next(1)} aria-label="Portada siguiente"><Arrow /></button>
        <div className="counter" aria-hidden="true">
          <span key={index}>0{index + 1}</span>
          <div className="track"><span style={{ transform: 'translateX(' + index * 100 + '%)' }} /></div>
          <span>0{covers.length}</span>
        </div>
      </div>
      <div className="thumbnails" role="group" aria-label="Elegir portada">
        {covers.map(({ id, name }, i) =>
          <button type="button" key={id} aria-label={name} aria-pressed={i === index} onClick={() => setIndex(i)}>
            <img src={photo(id + '-mini')} width="72" height="92" draggable="false" alt="" />
          </button>
        )}
      </div>
    </div>
  </section>
}
