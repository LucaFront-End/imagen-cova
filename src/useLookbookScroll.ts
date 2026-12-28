import { useLayoutEffect, useRef, useState } from 'react'

const clamp = (v: number) => Math.min(1, Math.max(0, v))
const smooth = (v: number) => {
  const t = clamp(v)
  return t * t * (3 - 2 * t)
}

// Los tres puntos de lectura quedan entre los tramos en que se cruzan las fotos.
const stops = [.21, .54, .85]
const changes = [.38, .70]
const shift = .066

function arrange(cards: HTMLElement[], position: number, gather: number) {
  const step = position < 1 ? 0 : 1
  const t = position - step
  const arc = t === 1 ? 0 : Math.sin(t * Math.PI)
  const current = step + (t >= .5 ? 1 : 0)

  cards.forEach((card, i) => {
    // Las dos fotos que se relevan se separan antes de intercambiar el orden.
    // La tercera cruza por detrás para asomar al otro lado del mazo.
    const leaving = i === step
    const entering = i === step + 1
    const side = leaving ? -t : entering ? 1 - t : 2 * t - 1
    const lift = leaving ? 1 - t : entering ? t : 0
    const swing = leaving ? -arc : entering ? arc : 0
    card.style.setProperty('--side', String(side))
    card.style.setProperty('--lift', String(lift))
    card.style.setProperty('--swing', String(swing))
    card.style.setProperty('--recede', String(arc))
    card.style.zIndex = String(gather < .2 ? (i === 1 ? 2 : 1) : i === current ? 3 : lift > 0 ? 2 : 1)
  })
  return current
}

export function useLookbookScroll() {
  const root = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const [pinned, setPinned] = useState(false)
  const [overview, setOverview] = useState(true)
  const [front, setFront] = useState(0)

  useLayoutEffect(() => {
    const section = root.current!
    const panel = stage.current!
    const cover = document.querySelector<HTMLElement>('.cover')!
    const cards = [...panel.querySelectorAll<HTMLElement>('.print-slot')]
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const stacked = matchMedia('(max-width: 760px), (max-aspect-ratio: 9/10)')
    let frame = 0
    let inset = 0
    let travel = 0
    let previous = -1
    let previousEntry = -1
    let lastGather = -1
    let lastPosition = -1

    function paint() {
      frame = 0
      const top = section.getBoundingClientRect().top
      const entry = reduce.matches ? 0 : clamp(1 - top / Math.min(innerHeight, cover.offsetHeight))
      if (entry !== previousEntry) {
        previousEntry = entry
        cover.style.setProperty('--exit', String(smooth(entry)))
        panel.style.setProperty('--unfold', String(smooth((entry - .22) / .68)))
      }
      if (!section.hasAttribute('data-pinned')) return
      const progress = travel > 0 ? clamp((inset - top) / travel) : 0
      if (progress === previous) return
      previous = progress
      const gather = stacked.matches ? 1 : smooth(progress / .125)
      const position = smooth((progress - changes[0] + shift) / (2 * shift))
        + smooth((progress - changes[1] + shift) / (2 * shift))
      if (lastGather === gather && lastPosition === position) return
      lastGather = gather
      lastPosition = position
      panel.style.setProperty('--gather', String(gather))
      const opening = gather < .52
      panel.toggleAttribute('data-overview', opening)
      setOverview(opening)
      setFront(arrange(cards, position, gather))
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function measure() {
      inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
      const fits = innerHeight - inset >= (stacked.matches ? 490 : 475)
      section.toggleAttribute('data-pinned', !reduce.matches && fits)
      // Si al aumentar la letra se corta la ficha, mostrar las tres en el flujo de lectura.
      const height = panel.getBoundingClientRect().height
      const pin = !reduce.matches && fits && height + inset <= innerHeight + 1
      section.toggleAttribute('data-pinned', pin)
      if (!pin) panel.removeAttribute('data-overview')
      setPinned(pin)
      travel = pin ? section.getBoundingClientRect().height - height : 0
      previous = previousEntry = lastGather = lastPosition = -1
      cancelAnimationFrame(frame)
      paint()
    }

    measure()
    if (location.hash === '#lookbook' && scrollY === 0) section.scrollIntoView({ behavior: 'instant' })
    const observer = new ResizeObserver(() => {
      if (section.hasAttribute('data-pinned')) measure()
    })
    observer.observe(panel)
    observer.observe(section)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    reduce.addEventListener('change', measure)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      reduce.removeEventListener('change', measure)
      cover.style.removeProperty('--exit')
    }
  }, [])

  function select(index: number) {
    const section = root.current!
    if (!section.hasAttribute('data-pinned')) return
    const panel = stage.current!
    const start = scrollY + section.getBoundingClientRect().top - parseFloat(getComputedStyle(panel).top)
    const travel = section.getBoundingClientRect().height - panel.getBoundingClientRect().height
    window.scrollTo({ top: start + stops[index] * travel, behavior: 'smooth' })
  }

  return { root, stage, pinned, overview, front, select }
}
