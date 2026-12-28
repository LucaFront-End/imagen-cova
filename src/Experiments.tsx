import { useState, type PointerEvent } from 'react'
import { photo } from './content'
import { Arrow } from './UI'
import type { ServiceId } from './serviceLinks'
import './experiments.css'

const moods = [
  { name:'Clásico', portrait:'estilo-retrato', accessory:'bolsas-0', colors:['#dbc29e','#201d1d','#752031'] },
  { name:'Natural', portrait:'look-dia', accessory:'bolsas-2', colors:['#fcf6e8','#a07650','#547386'] },
  { name:'Romántico', portrait:'look-noche', accessory:'bolsas-1', colors:['#ffefda','#bd8f54','#731627'] },
]

function Moodboard() {
  const [mood, choose] = useState(0)
  const next = (delta:number) => choose(i => (i + delta + moods.length) % moods.length)
  const selected = moods[mood]
  return <div className="moodboard">
    <button className="mood-art" onClick={() => next(1)} aria-label="Cambiar inspiración de estilo">
      {moods.map(({portrait}, i) =>
        <span className="mood-print" key={portrait} data-order={(i + moods.length - mood) % moods.length}>
          <img src={photo(portrait)} alt="" draggable="false" />
        </span>)}
      <span className="mood-chip">
        <span>Cova</span>
        {selected.colors.map((c,i) => <i key={i} style={{backgroundColor:c}}/>)}
      </span>
      <img src={photo(selected.accessory)} key={selected.accessory} className="mood-bag" alt="" draggable="false"/>
    </button>
    <div className="lab-switch">
      <button className="circle" aria-label="Estilo anterior" onClick={() => next(-1)}><Arrow angle={180} /></button>
      <span key={mood} aria-live="polite">{selected.name}</span>
      <button className="circle" aria-label="Siguiente estilo" onClick={() => next(1)}><Arrow /></button>
    </div>
  </div>
}

const dyes = [
  ['Cereza', '#a00c25', 'none'],
  ['Coral', '#e76543', 'hue-rotate(24deg) saturate(.83) brightness(1.75)'],
  ['Esmeralda', '#0c6352', 'hue-rotate(166deg) saturate(.86) brightness(1.28)'],
  ['Cobalto', '#233faf', 'hue-rotate(230deg) saturate(1) brightness(1.55)'],
  ['Ciruela', '#682948', 'hue-rotate(-34deg) saturate(.63) brightness(1.16)'],
]

function Drape() {
  const [tone, setTone] = useState(0)
  return <div className="drape">
    <button className="drape-mirror" onClick={() => setTone((tone+1)%dyes.length)} aria-label="Probar el siguiente color">
      <img src={photo('color-retrato')} alt="Retrato con un pañuelo de seda" draggable="false" />
      <span className="silk-mask">
        <img src={photo('color-retrato')} alt="" style={{filter:dyes[tone][2]}} draggable="false" />
      </span>
      <span className="dyename" key={tone} aria-live="polite">{dyes[tone][0]}</span>
    </button>
    <div className="dye-samples" role="group" aria-label="Elige el tono del pañuelo">
      {dyes.map(([name,color], i) => <button key={name} aria-pressed={tone===i} aria-label={name} title={name}
        onClick={() => setTone(i)}><span style={{backgroundColor:color}} /></button>)}
    </div>
  </div>
}

const times = [
  ['09:00','Oficina','look-oficina'],
  ['16:00','Paseo','look-dia'],
  ['21:00','Cena','look-noche'],
]
function Triptych() {
  const [time,setTime] = useState(1)
  return <div className="daylight">
    <div className="daylight-panels" role="group" aria-label="Una camisa blanca para tres momentos del día">
      {times.map(([hour,place,img],i)=>
        <button key={img} aria-pressed={time===i} aria-label={place + ' a las ' + hour} onClick={()=>setTime(i)}>
          <img src={photo(img)} alt="" draggable="false" />
          <span>{hour}</span>
        </button>)}
    </div>
    <div className="lab-switch">
      <button className="circle" aria-label="Momento anterior" onClick={()=>setTime((time+2)%3)}><Arrow angle={180}/></button>
      <span key={time} aria-live="polite">{times[time][1]}</span>
      <button className="circle" aria-label="Siguiente momento" onClick={()=>setTime((time+1)%3)}><Arrow/></button>
    </div>
  </div>
}

const cuts = [
  ['Escote', 'Las líneas rectas del escote enmarcan la clavícula.'],
  ['Cintura', 'La costura define dónde empieza el volumen de la falda.'],
  ['Falda', 'Los pliegues se abren y dan movimiento a la silueta.'],
]
function DressForm() {
  const [cut, select] = useState(1)
  return <div className="tailoring">
    <div className="dress-map">
      <div className="measuring-stick" aria-hidden="true" />
      <img src={photo('maniqui')} alt="Vestido de satén con falda de pliegues sobre un maniquí" draggable="false" />
      {cuts.map(([part],i) =>
        <button className="pinpoint" key={part} aria-pressed={cut===i} onClick={()=>select(i)}>
          <i/><span>{part}</span>
        </button>)}
    </div>
    <p className="lab-tip" aria-live="polite"><span key={cut}>{cuts[cut][1]}</span></p>
  </div>
}

const frames = ['Carey','Dorado','Negro','Sin lentes']
function Eyewear() {
  const [frame, choose] = useState(0)
  return <div className="eyewear">
    <button className="eyewear-portrait" aria-label="Cambiar armazón" onClick={()=>choose((frame+1)%4)}>
      <img src={photo('rostro')} alt="Retrato frontal para comparar formas de lentes" draggable="false" />
      {frame !== 3 && <img className="try-on" key={frame} src={photo('lentes-'+frame)} alt="" draggable="false" />}
    </button>
    <div className="frame-options" role="group" aria-label="Armazones de ejemplo">
      {frames.map((text,i)=>
        <button key={text} aria-label={text} title={text} aria-pressed={i===frame} onClick={()=>choose(i)}>
          {i===3 ? <span>Sin lentes</span> : <img src={photo('lentes-'+i)} alt="" />}
        </button>)}
    </div>
  </div>
}

const garments = [
  ['Camisa', 'Anuda la camisa sobre un vestido para darle otro uso.'],
  ['Saco', 'Prueba tu saco de oficina con jeans y una camiseta lisa.'],
  ['Vestido', 'Cambia los tacones por botas y suma un suéter de punto.'],
]
function Closet() {
  const [piece,setPiece] = useState(1)
  return <div className="closet">
    <div className="brass-rail" aria-hidden="true"/>
    <div className="wardrobe" data-chosen={piece} role="group" aria-label="Explora las prendas del clóset">
      {garments.map(([title],i)=><button key={title} aria-label={title} aria-pressed={piece===i}
        onClick={()=>setPiece(i)}>
        <img src={photo('percha-'+i)} alt="" draggable="false" />
      </button>)}
    </div>
    <div className="lab-switch">
      <button className="circle" aria-label="Prenda anterior" onClick={()=>setPiece((piece+2)%3)}><Arrow angle={180}/></button>
      <p className="lab-tip" aria-live="polite"><span key={piece}>{garments[piece][1]}</span></p>
      <button className="circle" aria-label="Prenda siguiente" onClick={()=>setPiece((piece+1)%3)}><Arrow/></button>
    </div>
  </div>
}

const money = new Intl.NumberFormat('es-MX', {style:'currency',currency:'MXN',maximumFractionDigits:2, minimumFractionDigits:0})
function Shopping() {
  const [price, changePrice] = useState(2400)
  const [wears, changeWears] = useState(20)
  return <div className="shopping">
    <div className="shopping-art">
      <img src={photo('bolsa-cova')} alt="" draggable="false"/>
      <div className="price-tag">
        <i aria-hidden="true" />
        <span>Costo por uso</span>
        <output aria-live="polite" htmlFor="price wears">{money.format(price/wears)}</output>
        <small>MXN</small>
        <div aria-hidden="true" />
      </div>
      <svg className="tag-string" aria-hidden="true" viewBox="0 0 1000 800" preserveAspectRatio="none">
        <path d="M523 318c-4 12-7 21 4 18s20-12 17-23C674 260 758 203 800 296"/>
        <path d="M539 328Q770 226 800 296" stroke="#e4c790" strokeWidth="2"/>
      </svg>
    </div>
    <div className="shopping-math">
      <label htmlFor="price">Precio de la prenda <b>{money.format(price)}</b></label>
      <input type="range" id="price" min="100" max="8000" step="100" value={price} aria-valuetext={price+' pesos'}
        onChange={e=>changePrice(e.target.valueAsNumber)} />
      <label htmlFor="wears">Veces que la usarías <b>{wears}</b></label>
      <input type="range" id="wears" min="1" max="100" value={wears} onChange={e=>changeWears(e.target.valueAsNumber)} />
    </div>
  </div>
}

const experiences = {
  estilo: Moodboard,
  color: Drape,
  outfits: Triptych,
  morfologia: DressForm,
  visagismo: Eyewear,
  armario: Closet,
  shopping: Shopping,
}

export function Experiment({id}: {id:ServiceId}) {
  const Scene = experiences[id]
  function followPointer(event:PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== 'mouse' || event.buttons || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const stage = event.currentTarget
    const rect = stage.getBoundingClientRect()
    stage.style.setProperty('--mx', String((event.clientX-rect.left)/rect.width-.5))
    stage.style.setProperty('--my', String((event.clientY-rect.top)/rect.height-.5))
  }
  return <div className="experiment" onPointerMove={followPointer} onPointerLeave={e=>{
    e.currentTarget.style.removeProperty('--mx')
    e.currentTarget.style.removeProperty('--my')
  }}>
    <Scene/>
  </div>
}
