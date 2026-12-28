import { useRef, useState, type PointerEvent } from 'react'
import { photo } from './content'
import { Arrow } from './UI'
import './studio.css'

const pieces = [
  { file: 'vestidos', label: 'vestido', names: ['Satén marfil', 'Vestido sastre negro', 'Seda borgoña'] },
  { file: 'bolsas', label: 'bolso', names: ['Bolso vino', 'Clutch champaña', 'Bolso negro'] },
  { file: 'zapatos', label: 'calzado', names: ['Tacón negro', 'Sandalia dorada', 'Charol vino'] },
]

// Una sugerencia por combinación, en el orden vestido → bolso → calzado.
const tips = [
  [
    'Prueba un saco negro abierto. Retoma el tono del tacón y deja que el bolso aporte el color.',
    'Lleva aretes dorados pequeños para repetir el brillo de la hebilla y la sandalia junto al rostro.',
    'El bolso y el charol repiten el tono vino. Deja libre el escote para que se aprecie la caída del satén.',
    'Suma un delineado negro fino para repetir el tono del tacón sin restar luz al marfil.',
    'Con tanto brillo en el satén y los accesorios, prueba un labial mate en tono durazno.',
    'Prueba un labial del mismo tono vino que el zapato. El clutch mantiene el resto del look en tonos claros.',
    'Prueba un saco negro sobre los hombros. El vestido claro se enmarca entre el saco y los tacones.',
    'Suma un brazalete dorado en la muñeca que lleva el bolso para conectar el negro con la sandalia.',
    'Lleva el bolso al hombro para dejar el satén a la vista. Usa el vino del zapato como único acento.',
  ],
  [
    'Acompaña las solapas con aretes dorados que retomen la hebilla del bolso. Deja el cuello libre.',
    'Repite el dorado de las sandalias en un anillo. Al sostener el bolso, hará juego con la hebilla.',
    'Lleva el bolso en la mano para lucir el corte del vestido. El charol retoma el color del bolso.',
    'El clutch ilumina el conjunto negro. Llévalo a la altura de la cadera para dejar visible el cruce del vestido.',
    'Prueba aretes pequeños en oro mate. El clutch y la sandalia ya aportan brillo al vestido negro.',
    'Retoma el vino de los zapatos en los labios y deja que el clutch destaque sobre la lana oscura.',
    'Mezcla la lana mate con la textura del bolso. Unos aretes grandes dan luz al conjunto negro.',
    'Recoge el pelo y prueba aretes largos dorados para repetir el tono de las sandalias junto al rostro.',
    'Prueba medias negras finas para dar continuidad al vestido y destacar el brillo del charol vino.',
  ],
  [
    'Prueba una pulsera negra en el brazo descubierto. Repite el color del tacón entre los tonos vino.',
    'Recoge el pelo hacia el hombro cubierto. Suma un arete dorado largo del otro lado a juego con la sandalia.',
    'Combina seda, piel y charol en el mismo tono. Un aro dorado junto al rostro retoma la hebilla del bolso.',
    'Deja el escote asimétrico libre y suma aretes negros pequeños para repetir el color del tacón.',
    'Lleva el clutch del lado del hombro descubierto. El tono champaña acompaña el brillo de las sandalias.',
    'Deja el cuello libre y prueba un brazalete dorado junto al clutch para dar luz al conjunto vino.',
    'Lleva el bolso en la mano para no tapar el escote asimétrico. El tacón negro hace juego con él.',
    'Unos aros dorados conectan las sandalias con los herrajes del bolso sin cubrir el escote.',
    'Lleva el bolso del lado del hombro cubierto. La curva del bolso contrasta con el drapeado de la seda.',
  ],
]

async function downloadLook(choices: number[], tip: string) {
  const photos = await Promise.all(pieces.map(async (piece, i) => {
    const image = new Image()
    image.src = photo(piece.file + '-' + choices[i])
    await image.decode()
    return image
  }))
  await document.fonts.ready
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1350
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas no disponible')
  const background = ctx.createLinearGradient(0, 0, 1080, 740)
  background.addColorStop(0, '#f7eee4')
  background.addColorStop(.52, '#ebd6c5')
  background.addColorStop(1, '#f9efe5')
  ctx.fillStyle = background
  ctx.fillRect(0, 0, 1080, 1350)

  ctx.textAlign = 'center'
  ctx.fillStyle = '#661328'
  ctx.font = '500 78px "Bodoni Moda", Georgia, serif'
  ctx.letterSpacing = '-6px'
  ctx.fillText('COVA', 540, 110)
  ctx.font = '500 16px "DM Sans Variable", Arial, sans-serif'
  ctx.letterSpacing = '8px'
  ctx.fillText('IMAGEN', 544, 145)
  ctx.letterSpacing = '0px'

  const draw = (image: HTMLImageElement, x: number, y: number, width: number, height: number, degrees: number) => {
    const ratio = Math.min(width / image.width, height / image.height)
    const w = image.width * ratio
    const h = image.height * ratio
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(degrees * Math.PI / 180)
    ctx.shadowColor = '#49251755'
    ctx.shadowBlur = 22
    ctx.shadowOffsetX = 12
    ctx.shadowOffsetY = 19
    ctx.drawImage(image, -w / 2, -h / 2, w, h)
    ctx.restore()
  }
  draw(photos[0], 320, 613, 408, 835, 5)
  draw(photos[1], 771, 415, 332, 344, -7)
  draw(photos[2], 755, 825, 370, 296, -6)

  ctx.fillStyle = '#661328'
  ctx.font = 'italic 44px "Instrument Serif", Georgia, serif'
  ctx.fillText(pieces.map((p, i) => p.names[choices[i]]).join('  ·  '), 540, 1140, 950)
  ctx.fillStyle = '#302722'
  ctx.font = '400 28px "DM Sans Variable", Arial, sans-serif'
  const lines = ['']
  for (const word of tip.split(' ')) {
    const line = (lines[lines.length - 1] + ' ' + word).trim()
    if (ctx.measureText(line).width > 850) lines.push(word)
    else lines[lines.length - 1] = line
  }
  lines.forEach((line, i) => ctx.fillText(line, 540, 1208 + i * 39))

  const png = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'))
  if (!png) throw new Error('PNG no disponible')
  const link = document.createElement('a')
  link.href = URL.createObjectURL(png)
  link.download = 'Cova-look-' + choices.map(i => i + 1).join('') + '.png'
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(link.href), 60_000)
}

export function Studio({ book }: { book: (id: string) => void }) {
  const [choices, setChoices] = useState([0, 0, 2])
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState(false)
  const scene = useRef<HTMLDivElement>(null)
  const tip = tips[choices[0]][choices[1] * 3 + choices[2]]

  function change(index?: number) {
    setError(false)
    setChoices(choices.map((current, i) => {
      if (index !== undefined && index !== i) return current
      const step = index === undefined ? 1 + Math.floor(Math.random() * 2) : 1
      return (current + step) % pieces[i].names.length
    }))
  }

  async function save() {
    setSaving(true)
    setError(false)
    try {
      await downloadLook(choices, tip)
    } catch {
      setError(true)
    } finally {
      setSaving(false)
    }
  }

  function parallax(e: PointerEvent<HTMLElement>) {
    if (!scene.current || e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = e.currentTarget.getBoundingClientRect()
    scene.current.style.setProperty('--dx', String((e.clientX - rect.left) / rect.width - .5))
    scene.current.style.setProperty('--dy', String((e.clientY - rect.top) / rect.height - .5))
  }

  return <section id="probador" className="studio" aria-labelledby="studio-title"
    onPointerMove={parallax} onPointerLeave={() => {
      scene.current?.style.removeProperty('--dx')
      scene.current?.style.removeProperty('--dy')
    }}>
    <div className="studio-head">
      <p className="eyebrow">Probador virtual</p>
      <h2 id="studio-title">Arma tu <em>look.</em></h2>
      <p>Toca cada pieza para cambiarla. Prueba distintas combinaciones y guarda tu favorita.</p>
    </div>
    <div className="studio-scene" ref={scene}>
      {pieces.map(({file, label, names}, i) => <button key={file} className={'studio-piece ' + file}
        aria-label={'Cambiar ' + label + '. Selección actual: ' + names[choices[i]]}
        onClick={() => change(i)}>
        <span className="studio-layer">
          {names.map((name, j) => <img key={name} alt="" src={photo(file + '-' + j)}
            draggable="false" loading="lazy" data-selected={j === choices[i]} />)}
        </span>
        <span className="studio-swap">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 10a8.3 8.3 0 0 0-14-4L3.5 8.5m0-5v5h5M4 14a8.3 8.3 0 0 0 14 4l2.5-2.5m0 5v-5h-5" />
          </svg>
        </span>
      </button>)}
    </div>
    <div className="studio-actions">
      <button className="pill primary" onClick={() => change()}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M2 6h2q3 0 5 3m3.5 6Q15 18 17 18h5m-3-3 3 3-3 3M2 18h2c6 0 8-12 13-12h5m-3-3 3 3-3 3" />
        </svg>
        Sorpréndeme
      </button>
      <button className="pill studio-download" onClick={save} disabled={saving}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 3v12m-5-5 5 5 5-5M3 15v5h18v-5" />
        </svg>
        {saving ? 'Guardando…' : 'Guardar look'}
      </button>
      {error && <p role="alert">No pudimos guardar la imagen. Vuelve a intentarlo.</p>}
    </div>
    <div className="studio-advice">
      <p aria-live="polite" aria-atomic="true">
        <span className="sr-only">{pieces.map((p, i) => p.names[choices[i]]).join(', ')}. </span>
        <span key={tip}>{tip}</span>
      </p>
      <button className="text-link" onClick={() => book('outfits')}>Agendar asesoría de outfits <Arrow angle={-45} /></button>
    </div>
  </section>
}
