'use client'

import { useEffect, useId, useState, type RefObject } from 'react'

import { cn } from '@/lib/utils'

export interface AnimatedBeamProps {
  className?: string
  containerRef: RefObject<HTMLElement | null>
  fromRef: RefObject<HTMLElement | null>
  toRef: RefObject<HTMLElement | null>
  curvature?: number
  reverse?: boolean
  pathColor?: string
  pathWidth?: number
  pathOpacity?: number
  gradientStartColor?: string
  gradientStopColor?: string
  delay?: number
  duration?: number
  repeat?: number
  repeatDelay?: number
  startXOffset?: number
  startYOffset?: number
  endXOffset?: number
  endYOffset?: number
  animate?: boolean
}

export function AnimatedBeam({
  className,
  containerRef,
  fromRef,
  toRef,
  curvature = 0,
  reverse = false,
  duration = 5,
  delay = 0,
  pathColor = 'var(--color-rule)',
  pathWidth = 2,
  pathOpacity = 0.25,
  gradientStartColor = 'oklch(52% 0.16 240)',
  gradientStopColor = 'oklch(45% 0.17 240)',
  repeat = Infinity,
  repeatDelay = 0,
  startXOffset = 0,
  startYOffset = 0,
  endXOffset = 0,
  endYOffset = 0,
  animate = true,
}: AnimatedBeamProps) {
  const id = useId()
  const [pathD, setPathD] = useState('')
  const [svgDimensions, setSvgDimensions] = useState({ width: 0, height: 0 })

  const gradientCoordinates = reverse
    ? {
        x1: ['90%', '-10%'],
        x2: ['100%', '0%'],
        y1: ['0%', '0%'],
        y2: ['0%', '0%'],
      }
    : {
        x1: ['10%', '110%'],
        x2: ['0%', '100%'],
        y1: ['0%', '0%'],
        y2: ['0%', '0%'],
      }

  // One sweep lasts `duration`; `repeatDelay` is a hold at the end position.
  const cycle = duration + repeatDelay
  const sweepEnd = cycle > 0 ? duration / cycle : 1
  const timing: BeamTiming = {
    begin: `${delay}s`,
    dur: `${cycle}s`,
    repeatCount: Number.isFinite(repeat) ? String(repeat + 1) : 'indefinite',
    keyTimes: repeatDelay > 0 ? `0;${sweepEnd};1` : '0;1',
  }

  useEffect(() => {
    const updatePath = () => {
      if (containerRef.current && fromRef.current && toRef.current) {
        const containerRect = containerRef.current.getBoundingClientRect()
        const rectA = fromRef.current.getBoundingClientRect()
        const rectB = toRef.current.getBoundingClientRect()

        const svgWidth = containerRect.width
        const svgHeight = containerRect.height
        setSvgDimensions({ width: svgWidth, height: svgHeight })

        const startX =
          rectA.left - containerRect.left + rectA.width / 2 + startXOffset
        const startY =
          rectA.top - containerRect.top + rectA.height / 2 + startYOffset
        const endX =
          rectB.left - containerRect.left + rectB.width / 2 + endXOffset
        const endY =
          rectB.top - containerRect.top + rectB.height / 2 + endYOffset

        const controlY = startY - curvature
        const d = `M ${startX},${startY} Q ${(startX + endX) / 2},${controlY} ${endX},${endY}`
        setPathD(d)
      }
    }

    const resizeObserver = new ResizeObserver(updatePath)

    if (containerRef.current) {
      resizeObserver.observe(containerRef.current)
    }

    updatePath()

    return () => {
      resizeObserver.disconnect()
    }
  }, [
    containerRef,
    fromRef,
    toRef,
    curvature,
    startXOffset,
    startYOffset,
    endXOffset,
    endYOffset,
  ])

  if (svgDimensions.width === 0 || svgDimensions.height === 0 || !pathD) {
    return null
  }

  return (
    <svg
      fill='none'
      width={svgDimensions.width}
      height={svgDimensions.height}
      xmlns='http://www.w3.org/2000/svg'
      className={cn(
        'pointer-events-none absolute top-0 left-0 transform-gpu',
        className,
      )}
      viewBox={`0 0 ${svgDimensions.width} ${svgDimensions.height}`}
      aria-hidden>
      <path
        d={pathD}
        stroke={pathColor}
        strokeWidth={pathWidth}
        strokeOpacity={pathOpacity}
        strokeLinecap='round'
      />
      {animate ? (
        <path
          d={pathD}
          strokeWidth={pathWidth}
          stroke={`url(#${id})`}
          strokeOpacity='1'
          strokeLinecap='round'
        />
      ) : null}
      <defs>
        {/* Native SVG (SMIL) animation: no animation library on the client. */}
        <linearGradient
          id={id}
          gradientUnits='userSpaceOnUse'
          x1='0%'
          x2='0%'
          y1='0%'
          y2='0%'>
          {animate ? (
            <>
              <BeamSweep attribute='x1' values={gradientCoordinates.x1} timing={timing} />
              <BeamSweep attribute='x2' values={gradientCoordinates.x2} timing={timing} />
            </>
          ) : null}
          <stop stopColor={gradientStartColor} stopOpacity='0' />
          <stop stopColor={gradientStartColor} />
          <stop offset='32.5%' stopColor={gradientStopColor} />
          <stop offset='100%' stopColor={gradientStopColor} stopOpacity='0' />
        </linearGradient>
      </defs>
    </svg>
  )
}

type BeamTiming = {
  begin: string
  dur: string
  repeatCount: string
  keyTimes: string
}

// Same curve as the previous motion easing: cubic-bezier(0.16, 1, 0.3, 1).
const EASE_SPLINE = '0.16 1 0.3 1'

function BeamSweep({
  attribute,
  values,
  timing,
}: {
  attribute: 'x1' | 'x2'
  values: string[]
  timing: BeamTiming
}) {
  const [from, to] = values
  const hold = timing.keyTimes.split(';').length === 3
  return (
    <animate
      attributeName={attribute}
      values={hold ? `${from};${to};${to}` : `${from};${to}`}
      keyTimes={timing.keyTimes}
      calcMode='spline'
      keySplines={hold ? `${EASE_SPLINE};0 0 1 1` : EASE_SPLINE}
      begin={timing.begin}
      dur={timing.dur}
      repeatCount={timing.repeatCount}
    />
  )
}
