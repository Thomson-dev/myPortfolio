import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Thomson Onyedikachi — Backend & Cloud Engineer'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

// Link preview card shown when the portfolio is shared (LinkedIn, WhatsApp, X…)
export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '80px',
          background: 'linear-gradient(135deg, #000000 0%, #0b1a33 100%)',
          color: '#ffffff',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 30, color: '#0A84FF', fontWeight: 600, marginBottom: 24 }}>
          Portfolio
        </div>
        <div style={{ fontSize: 84, fontWeight: 700, letterSpacing: '-2px', lineHeight: 1.05 }}>
          Thomson Onyedikachi
        </div>
        <div style={{ fontSize: 40, color: '#d1d1d6', marginTop: 24 }}>
          Backend & Cloud Engineer · CS @ UNILAG
        </div>
        <div style={{ display: 'flex', gap: 16, marginTop: 48 }}>
          {['Spring Boot', '.NET', 'PostgreSQL', 'AWS', 'Flutter'].map(t => (
            <div
              key={t}
              style={{
                fontSize: 26,
                padding: '10px 24px',
                borderRadius: 999,
                background: 'rgba(10, 132, 255, 0.18)',
                color: '#4da3ff',
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  )
}
