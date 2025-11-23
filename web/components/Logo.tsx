"use client"

import React from 'react'

export type LogoVariant = 'wordmark' | 'monogram' | 'emblem'

export interface LogoProps {
  text?: string
  variant?: LogoVariant
  primary?: string
  secondary?: string
  darkBg?: boolean
}

export function Logo({
  text = 'kotiba',
  variant = 'wordmark',
  primary = '#4f46e5',
  secondary = '#06b6d4',
  darkBg = false,
}: LogoProps) {
  if (variant === 'monogram') {
    return (
      <svg width={160} height={160} viewBox="0 0 160 160" role="img" aria-label={`${text} logo monogram`}>
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={primary} />
            <stop offset="100%" stopColor={secondary} />
          </linearGradient>
          <filter id="s" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" floodOpacity={darkBg ? 0.4 : 0.12} />
          </filter>
        </defs>
        <rect rx="28" ry="28" width="160" height="160" fill={darkBg ? '#0b1020' : '#ffffff'} />
        <g filter="url(#s)">
          <path fill="url(#g)" d="M48 118V42h18v28l18-28h20L96 64l28 54H103l-17-34-20 34z" />
        </g>
      </svg>
    )
  }

  if (variant === 'emblem') {
    return (
      <svg width={320} height={120} viewBox="0 0 320 120" role="img" aria-label={`${text} logo emblem`}>
        <defs>
          <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={primary} />
            <stop offset="100%" stopColor={secondary} />
          </linearGradient>
        </defs>
        <rect width="320" height="120" rx="18" fill={darkBg ? '#0b1020' : '#ffffff'} />
        <g transform="translate(14,14)">
          <rect width="92" height="92" rx="20" fill="url(#g2)" />
          <path d="M24 70V22h12v16l10-16h14l-11 14 17 34h-13l-10-20-11 20z" fill="#fff" transform="translate(14,8)" />
        </g>
        <text x="120" y="72" fontFamily="Sora, ui-sans-serif, system-ui" fontWeight={700} fontSize="44" fill={darkBg ? '#ffffff' : '#0b1020'}>
          {text}
        </text>
      </svg>
    )
  }

  return (
    <svg width={560} height={140} viewBox="0 0 560 140" role="img" aria-label={`${text} logo wordmark`}>
      <defs>
        <linearGradient id="g3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={primary} />
          <stop offset="100%" stopColor={secondary} />
        </linearGradient>
      </defs>
      <rect width="560" height="140" rx="12" fill={darkBg ? '#0b1020' : '#ffffff'} />
      <text x="24" y="92" fontFamily="Sora, ui-sans-serif, system-ui" fontWeight={800} fontSize="72" letterSpacing="1.5" fill="url(#g3)">
        {text}
      </text>
    </svg>
  )
}
