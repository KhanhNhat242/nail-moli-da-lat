'use client'

import { useEffect, useRef, useState } from 'react'

// Chuyển từ đoạn mã WarpText người dùng cung cấp. Giữ nguyên fragment shader; thay thư viện `ogl`
// bằng WebGL2 thuần (CLAUDE.md: không thêm dependency khi chưa hỏi). Khác bản gốc:
// - Chữ thật vẫn nằm trong DOM (SEO, trình đọc màn hình, dự phòng khi không có WebGL);
//   canvas chỉ là lớp hiển thị, chữ DOM chuyển trong suốt khi canvas đã vẽ xong.
// - Vẽ đúng vị trí từng dòng đọc từ DOM (Range) → khớp căn trái, xuống dòng, text-wrap: balance.
// - Hỗ trợ chữ Việt (chuẩn hoá NFC), letter-spacing, text-transform: uppercase.

const LENS_MODES = { bulge: 0, pinch: 1, swirl: 2 } as const
const INTRO_MS = 1600
const RIPPLE_LIFE = 1.6
const MAX_CLICKS = 4

const VERTEX = `#version 300 es
in vec2 position;
in vec2 uv;
out vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = vec4(position, 0.0, 1.0);
}
`

const FRAGMENT = `#version 300 es
precision highp float;

uniform sampler2D uTextTexture;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uPointerActive;
uniform float uTime;
uniform float uWarpStrength;
uniform float uWarpScale;
uniform float uSpeed;
uniform float uPointerInfluence;
uniform float uPointerStrength;
uniform float uRefraction;
uniform float uChromatic;
uniform float uRipple;
uniform float uMotion;
uniform float uLens;
uniform float uIntro;
uniform float uReveal;
uniform float uBackdrop;
uniform vec4 uClicks[4];

in vec2 vUv;
out vec4 fragColor;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash(i);
  float b = hash(i + vec2(1.0, 0.0));
  float c = hash(i + vec2(0.0, 1.0));
  float d = hash(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 4; i++) {
    value += amplitude * noise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}

vec4 sampleText(vec2 uv) {
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return vec4(0.0);
  }
  return texture(uTextTexture, uv);
}

void main() {
  vec2 uv = vUv;
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  float time = uTime * uSpeed;
  float scale = max(uWarpScale, 0.001);

  vec2 drift = vec2(time * 0.055, -time * 0.045);
  float n1 = fbm(uv * scale * 3.1 + drift);
  float n2 = fbm((uv + 19.17) * scale * 3.4 - drift.yx);
  vec2 ambient = (vec2(n1, n2) - 0.5) * (uWarpStrength * 0.045 * uMotion + uIntro * 0.18);

  vec2 pointerDelta = uv - uPointer;
  vec2 aspectDelta = vec2(pointerDelta.x * aspect, pointerDelta.y);
  float dist = length(aspectDelta);
  float radius = max(uPointerInfluence, 0.001);
  float t = clamp(dist / radius, 0.0, 1.0);
  float lens = smoothstep(radius, 0.0, dist) * uPointerActive;
  float bulge = t * (1.0 - t) * (1.0 - t) * 6.75 * uPointerActive;
  vec2 dir = dist > 0.0001 ? vec2(aspectDelta.x / aspect, aspectDelta.y) / dist : vec2(0.0);

  float rippleWave = sin(dist * 28.0 - time * 4.2) * 0.5 + 0.5;
  float rippleRing = (rippleWave - 0.5) * uRipple;
  vec2 pointerWarp = dir * rippleRing * bulge * uPointerStrength * 0.016;

  if (uLens > 1.5) {
    float twist = (1.0 - t) * (1.0 - t) * uPointerActive * uPointerStrength * 2.4;
    float s = sin(twist);
    float c = cos(twist);
    vec2 turned = vec2(aspectDelta.x * c - aspectDelta.y * s, aspectDelta.x * s + aspectDelta.y * c);
    pointerWarp += vec2(turned.x / aspect, turned.y) - pointerDelta;
  } else {
    float side = uLens > 0.5 ? -1.0 : 1.0;
    pointerWarp -= dir * side * bulge * uPointerStrength * 0.045;
  }

  vec2 shock = vec2(0.0);
  float shockLight = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 click = uClicks[i];
    if (click.w <= 0.0) continue;
    vec2 clickDelta = uv - click.xy;
    vec2 clickAspect = vec2(clickDelta.x * aspect, clickDelta.y);
    float clickDist = length(clickAspect);
    float age = click.z;
    float offset = (clickDist - age * 0.9) / (0.06 + age * 0.06);
    float fade = 1.0 - smoothstep(0.0, 1.6, age);
    float energy = exp(-offset * offset) * fade * smoothstep(0.0, 0.08, age) * click.w;
    vec2 clickDir = clickDist > 0.0001 ? vec2(clickAspect.x / aspect, clickAspect.y) / clickDist : vec2(0.0);
    shock -= clickDir * offset * energy * 0.09;
    shockLight += energy;
  }

  vec2 bend = pointerWarp + shock;
  vec2 rest = uv + ambient;
  vec2 splitDir = ambient + bend;
  float splitLen = length(splitDir);
  splitDir = splitLen > 0.00001 ? splitDir / splitLen : vec2(0.7071, 0.7071);
  vec2 split = splitDir * uRefraction * 0.16 * (0.35 + lens * 1.65 + uIntro * 3.0);
  float dispersion = uChromatic * 0.5;

  vec3 ink = vec3(0.0);
  vec3 cover = vec3(0.0);
  vec3 weight = vec3(0.0);
  for (int i = 0; i < 7; i++) {
    float k = 1.0 - float(i) / 3.0;
    vec4 tap = sampleText(rest + bend * (1.0 + dispersion * k) + split * k);
    vec3 band = vec3(max(k, 0.0), 1.0 - abs(k), max(-k, 0.0));
    ink += tap.rgb * band;
    cover += tap.a * band;
    weight += band;
  }
  ink /= weight;
  cover /= weight;
  float a = max(max(cover.r, cover.g), cover.b);
  vec3 color = ink + (a - cover) * uBackdrop;
  color = min(color + (lens + shockLight * 0.5) * cover.g * 0.055, vec3(a));
  fragColor = vec4(color, a) * uReveal;
}
`

type Lens = keyof typeof LENS_MODES

type WarpTextProps = {
  /** Chữ hiển thị — vẫn nằm trong DOM làm chữ thật của thẻ cha (h1, p…) */
  text: string
  warpStrength?: number
  warpScale?: number
  speed?: number
  pointerInfluence?: number
  pointerStrength?: number
  refraction?: number
  chromatic?: number
  ripple?: boolean
  clickRipple?: boolean
  idleDrift?: number
  lens?: Lens
  intro?: boolean
}

const smooth = (v: number) => v * v * (3 - 2 * v)

function luminance(color: string) {
  const probe = document.createElement('canvas')
  probe.width = probe.height = 1
  const ctx = probe.getContext('2d', { willReadFrequently: true })
  if (!ctx) return 1
  ctx.fillStyle = color
  ctx.fillRect(0, 0, 1, 1)
  const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255
}

/** Tách chữ DOM thành từng dòng như trình duyệt đã dàn (đọc vị trí từng ký tự bằng Range) */
function readLines(textEl: HTMLElement) {
  const node = textEl.firstChild
  if (!node || node.nodeType !== Node.TEXT_NODE) return []
  const value = node.textContent ?? ''
  const range = document.createRange()
  const lines: { text: string; left: number; top: number }[] = []
  let current: { text: string; left: number; top: number } | null = null
  for (let i = 0; i < value.length; i++) {
    range.setStart(node, i)
    range.setEnd(node, i + 1)
    const rect = range.getClientRects()[0]
    if (!rect) {
      if (current) current.text += value[i]
      continue
    }
    if (!current || rect.top > current.top + rect.height * 0.5) {
      current = { text: value[i], left: rect.left, top: rect.top }
      lines.push(current)
    } else {
      current.text += value[i]
    }
  }
  return lines.map((l) => ({ ...l, text: l.text.trimEnd() })).filter((l) => l.text.trim())
}

export function WarpText({
  text,
  warpStrength = 0.06,
  warpScale = 1.6,
  speed = 0.5,
  pointerInfluence = 0.32,
  pointerStrength = 0.3,
  // 0: không tách kênh màu → không sinh viền màu ngoài bảng màu (vd. ánh xanh) quanh chữ
  refraction = 0,
  chromatic = 0,
  ripple = true,
  clickRipple = true,
  idleDrift = 0.15,
  lens = 'bulge',
  intro = true,
}: WarpTextProps) {
  const boxRef = useRef<HTMLSpanElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const [ready, setReady] = useState(false)
  const optsRef = useRef({ warpStrength, warpScale, speed, pointerInfluence, pointerStrength, refraction, chromatic, ripple, clickRipple, idleDrift, lens, intro })

  useEffect(() => {
    optsRef.current = { warpStrength, warpScale, speed, pointerInfluence, pointerStrength, refraction, chromatic, ripple, clickRipple, idleDrift, lens, intro }
  }, [warpStrength, warpScale, speed, pointerInfluence, pointerStrength, refraction, chromatic, ripple, clickRipple, idleDrift, lens, intro])

  useEffect(() => {
    const box = boxRef.current
    const textEl = textRef.current
    if (!box || !textEl) return

    const canvas = document.createElement('canvas')
    const gl = canvas.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true })
    if (!gl) return // Không có WebGL2 → giữ nguyên chữ DOM
    canvas.setAttribute('aria-hidden', 'true')
    Object.assign(canvas.style, { position: 'absolute', display: 'block', touchAction: 'pan-y' })
    box.appendChild(canvas)

    // —— Biên dịch shader (thay cho ogl Program) ——
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, source)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? 'shader')
      return shader
    }
    let program: WebGLProgram
    try {
      program = gl.createProgram()!
      gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX))
      gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT))
      gl.linkProgram(program)
      if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? 'link')
    } catch {
      canvas.remove()
      return
    }
    gl.useProgram(program)

    // —— Tam giác phủ màn hình (thay cho ogl Triangle) ——
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    const attrib = (name: string, data: number[]) => {
      const loc = gl.getAttribLocation(program, name)
      const buffer = gl.createBuffer()
      gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(data), gl.STATIC_DRAW)
      gl.enableVertexAttribArray(loc)
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)
      return buffer
    }
    const posBuffer = attrib('position', [-1, -1, 3, -1, -1, 3])
    const uvBuffer = attrib('uv', [0, 0, 2, 0, 0, 2])

    // —— Texture chữ (thay cho ogl Texture) ——
    const texture = gl.createTexture()
    gl.bindTexture(gl.TEXTURE_2D, texture)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)

    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
    gl.clearColor(0, 0, 0, 0)

    const U = (name: string) => gl.getUniformLocation(program, name)
    const loc = {
      tex: U('uTextTexture'), res: U('uResolution'), pointer: U('uPointer'), active: U('uPointerActive'), time: U('uTime'),
      warpStrength: U('uWarpStrength'), warpScale: U('uWarpScale'), speed: U('uSpeed'), influence: U('uPointerInfluence'),
      strength: U('uPointerStrength'), refraction: U('uRefraction'), chromatic: U('uChromatic'), ripple: U('uRipple'),
      motion: U('uMotion'), lens: U('uLens'), intro: U('uIntro'), reveal: U('uReveal'), backdrop: U('uBackdrop'), clicks: U('uClicks'),
    }
    gl.uniform1i(loc.tex, 0)

    let reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let disposed = false
    let raf = 0
    let visible = true
    let pageVisible = !document.hidden
    let textReady = false
    let introProgress = optsRef.current.intro && !reduceMotion ? 0 : 1
    let lastFrame = 0
    let backdrop = 0
    let rasterVersion = 0
    const pointer = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: 0, activeTarget: 0 }
    const clicks = new Float32Array(MAX_CLICKS * 4)
    let clickSlot = 0
    const startTime = performance.now()

    const render = (elapsed: number) => {
      const o = optsRef.current
      gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.useProgram(program)
      gl.bindVertexArray(vao)
      gl.uniform2f(loc.res, gl.drawingBufferWidth, gl.drawingBufferHeight)
      gl.uniform2f(loc.pointer, pointer.x, pointer.y)
      gl.uniform1f(loc.active, reduceMotion ? pointer.active * 0.35 : pointer.active)
      gl.uniform1f(loc.time, reduceMotion ? 0 : elapsed)
      gl.uniform1f(loc.warpStrength, o.warpStrength)
      gl.uniform1f(loc.warpScale, o.warpScale)
      gl.uniform1f(loc.speed, o.speed)
      gl.uniform1f(loc.influence, o.pointerInfluence)
      gl.uniform1f(loc.strength, o.pointerStrength)
      gl.uniform1f(loc.refraction, o.refraction)
      gl.uniform1f(loc.chromatic, o.chromatic)
      gl.uniform1f(loc.ripple, o.ripple ? 1 : 0)
      gl.uniform1f(loc.motion, reduceMotion ? 0 : 1)
      gl.uniform1f(loc.lens, LENS_MODES[o.lens])
      const settle = 1 - introProgress
      gl.uniform1f(loc.intro, settle * settle * settle)
      gl.uniform1f(loc.reveal, textReady ? smooth(Math.min(1, introProgress / 0.45)) : 0)
      gl.uniform1f(loc.backdrop, backdrop)
      gl.uniform4fv(loc.clicks, clicks)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    /** Vẽ chữ lên canvas 2D đúng vị trí từng dòng trong DOM, chừa lề `pad` cho phần bị uốn */
    const rasterize = async () => {
      const version = ++rasterVersion
      try {
        await document.fonts?.ready
      } catch {
        // bỏ qua — vẽ bằng font hiện có
      }
      if (disposed || version !== rasterVersion) return
      const boxRect = box.getBoundingClientRect()
      if (boxRect.width <= 0 || boxRect.height <= 0) return

      const cs = getComputedStyle(textEl)
      const fontSize = parseFloat(cs.fontSize) || 32
      const pad = Math.round(fontSize * 0.4)
      const width = boxRect.width + pad * 2
      const height = boxRect.height + pad * 2
      const dpr = Math.min(window.devicePixelRatio || 1, 2)

      Object.assign(canvas.style, { left: `${-pad}px`, top: `${-pad}px`, width: `${width}px`, height: `${height}px` })
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))

      const raster = document.createElement('canvas')
      raster.width = canvas.width
      raster.height = canvas.height
      const ctx = raster.getContext('2d')
      if (!ctx) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const ink = getComputedStyle(box).color
      ctx.fillStyle = ink
      ctx.font = `${cs.fontStyle} ${cs.fontWeight} ${fontSize}px ${cs.fontFamily}`
      ctx.textBaseline = 'alphabetic'
      const letterSpacing = cs.letterSpacing === 'normal' ? 0 : parseFloat(cs.letterSpacing) || 0
      const c2 = ctx as CanvasRenderingContext2D & { letterSpacing?: string }
      const nativeSpacing = 'letterSpacing' in c2
      if (nativeSpacing) c2.letterSpacing = `${letterSpacing}px`
      const metrics = ctx.measureText('Hg')
      const ascent = metrics.fontBoundingBoxAscent || fontSize * 0.8

      for (const line of readLines(textEl)) {
        let str = line.text.normalize('NFC')
        if (cs.textTransform === 'uppercase') str = str.toLocaleUpperCase('vi')
        const x = line.left - boxRect.left + pad
        const y = line.top - boxRect.top + pad + ascent
        if (nativeSpacing || !letterSpacing) {
          ctx.fillText(str, x, y)
        } else {
          let cursor = x
          for (const ch of Array.from(str)) {
            ctx.fillText(ch, cursor, y)
            cursor += ctx.measureText(ch).width + letterSpacing
          }
        }
      }

      gl.bindTexture(gl.TEXTURE_2D, texture)
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true)
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true)
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, raster)
      backdrop = luminance(ink) < 0.5 ? 1 : 0
      textReady = true
      setReady(true)
      render((performance.now() - startTime) / 1000)
    }

    const loop = (now: number) => {
      raf = 0
      if (disposed) return
      const elapsed = (now - startTime) / 1000
      const delta = lastFrame ? Math.min(now - lastFrame, 50) : 16
      lastFrame = now
      if (textReady && introProgress < 1) introProgress = Math.min(1, introProgress + delta / INTRO_MS)

      const drift = Math.min(Math.max(optsRef.current.idleDrift, 0), 1)
      const engaged = pointer.activeTarget > 0
      const idleX = 0.5 + Math.sin(elapsed * 0.33) * (0.08 + drift * 0.2)
      const idleY = 0.5 + Math.cos(elapsed * 0.27) * (0.06 + drift * 0.2)
      const follow = 1 - Math.exp(-delta / (engaged ? 130 : 470))
      pointer.x += ((engaged ? pointer.tx : idleX) - pointer.x) * follow
      pointer.y += ((engaged ? pointer.ty : idleY) - pointer.y) * follow
      pointer.active += ((engaged ? 1 : drift) - pointer.active) * (1 - Math.exp(-delta / 270))

      for (let i = 0; i < MAX_CLICKS; i++) {
        if (clicks[i * 4 + 3] <= 0) continue
        clicks[i * 4 + 2] += delta / 1000
        if (clicks[i * 4 + 2] > RIPPLE_LIFE) clicks[i * 4 + 3] = 0
      }

      render(elapsed)
      raf = requestAnimationFrame(loop)
    }
    const start = () => {
      if (!raf && visible && pageVisible && !disposed) raf = requestAnimationFrame(loop)
    }
    const stop = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return
      const r = canvas.getBoundingClientRect()
      pointer.tx = (e.clientX - r.left) / r.width
      pointer.ty = 1 - (e.clientY - r.top) / r.height
      pointer.activeTarget = 1
    }
    const onPointerLeave = () => {
      pointer.activeTarget = 0
    }
    const onPointerDown = (e: PointerEvent) => {
      if (!optsRef.current.clickRipple) return
      const r = canvas.getBoundingClientRect()
      const i = clickSlot * 4
      clickSlot = (clickSlot + 1) % MAX_CLICKS
      clicks[i] = (e.clientX - r.left) / r.width
      clicks[i + 1] = 1 - (e.clientY - r.top) / r.height
      clicks[i + 2] = 0
      clicks[i + 3] = reduceMotion ? 0.35 : 1
    }
    const onVisibility = () => {
      pageVisible = !document.hidden
      if (pageVisible) start()
      else stop()
    }
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onMotion = (e: MediaQueryListEvent) => {
      reduceMotion = e.matches
      if (reduceMotion) introProgress = 1
    }
    const onLost = (e: Event) => {
      e.preventDefault()
      stop()
      disposed = true
      setReady(false) // hiện lại chữ DOM
    }

    const resizeObserver = new ResizeObserver(() => rasterize())
    resizeObserver.observe(box)
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      if (visible) start()
      else stop()
    })
    io.observe(box)
    canvas.addEventListener('pointermove', onPointerMove)
    canvas.addEventListener('pointerleave', onPointerLeave)
    canvas.addEventListener('pointerdown', onPointerDown)
    canvas.addEventListener('webglcontextlost', onLost)
    document.addEventListener('visibilitychange', onVisibility)
    motionQuery.addEventListener('change', onMotion)
    rasterize()
    start()

    return () => {
      disposed = true
      stop()
      resizeObserver.disconnect()
      io.disconnect()
      canvas.removeEventListener('pointermove', onPointerMove)
      canvas.removeEventListener('pointerleave', onPointerLeave)
      canvas.removeEventListener('pointerdown', onPointerDown)
      canvas.removeEventListener('webglcontextlost', onLost)
      document.removeEventListener('visibilitychange', onVisibility)
      motionQuery.removeEventListener('change', onMotion)
      gl.deleteTexture(texture)
      gl.deleteBuffer(posBuffer)
      gl.deleteBuffer(uvBuffer)
      gl.deleteVertexArray(vao)
      gl.deleteProgram(program)
      gl.getExtension('WEBGL_lose_context')?.loseContext()
      canvas.remove()
    }
  }, [text])

  return (
    <span ref={boxRef} className="relative block">
      {/* Chữ thật: định vị/xuống dòng cho canvas, dự phòng khi không có WebGL; trong suốt khi canvas đã vẽ */}
      <span ref={textRef} className={`block transition-[color] duration-500 ${ready ? 'text-transparent' : ''}`}>
        {text}
      </span>
    </span>
  )
}
