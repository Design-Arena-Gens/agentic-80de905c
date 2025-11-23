import { NextRequest, NextResponse } from 'next/server'
import sharp from 'sharp'
import { generateLogoSVG } from '@/lib/logo'

export const runtime = 'nodejs'

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const text = searchParams.get('text') ?? 'kotiba'
  const variant = (searchParams.get('variant') ?? 'wordmark') as any
  const primary = searchParams.get('primary') ?? '#4f46e5'
  const secondary = searchParams.get('secondary') ?? '#06b6d4'
  const dark = searchParams.get('dark') === '1'
  const format = (searchParams.get('format') ?? 'svg').toLowerCase()
  const width = toNum(searchParams.get('w'))
  const height = toNum(searchParams.get('h'))

  const { svg, width: w, height: h } = generateLogoSVG({
    text,
    variant,
    primary,
    secondary,
    darkBg: dark,
    width: width || undefined,
    height: height || undefined,
  })

  if (format === 'png') {
    try {
      const png = await sharp(Buffer.from(svg)).png({ compressionLevel: 9 }).toBuffer()
      return new NextResponse(png, {
        headers: {
          'Content-Type': 'image/png',
          'Cache-Control': 'public, max-age=31536000, immutable',
          'Content-Disposition': `inline; filename="${text}-${variant}.png"`,
        },
      })
    } catch (err) {
      return NextResponse.json({ error: 'Rasterization failed', details: String(err) }, { status: 500 })
    }
  }

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=31536000, immutable',
      'Content-Disposition': `inline; filename="${text}-${variant}.svg"`,
      'X-Size': `${w}x${h}`,
    },
  })
}

function toNum(v: string | null): number | null {
  if (!v) return null
  const n = Number(v)
  return Number.isFinite(n) ? n : null
}
