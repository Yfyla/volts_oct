"use client"

import type React from "react"

import { useScrollColor } from "@/hooks/use-scroll-color"
import { useEffect, useState } from "react"

interface ScrollBackgroundProps {
  children: React.ReactNode
  sectionIndex: number
  colors: string[]
}

export default function ScrollBackground({ children, sectionIndex, colors }: ScrollBackgroundProps) {
  const scrollPosition = useScrollColor()
  const [currentColor, setCurrentColor] = useState(colors && colors.length > 0 ? colors[0] : "#0f172a")

  useEffect(() => {
    if (!colors || colors.length === 0) return

    const sectionHeight = window.innerHeight
    const triggerPoint = sectionIndex * sectionHeight

    if (scrollPosition >= triggerPoint) {
      setCurrentColor(colors[sectionIndex % colors.length])
    }
  }, [scrollPosition, sectionIndex, colors])

  return (
    <div
      className="transition-colors duration-700 ease-out"
      style={{
        backgroundColor: currentColor,
      }}
    >
      {children}
    </div>
  )
}
