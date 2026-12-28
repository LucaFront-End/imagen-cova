import { services } from './content'
import { sessions } from './sessions'

export type ServiceId = keyof typeof sessions
const slugs: Record<ServiceId,string> = {
  estilo: 'estilo-personal',
  color: 'colorimetria',
  outfits: 'creacion-de-outfits',
  morfologia: 'morfologia-corporal',
  visagismo: 'visagismo',
  armario: 'fondo-de-armario',
  shopping: 'personal-shopping',
}

export function serviceLink(id: ServiceId) {
  return '#servicios/' + slugs[id]
}

export function currentService() {
  return services.findIndex(({ id }) => [serviceLink(id), '#' + id].includes(location.hash))
}

export function sessionPlace(id: ServiceId) {
  if (id === 'armario') return 'A domicilio en CDMX'
  if (id === 'shopping') return 'En tiendas de CDMX'
  return 'Presencial en CDMX'
}

