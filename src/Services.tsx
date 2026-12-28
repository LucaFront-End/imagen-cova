import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { photo, services } from './content'
import { Arrow, Modal } from './UI'
import './services.css'

type Service = typeof services[number]
type Book = (id: string) => void

const goals = [
  {
    image: 'asesoria-color',
    label: 'Descubrir qué me favorece',
    options: [
      ['Me gustaría saber qué colores usar', 'color'],
      ['Quiero elegir cortes que me sienten bien', 'morfologia'],
      ['Busco lentes o peinados para mi rostro', 'visagismo'],
    ],
  },
  {
    image: 'perchero',
    label: 'Aprovechar la ropa que ya tengo',
    options: [
      ['Quiero armar más combinaciones', 'outfits'],
      ['Necesito decidir qué conservar y qué me falta', 'armario'],
    ],
  },
  {
    image: 'asesoria-estilo',
    label: 'Renovar mi forma de vestir',
    options: [
      ['Quiero definir mi propio estilo', 'estilo'],
      ['Quiero ayuda para comprar en tiendas', 'shopping'],
    ],
  },
] as const

type Page =
  | { type: 'goals' }
  | { type: 'options'; goal: number }
  | { type: 'detail'; index: number; goal?: number }

function Ornament() {
  return <svg aria-hidden="true" className="service-flower" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.2">
    {[0, 45, 90, 135].map(angle =>
      <ellipse key={angle} cx="22" cy="22" rx="4.5" ry="21" transform={`rotate(${angle} 22 22)`} />)}
  </svg>
}

function ServiceName({ item, choose }: { item: Service; choose: () => void }) {
  const { name, id, image, focus } = item
  const split = id === 'shopping' || id === 'armario'
  const cut = split ? name.lastIndexOf(' ') : -1
  return <h3 className="service-entry">
    <button className="service-name" id={id} aria-label={name} aria-haspopup="dialog" onClick={choose}>
      {split && <span>{name.slice(0, cut)}</span>}
      <span className="service-window">
        <span className="service-crop">
          <img src={photo(image)} style={{objectPosition: focus}} width="1000" height="1250" alt="" loading="lazy" draggable="false" />
          <span className="service-open"><Arrow angle={-45} /></span>
        </span>
      </span>
      <span>{name.slice(cut + 1)}</span>
    </button>
  </h3>
}

function ServiceDialog({ initial, close, book }: { initial: Page; close: () => void; book: Book }) {
  const [page, setPage] = useState<Page>(initial)
  const [previous, setPrevious] = useState<Service | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const service = page.type === 'detail' ? services[page.index] : null
  const goal = page.type === 'goals' ? undefined : page.goal
  const guideImage = page.type === 'options' ? goals[page.goal].image : 'taller'
  const pageKey = page.type === 'detail' ? page.index : page.type

  function step(delta: number) {
    if (page.type !== 'detail' || page.goal !== undefined) return
    setPrevious(services[page.index])
    setPage({ type: 'detail', index: (page.index + delta + services.length) % services.length })
  }

  useEffect(() => {
    if (page.type !== 'detail' || page.goal !== undefined) return
    function navigate(event: KeyboardEvent) {
      if (event.key === 'ArrowRight') step(1)
      if (event.key === 'ArrowLeft') step(-1)
    }
    window.addEventListener('keydown', navigate)
    return () => window.removeEventListener('keydown', navigate)
  }, [page])

  useLayoutEffect(() => {
    const dialog = heading.current?.closest('dialog')
    if (!dialog?.open) return
    dialog.querySelector('.modal-body')?.scrollTo(0, 0)
    if (!dialog.contains(document.activeElement)) heading.current?.focus({ preventScroll: true })
  }, [page])

  return <Modal variant="advisory" titleId="advice-title" close={close}>
    <div className="advisory-layout">
      <div className="advisory-copy">
        <div className="advisory-page" key={pageKey}>
          {page.type === 'detail' && service ? <>
            <p className="eyebrow">{goal === undefined ? 'Asesoría personal' : 'Te recomendamos'}</p>
            <h2 id="advice-title" ref={heading} tabIndex={-1}>{service.name}</h2>
            <p>{service.text}</p>
            <div className="advisory-meta">
              <span>{service.duration} · CDMX</span>
              <strong>${service.price} MXN</strong>
            </div>
            <button className="pill primary" onClick={() => { close(); book(service.id) }}>
              Agendar cita <Arrow angle={-45} />
            </button>
          </> : <>
            <p className="eyebrow">Encuentra tu asesoría</p>
            <h2 id="advice-title" ref={heading} tabIndex={-1}>
              {page.type === 'goals' ? <>¿Por dónde <em>empezamos?</em></> : <>¿Qué te gustaría <em>resolver?</em></>}
            </h2>
            <div className="advisory-options">
              {page.type === 'goals'
                ? goals.map(({label}, i) => <button key={label} onClick={() => setPage({type:'options', goal:i})}>
                    {label} <Arrow />
                  </button>)
                : page.type === 'options' && goals[page.goal].options.map(([label, id]) => <button key={id} onClick={() => setPage({
                    type: 'detail', index: services.findIndex(s => s.id === id), goal: page.goal,
                  })}>
                    {label} <Arrow />
                  </button>)}
            </div>
          </>}
        </div>
        {goal !== undefined
          ? <button className="advisory-back" onClick={() => setPage(page.type === 'detail' ? { type:'options', goal } : { type:'goals' })}>
              <Arrow angle={180}/> Cambiar mi respuesta
            </button>
          : page.type === 'detail' && <div className="advisory-nav">
              <button className="circle" aria-label="Asesoría anterior" onClick={() => step(-1)}><Arrow angle={180} /></button>
              <span aria-live="polite">0{page.index + 1} / 0{services.length}<span className="sr-only"> {service?.name}</span></span>
              <button className="circle" aria-label="Asesoría siguiente" onClick={() => step(1)}><Arrow /></button>
            </div>}
      </div>
      <div className="advisory-photo">
        {previous && <img key={previous.id} src={photo(previous.image)} alt="" style={{objectPosition: previous.focus}} />}
        <img key={service?.id ?? pageKey} src={photo(service?.image ?? guideImage)}
          alt={service?.alt ?? ''} style={{objectPosition: service?.focus ?? 'center'}} />
      </div>
    </div>
  </Modal>
}

export function Services({ book }: { book: Book }) {
  const root = useRef<HTMLElement>(null)
  const [dialog, setDialog] = useState<Page | null>(null)

  useLayoutEffect(() => {
    function followLink() {
      const index = services.findIndex(s => '#' + s.id === location.hash)
      if (index >= 0) {
        root.current?.scrollIntoView({behavior:'instant'})
        setDialog({type:'detail', index})
      } else {
        setDialog(null)
        if (location.hash === '#servicios' && scrollY === 0) root.current?.scrollIntoView({behavior:'instant'})
      }
    }
    followLink()
    window.addEventListener('hashchange', followLink)
    return () => window.removeEventListener('hashchange', followLink)
  }, [])

  function close() {
    setDialog(null)
    if (services.some(s => '#' + s.id === location.hash)) history.replaceState(history.state, '', '#servicios')
  }

  return <section ref={root} className="services" id="servicios" aria-labelledby="services-title">
    <h2 id="services-title" className="eyebrow">Asesorías personales <span className="dot"/> CDMX</h2>
    <div className="service-index">
      {services.map((item, index) => {
        if (index % 2) return null
        const next = services[index + 1]
        return <div className="service-line" key={item.id}>
          <ServiceName item={item} choose={() => setDialog({type:'detail', index})} />
          {next && <>
            <Ornament />
            <ServiceName item={next} choose={() => setDialog({type:'detail', index:index + 1})} />
          </>}
        </div>
      })}
    </div>
    <button className="service-match pill" aria-haspopup="dialog" onClick={() => setDialog({type:'goals'})}>
      Ayúdame a elegir <Arrow angle={-45} />
    </button>
    {dialog && <ServiceDialog key={dialog.type === 'detail' ? dialog.index : dialog.type} initial={dialog} close={close} book={book} />}
  </section>
}
