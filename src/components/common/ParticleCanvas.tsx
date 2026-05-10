// ========== 赛博朋克粒子背景 ==========

import { useEffect, useRef } from 'react'

interface Particle {
  x: number; y: number; vx: number; vy: number
  r: number; alpha: number; color: string
}

interface NodePoint {
  bx: number; by: number; x: number; y: number
  pulse: number; speed: number; amp: number
}

interface StreamLine {
  x: number; y: number; speed: number; len: number; alpha: number
}

export default function ParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    let W = 0, H = 0
    let frame = 0
    const particles: Particle[] = []
    const nodes: NodePoint[] = []
    const lines: StreamLine[] = []

    const CYAN = 'rgba(0,200,255,'
    const GREEN = 'rgba(0,255,157,'

    function resize() {
      W = canvas!.width = window.innerWidth
      H = canvas!.height = window.innerHeight
    }
    resize()
    window.addEventListener('resize', resize)

    // 浮游粒子
    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * W, y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.3,
        alpha: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.7 ? GREEN : CYAN,
      })
    }

    // 网格节点
    const cols = 8, rows = 5
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        nodes.push({
          bx: (c / (cols - 1)) * W, by: (r / (rows - 1)) * H,
          x: 0, y: 0,
          pulse: Math.random() * Math.PI * 2,
          speed: Math.random() * 0.008 + 0.004,
          amp: Math.random() * 20 + 8,
        })
      }
    }

    let mouse = { x: -9999, y: -9999 }
    const onMouse = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY }
    window.addEventListener('mousemove', onMouse)

    function draw() {
      ctx.clearRect(0, 0, W, H)
      frame++

      // 更新节点
      nodes.forEach(n => {
        n.pulse += n.speed
        n.x = n.bx + Math.sin(n.pulse) * n.amp
        n.y = n.by + Math.cos(n.pulse * 0.7) * n.amp
      })

      // 节点连线
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const a = nodes[i], b = nodes[j]
          const dx = a.x - b.x, dy = a.y - b.y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 260) {
            ctx.strokeStyle = `rgba(0,200,255,${(1 - dist / 260) * 0.06})`
            ctx.lineWidth = 0.5
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke()
          }
        }
      }

      // 绘制节点
      nodes.forEach(n => {
        const glow = (Math.sin(n.pulse * 2) + 1) * 0.5
        ctx.beginPath(); ctx.arc(n.x, n.y, 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(0,200,255,${0.1 + glow * 0.2})`; ctx.fill()
      })

      // 粒子更新 & 绘制
      particles.forEach(p => {
        p.x += p.vx; p.y += p.vy
        if (p.x < 0) p.x = W; if (p.x > W) p.x = 0
        if (p.y < 0) p.y = H; if (p.y > H) p.y = 0
        const dx = p.x - mouse.x, dy = p.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < 100) { const f = (100 - dist) / 100 * 0.5; p.x += (dx / dist) * f; p.y += (dy / dist) * f }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fillStyle = p.color + p.alpha + ')'; ctx.fill()
      })

      // 鼠标附近粒子连线
      particles.forEach((p, i) => {
        const dx = p.x - mouse.x, dy = p.y - mouse.y
        if (Math.sqrt(dx * dx + dy * dy) < 150) {
          particles.slice(i + 1).forEach(q => {
            const qx = q.x - mouse.x, qy = q.y - mouse.y
            if (Math.sqrt(qx * qx + qy * qy) < 150) {
              const d2 = Math.sqrt((p.x - q.x) ** 2 + (p.y - q.y) ** 2)
              if (d2 < 100) {
                ctx.strokeStyle = `rgba(0,200,255,${(1 - d2 / 100) * 0.15})`
                ctx.lineWidth = 0.5
                ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke()
              }
            }
          })
        }
      })

      // 数据流线
      if (frame % 120 === 0) {
        lines.push({ x: Math.random() * W, y: -20, speed: Math.random() * 3 + 1, len: Math.random() * 60 + 30, alpha: 0.3 })
      }
      for (let i = lines.length - 1; i >= 0; i--) {
        const l = lines[i]
        l.y += l.speed
        if (l.y > H + 100) { lines.splice(i, 1); continue }
        const grad = ctx.createLinearGradient(l.x, l.y - l.len, l.x, l.y)
        grad.addColorStop(0, 'rgba(0,200,255,0)'); grad.addColorStop(1, `rgba(0,200,255,${l.alpha})`)
        ctx.strokeStyle = grad; ctx.lineWidth = 1
        ctx.beginPath(); ctx.moveTo(l.x, l.y - l.len); ctx.lineTo(l.x, l.y); ctx.stroke()
      }

      requestAnimationFrame(draw)
    }
    draw()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', onMouse)
    }
  }, [])

  return <canvas ref={canvasRef} id="bg-canvas" />
}
