import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { contact, courses, photo } from './content'
import { programs } from './programs'
import { Arrow, Logo } from './UI'
import './program.css'

export const programLink = (index: number) => '#cursos/' + programs[index].slug
export const currentProgram = () => programs.findIndex((_, i) => programLink(i) === location.hash)

const palettes = [
  ['#661328', '#370713', '#f2c1aa', '#f3e2d5'],
  ['#314856', '#152633', '#c4dbe0', '#e0e6e5'],
  ['#4b5235', '#222b1b', '#e3d6a7', '#e8e7d5'],
  ['#884334', '#4a1b15', '#ffd4b8', '#f2dbcc'],
]
const angles = [-13, 7, -8, 12, -5]
const vol = (i: number) => String(i + 1).padStart(2, '0')

export function CoursePage({index}: {index:number}) {
  const page = useRef<HTMLElement>(null)
  const [opened, select] = useState<number | null>(0)
  const course = courses[index]
  const program = programs[index]
  const [head, tail] = course.name.split('\n')
  const [accent, dark, gold, tint] = palettes[index]
  const nextIndex = (index + 1) % courses.length
  const next = courses[nextIndex]
  const name = course.name.replace('\n', ' ')
  const inquiry = 'Hola, Cova. Me interesa ' + name + '. ¿Me comparten las próximas fechas, el precio vigente y los pasos para inscribirme?'
  const whatsapp = 'https://api.whatsapp.com/send?phone=' + contact.whatsappPhone + '&text=' + encodeURIComponent(inquiry)

  useLayoutEffect(() => {
    const oldTitle = document.title
    document.title = name + ' · Imagen Cova'
    const meta = document.querySelector('meta[name="description"]')
    const initial = meta?.getAttribute('content') ?? ''
    meta?.setAttribute('content', program.intro)
    window.scrollTo({ top: 0, behavior: 'instant' })
    page.current?.focus({preventScroll:true})
    return () => {
      document.title = oldTitle
      meta?.setAttribute('content',initial)
    }
  }, [name, program])

  return <main className="edition" data-volume={index} ref={page} tabIndex={-1} aria-labelledby="edition-title"
    style={{ '--cloth':accent, '--deep':dark, '--foil':gold, '--tint':tint } as CSSProperties}>
    <div className="edition-hero">
      <header className="edition-header">
        <Logo />
        <a href="#cursos" className="edition-back"><Arrow angle={180}/>Todos los cursos</a>
        <nav aria-label="Cambiar curso">
          <a className="circle" href={programLink((index + courses.length - 1) % courses.length)} aria-label="Curso anterior"><Arrow angle={180}/></a>
          <span>{vol(index)} <b>/</b> 04</span>
          <a className="circle" href={programLink(nextIndex)} aria-label="Curso siguiente"><Arrow /></a>
        </nav>
      </header>
      <div className="edition-copy">
        <p className="eyebrow">Formación <i className="dot" /> Vol. {vol(index)}</p>
        <h1 id="edition-title"><span>{head}</span> <em>{tail}</em></h1>
        <p className="edition-summary">{program.intro}</p>
        <p className="edition-facts">{course.mode} <i className="dot"/> {course.duration}</p>
        <div className="edition-actions">
          <a href={whatsapp} className="pill" target="_blank" rel="noopener noreferrer">Consultar fechas <Arrow angle={-45}/></a>
          <button className="text-link" onClick={() => {
            document.getElementById('study-title')?.focus({preventScroll:true})
            document.getElementById('temario')?.scrollIntoView()
          }}>Ver temario <Arrow angle={90}/></button>
        </div>
      </div>
      <div className="edition-art" aria-hidden="true">
        <div className="edition-slices">
          {[0,1,2,3,4,5].map(i => <div key={i} className="edition-slice" style={{ '--panel':i } as CSSProperties}>
            <img src={photo(course.image)} fetchPriority="high" alt="" />
          </div>)}
        </div>
        <span className="edition-credit">Imagen Cova <i/> Ciudad de México</span>
      </div>
    </div>
    <section id="temario" className="edition-study" aria-labelledby="study-title">
      <div className="study-stage">
        <div className="study-halo"><i/><i/><i/></div>
        <div className="study-object" style={{'--twist': angles[opened ?? 0] + 'deg'} as CSSProperties}>
          <img src={photo('programa-' + index)} alt="" loading="lazy"/>
        </div>
        <span className="study-number" aria-hidden="true">{opened === null ? 'Cova' : vol(opened)}</span>
      </div>
      <div className="study-notes">
        <p className="eyebrow">Temario</p>
        <h2 id="study-title" tabIndex={-1}>Lo que <em>aprenderás.</em></h2>
        <p className="description">{program.audience}</p>
        <div className="study-list">
          {program.lessons.map((lesson,i) => (
            <div key={lesson.name} className="study-topic">
              <h3><button aria-expanded={opened===i} aria-controls={'topic-'+i}
                onClick={() => select(opened===i ? null : i)}>
                <small>{vol(i)}</small>{lesson.name}<span className="cross"/>
              </button></h3>
              <div id={'topic-'+i} aria-hidden={opened!==i} className="study-answer">
                <div><p>{lesson.text}</p></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    <section className="edition-details" aria-labelledby="details-heading">
      <div>
        <p className="eyebrow">{course.mode} <i className="dot" /> {course.duration}</p>
        <h2 id="details-heading">Tu {index === 3 ? 'taller' : 'curso'} <em>incluye.</em></h2>
        <ul>{program.includes.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
      <div className="edition-price">
        <p className="eyebrow">{index === 2 ? 'Importe de referencia' : index === 3 ? 'Precio promocional' : 'Precio del curso'}</p>
        <p className="amount">{program.price.split(' ')[0]} <span>MXN</span></p>
        <p>{program.note}</p>
        <a className="pill" target="_blank" rel="noopener noreferrer" href={whatsapp}>Consultar por WhatsApp <Arrow angle={-45}/></a>
        <a className="edition-source" href={contact.site+course.path} target="_blank" rel="noopener noreferrer">Ver ficha original de Cova <Arrow angle={-45}/></a>
      </div>
    </section>
    <a className="next-edition" href={programLink(nextIndex)} style={{'--next':palettes[nextIndex][0]} as CSSProperties}>
      <img loading="lazy" src={photo(next.image)} alt="" />
      <div><p className="eyebrow">Siguiente <span> / </span> Vol. {vol(nextIndex)}</p>
        <p>{next.name.split('\n')[0]} <em>{next.name.split('\n')[1]}</em></p>
      </div>
      <Arrow angle={-45} />
    </a>
    <div className="edition-end"><Logo/><a href="#cursos" className="text-link"><Arrow angle={180}/>Todos los cursos</a></div>
  </main>
}
