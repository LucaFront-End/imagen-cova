import { useEffect, useState, useLayoutEffect } from 'react'
import { contact, navigation, services } from './content'
import Cover from './Cover'
import { Lookbook } from './Lookbook'
import { Studio } from './Studio'
import { Reviews } from './Reviews'
import { CoursePage, currentProgram } from './CoursePage'
import { ServicePage } from './ServicePage'
import { currentService, sessionPlace } from './serviceLinks'
import { Services } from './Services'
import { Courses } from './Courses'
import { Colors, Footer } from './Sections'
import { Arrow, Logo, Modal, NavLinks } from './UI'

function Header({ book }: { book: () => void }) {
  const [active, setActive] = useState('inicio')
  const [compact, setCompact] = useState(false)
  const [menu, setMenu] = useState(false)

  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id)!)
    function update() {
      setCompact(scrollY > 28)
      const position = Math.min(innerHeight * .42, 340)
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      const visible = sections.filter(e => e.getBoundingClientRect().top <= position)
      setActive(bottom ? 'contacto' : visible.at(-1)?.id ?? 'inicio')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  useEffect(() => {
    const desktop = matchMedia('(min-width: 901px)')
    const close = () => { if (desktop.matches) setMenu(false) }
    desktop.addEventListener('change', close)
    return () => desktop.removeEventListener('change', close)
  }, [])

  return <>
    <header className={'header' + (compact ? ' compact' : '')} data-page={active}>
      <Logo />
      <nav aria-label="Principal"><NavLinks active={active} /></nav>
      <button className="pill appointment" onClick={book}>Agendar cita <Arrow angle={-45} /></button>
      <button className="menu-trigger" aria-label="Abrir menú" aria-expanded={menu} onClick={() => setMenu(true)}>
        <span /><span />
      </button>
    </header>
    {menu && <Modal variant="mobile-menu" titleId="menu-title" close={() => setMenu(false)}>
      <p className="eyebrow" id="menu-title">Imagen Cova</p>
      <nav aria-label="Menú móvil"><NavLinks active={active} close={() => setMenu(false)} /></nav>
      <button className="pill primary" onClick={() => { setMenu(false); book() }}>Agendar cita <Arrow angle={-45} /></button>
    </Modal>}
  </>
}

function Booking({ initial, close }: { initial: string; close: () => void }) {
  const [value, setValue] = useState(initial)
  const service = services.find(s => s.id === value)
  const message = service && 'Hola, Cova. Me gustaría agendar una cita para ' + service.name + '. ¿Qué horarios tienen disponibles?'
  const url = message
    ? 'https://api.whatsapp.com/send?phone=' + contact.whatsappPhone + '&text=' + encodeURIComponent(message)
    : contact.whatsapp

  return <Modal variant="booking" titleId="booking-title" close={close}>
    <p className="eyebrow">Imagen Cova</p>
    <h2 id="booking-title">Agenda <em>tu cita.</em></h2>
    <p>Elige una asesoría y consulta las fechas disponibles con el equipo de Cova por WhatsApp.</p>
    <label htmlFor="service">Servicio</label>
    <select id="service" value={value} onChange={e => setValue(e.target.value)}>
      <option value="">Necesito orientación</option>
      {services.map(s => <option value={s.id} key={s.id}>{s.name}</option>)}
    </select>
    <p className="booking-summary" aria-live="polite">
      {service ? sessionPlace(service.id) + ' · ' + service.duration + ' · $' + service.price + ' MXN' : 'Asesoría presencial en Ciudad de México'}
    </p>
    <a className="pill primary" href={url} target="_blank" rel="noopener noreferrer">
      Continuar en WhatsApp <Arrow angle={-45} />
    </a>
    <a className="call" href={'tel:' + contact.phone}>Llamar al {contact.displayPhone}</a>
  </Modal>
}

function Home({lastCourse, setBooking}: {lastCourse?:number; setBooking:(id:string)=>void}) {
  useLayoutEffect(() => {
    const id = location.hash.slice(1)
    if (!id || id === 'inicio') window.scrollTo({top:0, behavior:'instant'})
    if (!['servicios', 'probador', 'resenas', 'contacto'].includes(id)) return
    document.getElementById(id)?.scrollIntoView({behavior:'instant'})
    if (id === 'servicios') document.getElementById('services-title')?.focus({preventScroll:true})
  }, [])

  return <>
    <a className="skip" href="#servicios">Saltar a servicios</a>
    <Header book={() => setBooking('')} />
    <main>
      <div className="opening" id="inicio">
        <Cover />
        <Lookbook book={() => setBooking('outfits')} />
      </div>
      <Services book={setBooking} />
      <Studio book={setBooking} />
      <Colors book={() => setBooking('color')} />
      <Reviews />
      <Courses initial={lastCourse} />
    </main>
    <Footer book={() => setBooking('')} />
  </>
}

// Las rutas por fragmento se pueden abrir en Vite, en un host estático o en el HTML sin servidor.
type Route = { course:number; service:number; lastCourse?:number }

function readRoute(): Route {
  return {course:currentProgram(), service:currentService()}
}

export default function App() {
  const [route, setRoute] = useState(readRoute)
  const [booking, setBooking] = useState<string | null>(null)

  useLayoutEffect(() => {
    function followRoute() {
      const next = readRoute()
      const backToLibrary = location.hash === '#cursos'
      setBooking(null)
      setRoute(previous => {
        if (previous.course === next.course && previous.service === next.service) return previous
        return {...next, lastCourse:backToLibrary && previous.course >= 0 ? previous.course : undefined}
      })
    }
    window.addEventListener('hashchange', followRoute)
    return () => window.removeEventListener('hashchange', followRoute)
  }, [])

  return <>
    {route.service >= 0 ? <ServicePage key={route.service} index={route.service} book={setBooking} />
      : route.course >= 0 ? <CoursePage key={route.course} index={route.course} />
      : <Home lastCourse={route.lastCourse} setBooking={setBooking} />}
    {booking !== null && <Booking initial={booking} close={() => setBooking(null)} />}
  </>
}
