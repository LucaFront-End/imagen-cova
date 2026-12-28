import { useLayoutEffect, useRef, useState } from 'react'
import { seasons } from './content'

const count = seasons.length
const clamp = (value: number) => Math.min(1, Math.max(0, value))
function smooth(value: number) {
  const t = clamp(value)
  return t * t * (3 - 2 * t)
}

export function useSeasonScroll() {
  const track = useRef<HTMLElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useState(0)

  useLayoutEffect(() => {
    const section = track.current!
    const stage = panel.current!
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let inset = 0
    let distance = 0
    let last = -1
    let lastIndex = -1

    function paint() {
      frame = 0
      if (!distance) return
      const offset = inset - section.getBoundingClientRect().top
      const progress = Math.min(1, Math.max(-.12, offset / distance))
      if (progress === last) return
      last = progress
      stage.toggleAttribute('data-folded', progress === -.12)

      const position = clamp(progress) * count
      const index = Math.min(count - 1, Math.floor(position))
      if (index !== lastIndex) {
        setSelected(index)
        lastIndex = index
      }

      // El abanico empieza a abrirse al entrar y se pliega un poco entre estaciones.
      const open = smooth((progress + .12) / .31)
      const boundary = Math.round(position)
      const fold = boundary > 0 && boundary < count
        ? smooth(1 - Math.abs(position - boundary) / .4)
        : 0
      const spread = .035 + open * .72 + clamp(progress) * .3 - fold * .17
      const turn = -23 * (1 - open) + Math.sin(position * Math.PI * 2) * 4
      stage.style.setProperty('--spread', String(spread))
      stage.style.setProperty('--turn', turn + 'deg')
      stage.style.setProperty('--progress', String(clamp(progress)))
    }

    function schedule() {
      if (distance && !frame) frame = requestAnimationFrame(paint)
    }

    function measure() {
      inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)
      const height = stage.getBoundingClientRect().height
      // Dejá pasar la sección si el zoom o la altura disponible impiden ver los controles.
      const pin = !reduce.matches && height + inset <= window.innerHeight + 1
      section.toggleAttribute('data-pinned', pin)
      distance = pin ? section.getBoundingClientRect().height - height : 0
      last = lastIndex = -1
      if (frame) cancelAnimationFrame(frame)
      frame = 0
      if (pin) paint()
      else {
        stage.removeAttribute('data-folded')
        stage.style.removeProperty('--spread')
        stage.style.removeProperty('--turn')
        stage.style.removeProperty('--progress')
      }
    }

    measure()
    if (location.hash === '#' + section.id && scrollY === 0) {
      section.scrollIntoView({ behavior: 'instant' })
    }
    const observer = new ResizeObserver(measure)
    observer.observe(stage)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    reduce.addEventListener('change', measure)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      reduce.removeEventListener('change', measure)
    }
  }, [])

  function selectSeason(index: number) {
    const section = track.current!
    if (!section.hasAttribute('data-pinned')) {
      setSelected(index)
      return
    }
    // Los botones y el scroll comparten el mismo recorrido. Se puede interrumpir el
    // desplazamiento nativo en cualquier momento con la rueda, el teclado o el dedo.
    const stage = panel.current!
    const start = scrollY + section.getBoundingClientRect().top - parseFloat(getComputedStyle(stage).top)
    const distance = section.getBoundingClientRect().height - stage.getBoundingClientRect().height
    const target = index === 0 ? .18 : (index + .5) / count
    window.scrollTo({ top: start + target * distance, behavior: 'smooth' })
  }

  return { track, panel, selected, selectSeason }
}
