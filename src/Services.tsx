import { useLayoutEffect, useRef, useState } from 'react'
import { photo, services } from './content'
import { Arrow, Modal } from './UI'
import { serviceLink, sessionPlace } from './serviceLinks'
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
  | { type: 'detail'; index: number; goal: number }

function rememberIndex(event: React.MouseEvent<HTMLAnchorElement>) {
  if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
    history.replaceState(history.state, '', '#servicios')
  }
}

function Ornament() {
  return <svg aria-hidden="true" className="service-flower" viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1.2">
    {[0, 45, 90, 135].map(angle =>
      <ellipse key={angle} cx="22" cy="22" rx="4.5" ry="21" transform={`rotate(${angle} 22 22)`} />)}
  </svg>
}

function ServiceName({ item }: { item: Service }) {
  const { name, id, image, focus } = item
  const split = id === 'shopping' || id === 'armario'
  const cut = split ? name.lastIndexOf(' ') : -1
  return <h3 className="service-entry">
    <a className="service-name" id={id} aria-label={name} href={serviceLink(id)}
      onClick={rememberIndex}>
      {split && <span>{name.slice(0, cut)}</span>}
      <span className="service-window">
        <span className="service-crop">
          <img src={photo(image)} style={{objectPosition: focus}} width="1000" height="1250" alt="" loading="lazy" draggable="false" />
          <span className="service-open"><Arrow angle={-45} /></span>
        </span>
      </span>
      <span>{name.slice(cut + 1)}</span>
    </a>
  </h3>
}

function ServiceDialog({ initial, close, book }: { initial: Page; close: () => void; book: Book }) {
  const [page, setPage] = useState<Page>(initial)
  const heading = useRef<HTMLHeadingElement>(null)
  const service = page.type === 'detail' ? services[page.index] : null
  const goal = page.type === 'goals' ? undefined : page.goal
  const guideImage = page.type === 'options' ? goals[page.goal].image : 'taller'
  const pageKey = page.type === 'detail' ? page.index : page.type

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
            <p className="eyebrow">Te recomendamos</p>
            <h2 id="advice-title" ref={heading} tabIndex={-1}>{service.name}</h2>
            <p>{service.text}</p>
            <div className="advisory-meta">
              <span>{service.duration} · {sessionPlace(service.id)}</span>
              <strong>${service.price} MXN</strong>
            </div>
            <div className="advisory-actions">
              <a className="pill primary" href={serviceLink(service.id)} onClick={rememberIndex}>
                Ver asesoría <Arrow/>
              </a>
              <button className="text-link" onClick={() => { close(); book(service.id) }}>Agendar cita <Arrow angle={-45} /></button>
            </div>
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
        {goal !== undefined && <button className="advisory-back" onClick={() => setPage(page.type === 'detail' ? { type:'options', goal } : { type:'goals' })}>
              <Arrow angle={180}/> Cambiar mi respuesta
            </button>}
      </div>
      <div className="advisory-photo">
        <img key={service?.id ?? pageKey} src={photo(service?.image ?? guideImage)}
          alt={service?.alt ?? ''} style={{objectPosition: service?.focus ?? 'center'}} />
      </div>
    </div>
  </Modal>
}

export function Services({ book }: { book: Book }) {
  const [guide, setGuide] = useState(false)

  return <section className="services" id="servicios" aria-labelledby="services-title">
    <h2 id="services-title" tabIndex={-1} className="eyebrow">Asesorías personales <span className="dot"/> CDMX</h2>
    <div className="service-index">
      {services.map((item, index) => {
        if (index % 2) return null
        const next = services[index + 1]
        return <div className="service-line" key={item.id}>
          <ServiceName item={item} />
          {next && <>
            <Ornament />
            <ServiceName item={next} />
          </>}
        </div>
      })}
    </div>
    <button className="service-match pill" aria-haspopup="dialog" onClick={() => setGuide(true)}>
      Ayúdame a elegir <Arrow angle={-45} />
    </button>
    {guide && <ServiceDialog initial={{type:'goals'}} close={() => setGuide(false)} book={book} />}
  </section>
}
