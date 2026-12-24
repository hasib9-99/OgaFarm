// The living maize field behind the hero.
// stage 0..5 ripens the crop and raises the sun; `driving` sends a truck along the horizon.
// The crop sways in the wind, leans away from the pointer and throws grain when tapped.
import { useEffect, useRef } from 'react'
import { useReducedMotion } from '../motion.jsx'

const ROWS = 13
const FAR = 6 // rows that live on the backdrop
const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t))
const rgb = (c) => `rgb(${c[0]} ${c[1]} ${c[2]})`
const clamp = (v) => Math.max(0, Math.min(1, v))

function leaf(ctx, x, y, dx, dy, w) {
  ctx.moveTo(x, y)
  ctx.quadraticCurveTo(x + dx * 0.45, y + dy - w, x + dx, y + dy * 0.25)
  ctx.quadraticCurveTo(x + dx * 0.4, y + dy + w * 1.3, x, y + w * 0.9)
}

export default function FieldScene({ stage, driving }) {
  const canvasRef = useRef(null)
  const target = useRef({ stage, driving })
  const redraw = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    target.current = { stage, driving }
    redraw.current?.()
  }, [stage, driving])

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas.parentElement
    const front = canvas.getContext('2d')
    // Sky, soil and far rows barely move, so they are redrawn only every few frames.
    const backdrop = document.createElement('canvas')
    const back = backdrop.getContext('2d')
    let ctx = front, frame = 0
    let W = 0, H = 0, raf = 0, visible = true, last = 0, age = 0
    let ripe = target.current.stage / 5
    let truck = -0.2
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, power: 0, on: false }
    let grains = []

    const drawBack = (time) => {
      ctx = back
      ctx.clearRect(0, 0, W, H)
      const small = W < 768
      const depth = small ? 230 : Math.min(330, H * 0.38)
      const hz = H - depth

      // sun
      const sx = W * (small ? 0.8 : 0.5), sy = hz + 30 - ripe * depth * 0.55
      ctx.fillStyle = 'rgb(247 194 60 / 0.25)'
      ctx.beginPath(); ctx.arc(sx, sy, small ? 66 : 112, 0, 7); ctx.fill()
      ctx.fillStyle = 'rgb(247 194 60)'
      ctx.beginPath(); ctx.arc(sx, sy, small ? 44 : 78, 0, 7); ctx.fill()

      // hills
      const hill = (color, base, amp, f, o) => {
        ctx.fillStyle = color
        ctx.beginPath(); ctx.moveTo(0, hz + 4)
        for (let x = 0; x <= W + 20; x += 20) ctx.lineTo(x, hz - base - Math.sin(x * f + o) * amp - Math.sin(x * f * 2.3 + o) * amp * 0.4)
        ctx.lineTo(W, hz + 4); ctx.fill()
      }
      hill('#a9cfae', 34, 16, 0.0042, 1)
      hill('#6fa87c', 16, 10, 0.0065, 3.4)

      // red soil and furrows
      const soil = ctx.createLinearGradient(0, hz, 0, H)
      soil.addColorStop(0, '#b9633f'); soil.addColorStop(1, '#7c3119')
      ctx.fillStyle = soil; ctx.fillRect(0, hz, W, depth)
      const gap = small ? 74 : 118
      const n = Math.ceil(W / 2 / (gap * 0.13)) + 1
      ctx.fillStyle = 'rgb(70 22 8 / 0.28)'
      ctx.beginPath()
      for (let k = -n; k <= n; k++) {
        ctx.moveTo(W / 2, hz)
        ctx.lineTo(W / 2 + (k + 0.36) * gap, H); ctx.lineTo(W / 2 + (k + 0.64) * gap, H)
      }
      ctx.fill()

      drawRows(time, 0, FAR)
    }

    const drawRows = (time, first, end) => {
      const small = W < 768
      const depth = small ? 230 : Math.min(330, H * 0.38)
      const hz = H - depth
      const gap = small ? 74 : 118
      // crop, far rows first
      for (let r = first; r < end; r++) {
        const s = 0.13 * Math.pow(1 / 0.13, r / (ROWS - 1))
        const y = hz + depth * s
        const g = reduced ? 1 : clamp((age - r * 0.09) / 1.3)
        const grown = 1 - Math.pow(1 - g, 3)
        const tall = (small ? 105 : 165) * s * grown * (0.8 + ripe * 0.2)
        if (tall < 1) continue
        const near = r / (ROWS - 1)
        const darkC = mix(mix([72, 132, 78], [18, 84, 46], near), [176, 132, 40], ripe * 0.55)
        const lightC = mix(mix([112, 166, 92], [70, 150, 70], near), [226, 180, 66], ripe * 0.6)
        const count = Math.ceil(W / 2 / (gap * s)) + 1
        const stems = new Path2D(), a = new Path2D(), b = new Path2D(), cobs = new Path2D()
        for (let k = -count; k <= count; k++) {
          const x = W / 2 + k * gap * s
          const h = tall * (0.88 + 0.12 * Math.sin(k * 12.9 + r * 7.1))
          let lean = Math.sin(time * 1.3 + x * 0.006 + r * 0.5) * h * 0.07
          const dx = x - pointer.x, dist = Math.hypot(dx, (y - h * 0.6 - pointer.y) * 0.8)
          if (dist < 190) lean += (dx < 0 ? -1 : 1) * Math.pow(1 - dist / 190, 1.5) * h * 0.75 * pointer.power
          const at = (t) => [x + lean * t * t, y - h * t]
          const w = h * 0.045
          const [topX, topY] = at(1)
          stems.moveTo(x, y); stems.quadraticCurveTo(x, y - h * 0.5, topX, topY)
          const levels = s < 0.3 ? [0.4, 0.68] : [0.24, 0.42, 0.6, 0.78]
          levels.forEach((t, i) => {
            const [lx, ly] = at(t)
            const len = h * (0.42 - t * 0.16)
            leaf(a, lx, ly, -len + lean * 0.2, -h * 0.17, w)
            leaf(b, lx, ly - h * 0.05, len + lean * 0.2, -h * (0.15 + (i % 2) * 0.04), w)
          })
          if (ripe > 0.08) {
            const [cx, cy] = at(0.55)
            const c = h * 0.075 * Math.min(1, ripe * 1.6)
            cobs.moveTo(cx + c * 2, cy); cobs.ellipse(cx + c * 0.9, cy - c * 0.8, c * 0.75, c * 1.9, 0.35, 0, 7)
          }
        }
        ctx.lineWidth = Math.max(0.8, 5.5 * s); ctx.strokeStyle = rgb(darkC); ctx.stroke(stems)
        ctx.fillStyle = rgb(darkC); ctx.fill(a)
        ctx.fillStyle = rgb(lightC); ctx.fill(b)
        ctx.fillStyle = '#f7c23c'; ctx.fill(cobs)
      }
    }

    const draw = (time) => {
      if (reduced || frame++ % 4 === 0) drawBack(time)
      ctx = front
      ctx.clearRect(0, 0, W, H)
      ctx.drawImage(backdrop, 0, 0, W, H)
      const small = W < 768
      const hz = H - (small ? 230 : Math.min(330, H * 0.38))

      // truck on the far road
      if (truck > -0.15 && truck < 1.15) {
        const x = truck * W, k = small ? 0.8 : 1.15
        ctx.save(); ctx.translate(x, hz - 1); ctx.scale(k, k)
        ctx.fillStyle = '#fff'; ctx.fillRect(-46, -27, 34, 21)
        ctx.fillStyle = '#9c4326'; ctx.beginPath(); ctx.roundRect(-10, -21, 18, 15, [2, 6, 2, 0]); ctx.fill()
        ctx.fillStyle = '#dcefe4'; ctx.fillRect(0, -18, 5, 6)
        ctx.fillStyle = '#16241b'
        for (const wx of [-38, -20, 0]) { ctx.beginPath(); ctx.arc(wx, -4, 4, 0, 7); ctx.fill() }
        ctx.restore()
      }

      drawRows(time, FAR, ROWS)

      ctx.fillStyle = '#ffd566'
      for (const p of grains) { ctx.beginPath(); ctx.ellipse(p.x, p.y, 5, 3.4, p.a, 0, 7); ctx.fill() }
    }

    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now
      age += dt
      ripe += (target.current.stage / 5 - ripe) * Math.min(1, dt * 1.8)
      if (target.current.driving) truck = truck > 1.15 ? -0.15 : truck + dt * 0.16
      else if (truck > -0.15) truck = truck > 1.15 ? -0.2 : truck + dt * 0.35
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 9)
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 9)
      pointer.power += ((pointer.on ? 1 : 0) - pointer.power) * Math.min(1, dt * 4)
      grains = grains.filter((p) => p.y < H + 10)
      for (const p of grains) { p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += dt * 6 }
      draw(now / 1000)
      raf = visible ? requestAnimationFrame(tick) : 0
    }
    const still = () => { ripe = target.current.stage / 5; truck = target.current.driving ? 0.3 : -0.2; draw(0) }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      W = host.clientWidth; H = host.clientHeight
      canvas.width = W * dpr; canvas.height = H * dpr
      backdrop.width = W * dpr; backdrop.height = H * dpr
      front.setTransform(dpr, 0, 0, dpr, 0, 0); back.setTransform(dpr, 0, 0, dpr, 0, 0)
      frame = 0
      if (reduced) still(); else draw(performance.now() / 1000)
    }
    const ro = new ResizeObserver(resize); ro.observe(host)
    resize()
    if (reduced) { redraw.current = still; return () => { ro.disconnect(); redraw.current = null } }

    const place = (e) => { const b = canvas.getBoundingClientRect(); pointer.tx = e.clientX - b.left; pointer.ty = e.clientY - b.top }
    const move = (e) => { place(e); if (!pointer.on) { pointer.x = pointer.tx; pointer.y = pointer.ty } pointer.on = true }
    const leave = () => { pointer.on = false }
    const tap = (e) => {
      if (e.target.closest('a,button')) return
      place(e)
      if (pointer.ty < H - 340) return
      for (let i = 0; i < 16; i++) grains.push({ x: pointer.tx, y: pointer.ty, vx: (Math.random() - 0.5) * 420, vy: -260 - Math.random() * 320, a: Math.random() * 6 })
      if (grains.length > 200) grains = grains.slice(-200)
    }
    host.addEventListener('pointermove', move)
    host.addEventListener('pointerleave', leave)
    host.addEventListener('pointerdown', tap)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) { last = performance.now(); raf = requestAnimationFrame(tick) }
    })
    io.observe(host)
    return () => {
      visible = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
      host.removeEventListener('pointermove', move)
      host.removeEventListener('pointerleave', leave)
      host.removeEventListener('pointerdown', tap)
    }
  }, [reduced])

  return <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />
}
