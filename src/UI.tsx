import { useEffect, useRef, type ReactNode } from 'react'
import { navigation } from './content'

export function Arrow({ angle = 0 }: { angle?: number }) {
  return <svg className="arrow" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"
    style={{ transform: 'rotate(' + angle + 'deg)' }} fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 12h17.5M13 4.5l7.5 7.5-7.5 7.5" />
  </svg>
}

export function Logo() {
  return <a className="wordmark" href="#inicio" title="Ir al inicio">
    <span>CO<span>V</span>A</span><small>Imagen</small><span className="sr-only">, inicio</span>
  </a>
}

export function NavLinks({ active, close }: { active: string; close?: () => void }) {
  return navigation.map(([id, label]) => (
    <a href={'#' + id} key={id} onClick={close} aria-current={active === id ? 'location' : undefined}>
      {label}{close && <Arrow angle={45} />}
    </a>
  ))
}

export function Modal({ titleId, close, variant, children }: {
  titleId: string
  close: () => void
  variant: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return <dialog ref={ref} className={'modal ' + variant} aria-labelledby={titleId}
    onCancel={close} onClick={e => { if (e.target === e.currentTarget) close() }}>
    <div className="modal-body">
      <button className="close circle" aria-label="Cerrar" onClick={close}><span className="cross" /></button>
      {children}
    </div>
  </dialog>
}
