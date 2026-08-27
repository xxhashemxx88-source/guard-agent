"use client"

import { useId } from "react"

type SparklineProps = {
  data: number[]
  color: string
  threshold?: number
  height?: number
  className?: string
}

export function Sparkline({ data, color, threshold, height = 44, className }: SparklineProps) {
  const gradId = useId()
  const width = 120
  if (data.length < 2) {
    return <div style={{ height }} className={className} aria-hidden />
  }

  const min = Math.min(...data, threshold ?? Number.POSITIVE_INFINITY)
  const max = Math.max(...data, threshold ?? Number.NEGATIVE_INFINITY)
  const range = max - min || 1
  const pad = range * 0.12

  const x = (i: number) => (i / (data.length - 1)) * width
  const y = (v: number) => height - ((v - (min - pad)) / (range + pad * 2)) * height

  const line = data.map((v, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(" ")
  const area = `${line} L${width},${height} L0,${height} Z`
  const lastX = x(data.length - 1)
  const lastY = y(data[data.length - 1])

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width="100%"
      height={height}
      preserveAspectRatio="none"
      className={className}
      role="img"
      aria-label="sensor trend"
    >
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {threshold !== undefined && (
        <line
          x1="0"
          x2={width}
          y1={y(threshold)}
          y2={y(threshold)}
          stroke="var(--muted-foreground)"
          strokeWidth="1"
          strokeDasharray="3 3"
          opacity="0.5"
        />
      )}
      <path d={area} fill={`url(#${gradId})`} />
      <path d={line} fill="none" stroke={color} strokeWidth="1.75" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={lastX} cy={lastY} r="2.6" fill={color} />
      <circle cx={lastX} cy={lastY} r="5" fill={color} opacity="0.25" className="animate-pulse-ring" />
    </svg>
  )
}
