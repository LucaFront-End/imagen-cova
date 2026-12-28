import { useEffect, useRef } from 'react'

const vertex = `
attribute vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0., 1.);
}
`

const fragment = `
#extension GL_OES_standard_derivatives : enable
precision highp float;
uniform vec2 uSize;
uniform float uTime;
uniform vec3 uMotion;

float grain(vec2 p) {
  vec3 v = fract(p.xyx * vec3(.1031, .1030, .0973));
  v += dot(v, v.yzx + 33.33);
  return fract((v.x + v.y) * v.z) - .5;
}

void main() {
  float t = uTime * .16;
  float scale = sqrt(uSize.x * uSize.y);
  vec2 p = 1.39 * (gl_FragCoord.xy - .5 * uSize) / scale;
  p += vec2(.025, .018) * uMotion.xy + vec2(.02, .10) * uMotion.z;
  float x = .57 * p.x - .82 * p.y;
  float y = .82 * p.x + .57 * p.y;
  float a = sin(2.9*y + 1.35*x + .7*sin(t));
  float b = sin(3.6*x - 2.1*y + .66*cos(.89*t));
  float u = x + .21*a + .052*b + .101*sin(2.6*y - 3.7*x + t + .4);
  float v = y + .16*b + .07*sin(3.5*u + t*.56);
  float broad = sin(10.*u + 1.65*cos(3.4*v + .45*t) + .53*sin(t));
  float fold = sin(16.*u - 1.4*sin(4.8*v - .36*t) + .74*cos(t*.92) + .9);
  float crease = sin(32.*u + 2.8*cos(2.2*v + .85*t) - 1.2*b);
  float height = .097*broad + .046*fold + .014*crease*(.62+.38*a)
    + .047*sin(6.*v+2.5*u+t) + .007*sin(45.*u+5.*v+1.6*b);
  vec3 n = normalize(vec3(-dFdx(height)*scale, -dFdy(height)*scale, 1.));
  vec3 light = normalize(vec3(-.85+uMotion.x*.12, .72+uMotion.y*.08, .35));
  vec3 halfLight = normalize(light + vec3(0.,0.,1.));
  float diffuse = max(dot(n,light),0.);
  float sheen = pow(max(dot(n,halfLight),0.),14.);
  float occlusion = smoothstep(-.19,.1,height);
  float edge = pow(max(dot(n,halfLight),0.),120.);
  float lum = (.072 + .53*diffuse + .30*sheen + .15*edge) * (.28 + .72*occlusion) + .11*occlusion;
  vec3 color = mix(vec3(.12,.017,.045), vec3(.465,.062,.14), lum);
  color += vec3(.042,.031,.033) * sheen * occlusion;
  float thread = sin((gl_FragCoord.x * .88 - gl_FragCoord.y * .6) * 2.8 + 12.*height);
  color += grain(gl_FragCoord.xy) * .025 + thread * .007 * lum;
  gl_FragColor = vec4(color, 1.);
}
`

function setup(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl', {
    powerPreference: 'low-power', antialias: false, depth: false, stencil: false,
  })
  if (!gl?.getExtension('OES_standard_derivatives')) return

  const program = gl.createProgram()
  if (!program) return
  const attach = (type: number, source: string) => {
    const shader = gl.createShader(type)
    if (!shader) return
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  attach(gl.VERTEX_SHADER, vertex)
  attach(gl.FRAGMENT_SHADER, fragment)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl.deleteProgram(program)
    return
  }

  const vertices = gl.createBuffer()
  if (!vertices) {
    gl.deleteProgram(program)
    return
  }
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, vertices)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const pos = gl.getAttribLocation(program, 'aPosition')
  gl.enableVertexAttribArray(pos)
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0)
  const size = gl.getUniformLocation(program, 'uSize')
  const clock = gl.getUniformLocation(program, 'uTime')
  const motion = gl.getUniformLocation(program, 'uMotion')

  return {
    resize() {
      const w = Math.max(1, canvas.clientWidth)
      const h = Math.max(1, canvas.clientHeight)
      const scale = Math.min(devicePixelRatio, 1.4, Math.sqrt(960000 / (w * h)), 2048 / Math.max(w, h))
      canvas.width = Math.max(1, Math.round(w * scale))
      canvas.height = Math.max(1, Math.round(h * scale))
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.uniform2f(size, canvas.width, canvas.height)
    },
    draw(seconds: number, x: number, y: number, scroll: number) {
      gl.uniform1f(clock, seconds)
      gl.uniform3f(motion, x, y, scroll)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    },
    dispose() {
      gl.useProgram(null)
      gl.deleteBuffer(vertices)
      gl.deleteProgram(program)
    },
  }
}

export function Silk() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let surface: ReturnType<typeof setup>
    let nearby = false
    let visible = false
    let lost = false
    let frame = 0
    let last = 0
    let seconds = 0
    let x = 0, y = 0, z = 0
    let targetX = 0, targetY = 0, targetZ = 0

    function pointer(event: PointerEvent) {
      if (!nearby || reduced.matches || event.pointerType !== 'mouse') return
      targetX = event.clientX / innerWidth - .5
      targetY = .5 - event.clientY / innerHeight
    }

    function scroll() {
      if (!nearby || reduced.matches) return
      const bounds = canvas.getBoundingClientRect()
      targetZ = (.5 * (innerHeight - bounds.height) - bounds.top) / (innerHeight + bounds.height)
    }

    function tick(now: number) {
      frame = requestAnimationFrame(tick)
      if (now - last < 1000 / 30 - 1) return
      const dt = Math.min(.1, (now - last) / 1000)
      last = now
      seconds += dt
      const ease = 1 - Math.exp(-dt * 3)
      x += (targetX - x) * ease
      y += (targetY - y) * ease
      z += (targetZ - z) * ease
      surface?.draw(seconds, x, y, z)
    }

    function refresh() {
      cancelAnimationFrame(frame)
      if (!nearby || lost || document.hidden) return
      surface ??= setup(canvas)
      if (!surface) return
      surface.resize()
      surface.draw(seconds, x, y, z)
      if (reduced.matches || !visible) return
      scroll()
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }

    function contextLost(event: Event) {
      event.preventDefault()
      lost = true
      surface = undefined
      cancelAnimationFrame(frame)
    }
    function contextRestored() {
      lost = false
      refresh()
    }
    const observer = new IntersectionObserver(([entry]) => {
      nearby = entry.isIntersecting
      refresh()
    }, { rootMargin: '180px 0px' })
    // Preparar la textura antes de llegar, pero animarla solo si está en pantalla.
    const viewport = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      refresh()
    }, { rootMargin: '-1px 0px' })
    const resize = new ResizeObserver(refresh)
    observer.observe(canvas)
    viewport.observe(canvas)
    resize.observe(canvas)
    reduced.addEventListener('change', refresh)
    document.addEventListener('visibilitychange', refresh)
    window.addEventListener('pointermove', pointer, { passive: true })
    window.addEventListener('scroll', scroll, { passive: true })
    canvas.addEventListener('webglcontextlost', contextLost)
    canvas.addEventListener('webglcontextrestored', contextRestored)
    return () => {
      observer.disconnect()
      viewport.disconnect()
      resize.disconnect()
      reduced.removeEventListener('change', refresh)
      document.removeEventListener('visibilitychange', refresh)
      window.removeEventListener('pointermove', pointer)
      window.removeEventListener('scroll', scroll)
      canvas.removeEventListener('webglcontextlost', contextLost)
      canvas.removeEventListener('webglcontextrestored', contextRestored)
      cancelAnimationFrame(frame)
      surface?.dispose()
    }
  }, [])

  return <canvas className="silk" ref={ref} aria-hidden="true" style={{ pointerEvents: 'none' }} />
}
