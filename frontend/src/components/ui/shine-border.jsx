import * as React from "react"
import { cn } from "@/lib/utils"

export function ShineBorder({
  borderWidth = 1,
  duration = 6,
  shineColor = [
    "#00FFFF",
    "#0066FF",
    "#7C00FF",
    "#FF00FF",
    "#FF0055",
    "#FF6600",
    "#FFE600",
  ],
  className,
  style,
  ...props
}) {
  const colors = Array.isArray(shineColor)
    ? shineColor
    : [shineColor]

  const id = React.useId().replace(/:/g, "")

  const path = `
    M 2 2
    H 98
    V 98
    H 2
    Z
  `

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 size-full",
        className
      )}
      style={style}
      {...props}
    >
      <svg
        className="absolute inset-0 size-full overflow-visible"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id={`${id}-gradient`}
            gradientUnits="userSpaceOnUse"
            x1="0"
            y1="0"
            x2="100"
            y2="0"
          >
            {colors.map((color, index) => (
              <stop
                key={index}
                offset={`${(index / (colors.length - 1)) * 100}%`}
                stopColor={color}
              />
            ))}
          </linearGradient>

          <filter
            id={`${id}-glow`}
            x="-100%"
            y="-100%"
            width="300%"
            height="300%"
          >
            <feGaussianBlur
              stdDeviation="1.6"
              result="blur"
            />

            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d={path}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.08"
          strokeWidth={borderWidth}
          vectorEffect="non-scaling-stroke"
        />

        <path
          d={path}
          fill="none"
          stroke={`url(#${id}-gradient)`}
          strokeWidth={borderWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="40 60"
         vectorEffect="non-scaling-stroke"
          pathLength="100"
          filter={`url(#${id}-glow)`}
          style={{
            animation: `${id}-snake ${duration}s  ease-in-out  infinite`,
          }}
        />
      </svg>

      <style>
        {`
          @keyframes ${id}-snake {
            from {
              stroke-dashoffset: 0;
            }

            to {
              stroke-dashoffset: -100;
            }
          }
        `}
      </style>
    </div>
  )
}