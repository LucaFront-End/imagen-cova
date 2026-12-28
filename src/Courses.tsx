import { useLayoutEffect, useRef, useState, type PointerEvent } from 'react'
import { courses, photo } from './content'
import { programLink } from './CoursePage'
import { Arrow } from './UI'
import './courses.css'

const positions = [-2, -1, 0, 1, 2]
const indexOf = (n: number) => ((n % courses.length) + courses.length) % courses.length
const number = (i: number) => String(i + 1).padStart(2, '0')

type Direction = -1 | 1
type Turn = { direction: Direction; from: number }

function Program({ index, open }: { index: number; open?: boolean }) {
  const course = courses[index]
  return <article className="program-page"
    id={open !== undefined ? 'course-details' : undefined}
    aria-labelledby={open ? 'program-name' : undefined} inert={!open}>
    <div className="program-imprint"><span>Cova</span>Vol. {number(index)}</div>
    <div>
      <h3 id={open ? 'program-name' : undefined} tabIndex={-1}>{course.name}</h3>
      <p className="program-meta">{course.mode} <span>·</span> {course.duration}</p>
      <p>{course.text}</p>
    </div>
    <a className="text-link" href={programLink(index)} onClick={e => {
      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) history.replaceState(history.state, '', '#cursos')
    }}>
      Ver programa completo <Arrow />
    </a>
  </article>
}

function Endpaper({ index }: { index: number }) {
  return <div className="endpaper"><img src={photo(courses[index].image)} loading="lazy" draggable="false" alt="" /></div>
}

// La hoja que gira tiene el texto a la derecha y la foto del siguiente curso al dorso.
function PageTurn({ turn, index, done }: { turn: Turn; index: number; done: () => void }) {
  const forward = turn.direction === 1
  return <div className="page-turn" aria-hidden="true" inert>
    {forward ? <Endpaper index={turn.from} /> : <Program index={turn.from} />}
    <div className="turning-sheet" data-forward={forward} onAnimationEnd={done}>
      <Program index={forward ? turn.from : index} />
      <Endpaper index={forward ? index : turn.from} />
    </div>
  </div>
}

function Book({ index, position, open, choose, turn, finishTurn }: {
  index: number
  position: number
  open: boolean
  choose: () => void
  turn: Turn | null
  finishTurn: () => void
}) {
  const course = courses[index]
  const [title, subtitle] = course.name.split('\n')
  const active = position === 0
  const image = photo(course.image)
  return <div className="volume" data-slot={position} data-edition={course.image}
    inert={Math.abs(position) > 1 || (open && !active)}>
    <div className="binding">
      <div className="back-board" />
      <div className="page-edge" />
      <div className="page-foot" />
      <div className="book-spine" />
      {active && <Program index={index} open={open} />}
      <div className="hardcover" aria-hidden="true">
        <div className="front-board">
          <div className="book-heading"><span>Cova</span><i />Vol. {number(index)}</div>
          <div className="book-name">{title}<em>{subtitle}</em></div>
          <div className="book-plate"><img src={image} width="800" height="1000" loading="lazy" draggable="false" alt="" /></div>
          <div className="book-legend">{course.mode} <span>·</span> {course.duration}</div>
        </div>
        {active && <Endpaper index={index} />}
      </div>
      {turn && <PageTurn key={index} turn={turn} index={index} done={finishTurn} />}
    </div>
    <button type="button" className="book-target" tabIndex={-1} inert={open}
      aria-label={(active ? 'Abrir ' : 'Mostrar ') + course.name} onClick={choose}
      onPointerMove={e => {
        if (!active || e.pointerType !== 'mouse' || e.buttons) return
        const box = e.currentTarget.getBoundingClientRect()
        const x = (e.clientX - box.left) / box.width
        const y = (e.clientY - box.top) / box.height
        const volume = e.currentTarget.parentElement!
        volume.style.setProperty('--light', 76 - x * 58 + '%')
        volume.style.setProperty('--lift', -5 - x * 7 + 'deg')
        volume.style.setProperty('--lean', (y - .5) * -7 + 'deg')
      }} />
  </div>
}

function BookIcon({ open }: { open: boolean }) {
  return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.4" aria-hidden="true">
    {open ? <path d="M5 5l14 14M5 19L19 5" /> :
      <path d="M12 6.3C9.2 4.4 5.2 4 1.8 5v14c3.3-1.1 7.4-.7 10.2 1.1 2.8-1.8 6.9-2.2 10.2-1.1V5C18.8 4 14.8 4.4 12 6.3zm0 0v13.8" />}
  </svg>
}

export function Courses({ initial }: { initial?: number }) {
  const section = useRef<HTMLElement>(null)
  const shelf = useRef<HTMLDivElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)
  const drag = useRef<{ id: number; x: number; y: number } | null>(null)
  const dragged = useRef(false)
  const [slide, setSlide] = useState(initial ?? 0)
  const [page, setPage] = useState(0)
  const [turn, setTurn] = useState<Turn | null>(null)
  const step = slide + page
  const [open, setOpen] = useState(initial !== undefined)
  const index = indexOf(step)
  const current = courses[index]

  useLayoutEffect(() => {
    const node = section.current!
    if (location.hash !== '#' + node.id || (scrollY !== 0 && initial === undefined)) return
    // La carga de las fuentes puede cambiar la altura de las secciones anteriores.
    let active = true
    node.scrollIntoView({ behavior: 'instant' })
    const start = scrollY
    document.fonts.ready.then(() => {
      if (active && location.hash === '#' + node.id && Math.abs(scrollY - start) < 2) {
        node.scrollIntoView({ behavior: 'instant' })
      }
    })
    return () => { active = false }
  }, [])

  useLayoutEffect(() => {
    const node = shelf.current!
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) node.removeAttribute('data-stacked')
      else if (!open && !node.matches(':focus-within')) node.setAttribute('data-stacked', '')
    }, { threshold: .16 })
    if (!open && !node.matches(':focus-within') && node.getBoundingClientRect().top > innerHeight) node.setAttribute('data-stacked', '')
    observer.observe(node)
    return () => observer.disconnect()
  }, [open])

  useLayoutEffect(() => {
    if (!open) return
    const node = section.current!
    node.querySelector<HTMLElement>('#program-name')?.focus({ preventScroll: true })
    const rect = node.getBoundingClientRect()
    const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
    if (rect.height <= innerHeight - inset + 36) {
      if (rect.bottom > innerHeight + 4 || rect.top < inset - 8) node.scrollIntoView({ block: 'start' })
    } else {
      shelf.current!.scrollIntoView({ block: 'center' })
    }
  }, [open])

  function change(direction: Direction) {
    if (!open) {
      setSlide(previous => previous + direction)
      return
    }
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTurn({ direction, from: index })
    }
    setPage(previous => previous + direction)
  }

  function close() {
    setTurn(null)
    setOpen(false)
    toggle.current?.focus({ preventScroll: true })
  }

  function start(e: PointerEvent<HTMLDivElement>) {
    if (!e.isPrimary || e.button !== 0) return
    const target = e.target as HTMLElement
    if (target.closest('a') || (e.pointerType === 'mouse' && target.closest('article'))) return
    dragged.current = false
    drag.current = { id: e.pointerId, x: e.clientX, y: e.clientY }
    target.setPointerCapture(e.pointerId)
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const from = drag.current
    if (!from || from.id !== e.pointerId) return
    const x = e.clientX - from.x
    if (!dragged.current && (Math.abs(x) < 8 || Math.abs(x) < Math.abs(e.clientY - from.y))) return
    dragged.current = true
    if (open) return
    e.currentTarget.dataset.dragging = ''
    e.currentTarget.style.setProperty('--pull', Math.max(-110, Math.min(110, x * .58)) + 'px')
  }

  function finish(e: PointerEvent<HTMLDivElement>) {
    const from = drag.current
    if (!from || from.id !== e.pointerId) return
    drag.current = null
    delete e.currentTarget.dataset.dragging
    e.currentTarget.style.removeProperty('--pull')
    const x = e.clientX - from.x
    if (dragged.current && e.type === 'pointerup' && Math.abs(x) > 32) change(x > 0 ? -1 : 1)
  }

  return <section className="library" id="cursos" ref={section} aria-labelledby="courses-title" data-open={open}
    onKeyDown={e => {
      if (open && e.key === 'Escape') close()
      if (!e.altKey && !e.metaKey && !e.ctrlKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
        e.preventDefault()
        change(e.key === 'ArrowRight' ? 1 : -1)
      }
    }}>
    <div className="library-intro">
      <p className="eyebrow">Formación con Cova</p>
      <h2 id="courses-title">Cursos <em>y talleres.</em></h2>
    </div>
    <div className="shelf" ref={shelf} onPointerDown={start} onPointerMove={move}
      onPointerUp={finish} onPointerCancel={finish}
      onClickCapture={e => { if (!open && dragged.current && e.detail !== 0) e.stopPropagation() }}>
      {/* Los dos extremos entran desde fuera del encuadre al girar la colección. */}
      {positions.map(position =>
        <Book key={slide + position} index={indexOf(step + position)} position={position} open={open}
          turn={position === 0 ? turn : null} finishTurn={() => setTurn(null)}
          choose={() => position === 0 ? setOpen(true) : change(position < 0 ? -1 : 1)} />
      )}
    </div>
    <div className="library-controls">
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {index + 1} de {courses.length}. {current.name}. {current.mode}, {current.duration}.
      </p>
      <button className="circle" type="button" aria-label="Curso anterior" onClick={() => change(-1)}><Arrow angle={180} /></button>
      <button className="pill primary" type="button" ref={toggle} aria-controls="course-details" aria-expanded={open}
        onClick={() => open ? close() : setOpen(true)}>
        <BookIcon open={open} />
        {open ? 'Cerrar' : current.name.startsWith('Taller') ? 'Abrir taller' : 'Abrir curso'}<span className="sr-only"> {current.name}</span>
      </button>
      <button className="circle" type="button" aria-label="Curso siguiente" onClick={() => change(1)}><Arrow /></button>
    </div>
  </section>
}
