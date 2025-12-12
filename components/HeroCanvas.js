import { useRef, useEffect } from 'react'

export default function HeroCanvas({ width = 220, height = 220 }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf
    const particles = []
    const num = 28
    const pos = { x: width / 2, y: height / 2 }

    function rand(min, max) { return Math.random() * (max - min) + min }

    for (let i = 0; i < num; i++) {
      particles.push({
        x: rand(0, width),
        y: rand(0, height),
        vx: rand(-0.3, 0.3),
        vy: rand(-0.3, 0.3),
        r: rand(3, 8),
        hue: Math.floor(rand(240, 330))
      })
    }

    function onMove(e) {
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      pos.x = x
      pos.y = y
    }

    window.addEventListener('mousemove', onMove)

    function draw() {
      ctx.clearRect(0, 0, width, height)
      // subtle radial background
      const g = ctx.createLinearGradient(0, 0, width, height)
      g.addColorStop(0, 'rgba(124,92,255,0.08)')
      g.addColorStop(1, 'rgba(255,122,182,0.06)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, width, height)

      for (const p of particles) {
        // move towards center + slight random
        const dx = pos.x - p.x
        const dy = pos.y - p.y
        p.vx += dx * 0.0006 + rand(-0.02, 0.02)
        p.vy += dy * 0.0006 + rand(-0.02, 0.02)
        p.vx *= 0.98
        p.vy *= 0.98
        p.x += p.vx
        p.y += p.vy

        // wrap
        if (p.x < -10) p.x = width + 10
        if (p.x > width + 10) p.x = -10
        if (p.y < -10) p.y = height + 10
        if (p.y > height + 10) p.y = -10

        ctx.beginPath()
        ctx.fillStyle = `hsl(${p.hue} 80% 65%)`
        ctx.globalAlpha = 0.95
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      raf = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [width, height])

  return (
    <canvas ref={ref} width={width} height={height} style={{width: '100%', height: 'auto', borderRadius: 16, display: 'block'}} />
  )
}
