export const navigation = [
  ['inicio', 'Inicio'],
  ['lookbook', 'Lookbook'],
  ['servicios', 'Servicios'],
  ['probador', 'Probador'],
  ['colorimetria', 'Colorimetría'],
  ['resenas', 'Reseñas'],
  ['cursos', 'Cursos'],
  ['contacto', 'Contacto'],
]

export const contact = {
  phone: '+525639579048',
  displayPhone: '56 3957 9048',
  email: 'contacto@imagencova.com',
  whatsapp: 'https://wa.link/p6fx6g',
  whatsappPhone: '5215639577965',
  map: 'https://maps.app.goo.gl/pdjCmui57EK1s5W1A',
  instagram: 'https://www.instagram.com/imagen_cova/',
  tiktok: 'https://www.tiktok.com/@danielacovaa',
  site: 'https://www.imagencova.com',
}

export const covers = [
  {
    id: 'estilo',
    name: 'Estilo personal',
    title: ['La moda pasa,', 'el estilo jamás.'],
    text: 'Descubre los colores, cortes y prendas que mejor van contigo y con tu día a día.',
    action: 'Explorar servicios',
    section: 'servicios',
    alt: 'Mujer con blazer negro de corte estructurado y aretes dorados.',
  },
  {
    id: 'color',
    name: 'Colorimetría',
    title: ['Hay un rojo', 'para ti.'],
    text: 'Del coral al cereza, explora los matices de un mismo color a través de las cuatro estaciones.',
    action: 'Explorar paletas',
    section: 'colorimetria',
    alt: 'Retrato de una mujer con un pañuelo de seda rojo intenso.',
  },
  {
    id: 'armario',
    name: 'Fondo de armario',
    title: ['Menos prendas,', 'más opciones.'],
    text: 'Vuelve a mirar tu armario. Aprende a combinar lo que ya tienes y a elegir lo que te falta.',
    action: 'Organizar mi armario',
    section: 'servicios/fondo-de-armario',
    alt: 'Mujer con gabardina camel, camisa blanca y lentes oscuros.',
  },
]

export const services = [
  {
    lead: 'Tu forma de vestir, de lunes a domingo.',
    image: 'asesoria-estilo', focus: '55% 14%',
    alt: 'Mujer ajustando las solapas de su saco frente al espejo.',
    id: 'estilo', name: 'Estilo personal', duration: '4 h', price: '1,900',
    text: 'Partimos de tu rutina y de cómo quieres verte. Definimos las prendas, texturas y combinaciones que puedes hacer tuyas, desde la oficina hasta el fin de semana.',
  },
  {
    lead: 'Los tonos que dan luz a tu rostro.',
    image: 'asesoria-color', focus: '50% 78%',
    alt: 'Telas de distintos colores junto al rostro en una sesión de colorimetría.',
    id: 'color', name: 'Colorimetría', duration: '2 h', price: '2,350',
    text: 'Comparamos telas junto a tu rostro para ver cómo responde tu piel a distintos tonos. Identificamos tu estación y los colores que puedes usar en ropa, accesorios y maquillaje.',
  },
  {
    lead: 'Nuevas combinaciones con la ropa que ya tienes.',
    image: 'asesoria-outfits', focus: '50% 45%',
    alt: 'Conjunto de blusa de seda, pantalón, cinturón y bolso.',
    id: 'outfits', name: 'Creación de outfits', duration: '1 h', price: '1,900',
    text: 'Trae esas prendas que te gustan y casi nunca usas. Armamos conjuntos para distintas ocasiones y practicamos cómo cambiar un look con una capa o un accesorio.',
  },
  {
    lead: 'Cortes y proporciones para tu silueta.',
    image: 'asesoria-morfologia', focus: '50% 34%',
    alt: 'Ajuste de la cintura de un pantalón de pinzas con cinta métrica.',
    id: 'morfologia', name: 'Morfología corporal', duration: '1 h', price: '1,900',
    text: 'Estudiamos tus proporciones y probamos cómo cambian las líneas de tu silueta con el largo de un saco, el tiro de un pantalón o el volumen de una falda.',
  },
  {
    lead: 'Lentes, peinados y accesorios según tus facciones.',
    image: 'asesoria-visagismo', focus: '50% 29%',
    alt: 'Retrato de una mujer con lentes de carey y aretes dorados.',
    id: 'visagismo', name: 'Visagismo', duration: '1 h', price: '1,900',
    text: 'Analizamos la forma de tu rostro y tus facciones para orientar la elección de lentes, cortes de cabello, maquillaje y accesorios.',
  },
  {
    lead: 'Qué conservar, qué ajustar y qué te falta.',
    image: 'perchero', focus: '50% 42%',
    alt: 'Selección de prendas en tonos neutros en un perchero.',
    id: 'armario', name: 'Fondo de armario', duration: '3 h 30 min', price: '3,500',
    text: 'Revisamos tu clóset prenda por prenda. Decidimos qué conservar, qué ajustar y qué básicos faltan para que sea más fácil vestirte cada mañana.',
  },
  {
    lead: 'Un recorrido de compras a tu medida.',
    image: 'asesoria-shopping', focus: '50% 58%',
    alt: 'Mujer con gabardina y bolsas de compras a la salida de una tienda.',
    id: 'shopping', name: 'Personal shopping', duration: '4 h', price: '3,500',
    text: 'Hacemos una lista de compras según tu estilo y presupuesto. Te acompañamos a las tiendas para comparar cortes, telas y opciones que combinen con lo que ya tienes.',
  },
] as const

export const courses = [
  {
    image: 'taller', name: 'Cromometría\ny colorimetría', duration: '7 h', mode: 'En línea en vivo',
    path: '/curso-de-cromometría-y-colorimetria',
    text: 'Aprende a analizar el color con el método de las doce estaciones, comparar telas y construir paletas personalizadas para tus clientes.',
  },
  {
    image: 'curso-imagen', name: 'Imagen\nprofesional', duration: '2 h', mode: 'En línea',
    path: '/curso-de-imagen-profesional',
    text: 'Interpreta códigos de vestimenta y elige cómo presentarte en una entrevista, una reunión con clientes o un evento de trabajo.',
  },
  {
    image: 'curso-mesa', name: 'Protocolo\nen la mesa', duration: '2 h', mode: 'En línea',
    path: '/curso-de-protocolo-de-mesa',
    text: 'Conoce el uso de los cubiertos, la cristalería y las reglas de cortesía para desenvolverte con naturalidad en una comida formal.',
  },
  {
    image: 'curso-maquillaje', name: 'Taller de\nmaquillaje', duration: '5 h', mode: 'Presencial',
    path: '/workshop-de-maquillaje',
    text: 'Practica una rutina de maquillaje paso a paso y aprende a elegir los productos y tonos que se adaptan a tu rostro.',
  },
]

export const seasons = [
  {
    name: 'Primavera',
    text: 'Tonos cálidos y luminosos. Prueba el coral con marfil y suma un toque de verde manzana.',
    paper: '#f5e5ce',
    colors: ['#48785a', '#86ac60', '#bccb67', '#f5ca54', '#fbe1ae', '#ffb483', '#f38d62', '#ea624a', '#c53b2e'],
  },
  {
    name: 'Verano',
    text: 'Tonos fríos y suaves. Combina el azul bruma con lavanda y rosa empolvado.',
    paper: '#e1e3ea',
    colors: ['#415471', '#627994', '#8dacc6', '#a6cccb', '#dccfe3', '#b8a6cd', '#e3abbc', '#c5859e', '#955871'],
  },
  {
    name: 'Otoño',
    text: 'Tonos cálidos y profundos. Combina el verde oliva con camel y un acento de terracota.',
    paper: '#eee1d0',
    colors: ['#243e37', '#47512d', '#858148', '#c38a37', '#ddb886', '#c77b4f', '#ab472c', '#862e22', '#57201e'],
  },
  {
    name: 'Invierno',
    text: 'Tonos fríos y de alto contraste. Lleva el azul cobalto con blanco hielo y rojo cereza.',
    paper: '#e3e4e5',
    colors: ['#191729', '#2d3564', '#2645ac', '#187984', '#ebf5f9', '#a5bae0', '#834586', '#b31262', '#a9072b'],
  },
]

const images = import.meta.glob<string>('./images/*.webp', { eager: true, import: 'default' })

export function photo(file: string) {
  return images['./images/' + file + '.webp']
}
