import { db } from '@/db'
import { ImageResponse } from 'next/og'

// Renders the finished phone case (case colour + cropped design + phone frame)
// as a PNG, so Stripe Checkout can show the actual product instead of the
// raw uploaded photo.

const CASE_COLORS: Record<string, string> = {
  black: '#18181b', // zinc-900
  blue: '#172554', // blue-950
  rose: '#4c0519', // rose-950
}

// phone-template-*.png is 896 x 1831
const WIDTH = 448
const HEIGHT = 916

export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  const configuration = await db.configuration.findUnique({
    where: { id: params.id },
  })

  if (!configuration) {
    return new Response('Not found', { status: 404 })
  }

  const design = configuration.croppedImageUrl ?? configuration.imageUrl
  const background = CASE_COLORS[configuration.color ?? 'black'] ?? '#18181b'
  const frame = new URL('/phone-template-white-edges.png', req.url).toString()

  return new ImageResponse(
    (
      <div
        style={{
          width: WIDTH,
          height: HEIGHT,
          display: 'flex',
          position: 'relative',
          background: 'transparent',
        }}>
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            background,
            borderRadius: 60,
            overflow: 'hidden',
          }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={design}
            width={WIDTH}
            height={HEIGHT}
            style={{ objectFit: 'cover' }}
            alt=''
          />
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={frame}
          width={WIDTH}
          height={HEIGHT}
          style={{ position: 'absolute', inset: 0 }}
          alt=''
        />
      </div>
    ),
    {
      width: WIDTH,
      height: HEIGHT,
      headers: { 'Cache-Control': 'public, max-age=86400, immutable' },
    }
  )
}
