"use client"

import { useEffect, useRef } from "react"

export default function DigitalGrain() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)

    let animationId: number
    let scrollY = 0
    let mouseX = window.innerWidth / 2
    let mouseY = window.innerHeight / 2
    let time = 0

    const handleScroll = () => {
      scrollY = window.scrollY
    }

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
    }

    window.addEventListener("scroll", handleScroll)
    window.addEventListener("mousemove", handleMouseMove)

    const animate = () => {
      time += 0.016
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Subtle background grid
      ctx.strokeStyle = `rgba(99, 102, 241, 0.08)`
      ctx.lineWidth = 0.5
      const gridSize = 60

      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }

      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(canvas.width, y)
        ctx.stroke()
      }

      // Data stream lines - flowing from top to bottom
      ctx.strokeStyle = `rgba(99, 102, 241, 0.15)`
      ctx.lineWidth = 1
      const streamCount = 5
      const streamSpacing = canvas.width / (streamCount + 1)

      for (let i = 1; i <= streamCount; i++) {
        const x = streamSpacing * i
        const offset = (time * 80 + scrollY * 0.5) % canvas.height

        ctx.beginPath()
        ctx.moveTo(x, offset - 200)
        ctx.lineTo(x, offset)
        ctx.stroke()

        // Glow effect at stream head
        const gradient = ctx.createLinearGradient(x, offset - 100, x, offset)
        gradient.addColorStop(0, `rgba(99, 102, 241, 0)`)
        gradient.addColorStop(1, `rgba(99, 102, 241, 0.3)`)
        ctx.strokeStyle = gradient
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(x, offset - 100)
        ctx.lineTo(x, offset)
        ctx.stroke()
      }

      // Geometric nodes at intersections
      ctx.fillStyle = `rgba(99, 102, 241, 0.25)`
      for (let x = gridSize; x < canvas.width; x += gridSize * 2) {
        for (let y = gridSize; y < canvas.height; y += gridSize * 2) {
          const distance = Math.hypot(mouseX - x, mouseY - y)
          const influence = Math.max(0, 1 - distance / 300)
          const size = 2 + influence * 3

          ctx.beginPath()
          ctx.arc(x, y, size, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // Connecting lines between nearby nodes
      ctx.strokeStyle = `rgba(99, 102, 241, 0.1)`
      ctx.lineWidth = 0.5
      for (let x = gridSize; x < canvas.width; x += gridSize * 2) {
        for (let y = gridSize; y < canvas.height; y += gridSize * 2) {
          const nextX = x + gridSize * 2
          const nextY = y + gridSize * 2

          if (nextX < canvas.width) {
            ctx.beginPath()
            ctx.moveTo(x, y)
            ctx.lineTo(nextX, y)
            ctx.stroke()
          }

          if (nextY < canvas.height) {
            ctx.beginPath()
            ctx.moveTo(x, y)
            ctx.lineTo(x, nextY)
            ctx.stroke()
          }
        }
      }

      // Subtle floating particles
      ctx.fillStyle = `rgba(255, 255, 255, 0.08)`
      const particleCount = 40
      for (let i = 0; i < particleCount; i++) {
        const x =
          (Math.sin(time * 0.2 + i * 0.5) * canvas.width * 0.4 + canvas.width * 0.5 + scrollY * 0.1) % canvas.width
        const y =
          (Math.cos(time * 0.15 + i * 0.3) * canvas.height * 0.4 + canvas.height * 0.5 + scrollY * 0.2) % canvas.height
        const size = Math.sin(time * 0.5 + i) * 0.5 + 1

        ctx.fillRect(x, y, size, size)
      }

      // Cursor influence - subtle glow
      const cursorDistance = 150
      const gradient = ctx.createRadialGradient(mouseX, mouseY, 0, mouseX, mouseY, cursorDistance)
      gradient.addColorStop(0, `rgba(99, 102, 241, 0.1)`)
      gradient.addColorStop(1, `rgba(99, 102, 241, 0)`)
      ctx.fillStyle = gradient
      ctx.fillRect(mouseX - cursorDistance, mouseY - cursorDistance, cursorDistance * 2, cursorDistance * 2)

      animationId = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener("resize", resizeCanvas)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-10 opacity-40"
      style={{ mixBlendMode: "screen" }}
    />
  )
}
