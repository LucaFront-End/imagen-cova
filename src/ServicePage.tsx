import { useLayoutEffect, useRef } from 'react'
import { services, photo } from './content'
import { Arrow, Logo } from './UI'
import { sessions } from './sessions'
import { serviceLink, sessionPlace } from './serviceLinks'
import { Experiment } from './Experiments'
import './service-page.css'

const folio = (i:number) => String(i+1).padStart(2,'0')

export function ServicePage({index,book}:{index:number;book:(id:string)=>void}) {
  const page = useRef<HTMLElement>(null)
  const item = services[index]
  const {id,name,price,duration} = item
  const details = sessions[id]
  const previous = services[(index+services.length-1)%services.length]
  const next = services[(index+1)%services.length]
  const split = name.lastIndexOf(' ')

  useLayoutEffect(() => {
    const oldTitle = document.title
    const description = document.querySelector('meta[name="description"]')
    const original = description?.getAttribute('content') ?? ''
    document.title = name + ' en CDMX · Imagen Cova'
    description?.setAttribute('content',details.intro)
    window.scrollTo({top:0, behavior:'instant'})
    page.current?.focus({ preventScroll:true })
    return () => {
      document.title = oldTitle
      description?.setAttribute('content', original)
    }
  }, [details,name])

  function seeSteps() {
    document.getElementById('steps-heading')?.focus({preventScroll:true})
    document.getElementById('steps')?.scrollIntoView()
  }

  return <main ref={page} className="folio" data-service={id} tabIndex={-1} aria-labelledby="folio-title">
    <div className="folio-front">
      <header className="folio-header">
        <Logo/>
        <a className="folio-back" href="#servicios"><Arrow angle={180}/><span>Todas las asesorías</span></a>
        <nav aria-label="Explora las asesorías">
          <a className="circle" aria-label={'Asesoría anterior, '+previous.name} href={serviceLink(previous.id)}><Arrow angle={180}/></a>
          <span>{folio(index)} <b>/</b> {folio(services.length-1)}</span>
          <a className="circle" aria-label={'Asesoría siguiente, '+next.name} href={serviceLink(next.id)}><Arrow/></a>
        </nav>
      </header>
      <div className="folio-main">
        <div className="folio-title">
          <p className="eyebrow">Asesoría {folio(index)} <i className="dot"/> {sessionPlace(id)}</p>
          <h1 id="folio-title">
            {split<0 ? <em>{name}</em> : <>{name.slice(0,split)} <em>{name.slice(split+1)}</em></>}
          </h1>
        </div>
        <Experiment id={id}/>
        <div className="folio-copy">
          <p>{details.intro}</p>
          <div className="folio-terms"><span>{duration}</span><i/><span>${price} MXN</span></div>
          <div className="folio-links">
            <button className="pill primary" onClick={()=>book(id)}>Agendar cita <Arrow angle={-45}/></button>
            <button className="text-link" onClick={seeSteps}>Cómo funciona <Arrow angle={90}/></button>
          </div>
        </div>
      </div>
    </div>
    <section id="steps" className="folio-session" aria-labelledby="steps-heading">
      <div className="session-photo">
        <img src={photo(item.image)} alt={item.alt} style={{objectPosition:item.focus}} loading="lazy"/>
      </div>
      <div className="session-details">
        <p className="eyebrow">{name}</p>
        <h2 id="steps-heading" tabIndex={-1}>Así es <em>tu sesión.</em></h2>
        <ol>
          {details.steps.map((step,i)=>
            <li key={step.title}>
              <span aria-hidden="true">{folio(i)}</span>
              <div><h3>{step.title}</h3><p>{step.text}</p></div>
            </li>)}
        </ol>
        <a className="text-link" href={details.source} target="_blank" rel="noopener noreferrer">Ver ficha original de Cova <Arrow angle={-45}/></a>
      </div>
    </section>
    <section className="folio-outcome" aria-labelledby="outcome-title">
      <h2 className="eyebrow" id="outcome-title">Qué te llevas</h2>
      <p>{details.takeaway}</p>
      <button className="pill primary" onClick={()=>book(id)}>Agendar {name.toLowerCase()} <Arrow angle={-45}/></button>
    </section>
    <a className="next-advice" href={serviceLink(next.id)}>
      <img loading="lazy" src={photo(next.image)} alt="" style={{objectPosition:next.focus}}/>
      <span><span className="eyebrow">Siguiente asesoría</span><span>{next.name}</span></span>
      <Arrow angle={-45}/>
    </a>
    <div className="folio-end"><Logo/><a className="folio-back" href="#servicios"><Arrow angle={180}/>Todas las asesorías</a></div>
  </main>
}
