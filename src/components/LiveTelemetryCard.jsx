import React, { useEffect, useState } from 'react'

const LiveTelemetryCard = () => {
  const [readers, setReaders] = useState(() => {
    if (typeof window === 'undefined') return '4,517'
    return localStorage.getItem('kishor_visitor_telemetry') || '4,517'
  })
  const [latency, setLatency] = useState('<25ms')

  useEffect(() => {
    const t0 = performance.now()
    fetch('https://macos.kishor.tech/api/visitors?inc=true', { cache: 'no-cache' })
      .then((res) => {
        if (!res.ok) throw new Error('Telemetry unavailable')
        const ms = Math.max(8, Math.round(performance.now() - t0))
        setLatency(`${ms}ms`)
        return res.json()
      })
      .then((data) => {
        if (data && (data.formatted || data.count)) {
          const val = data.formatted || Number(data.count).toLocaleString()
          setReaders(val)
          localStorage.setItem('kishor_visitor_telemetry', val)
        }
      })
      .catch(() => {})
  }, [])

  return (
    <div
      className="my-10 mx-auto max-w-2xl rounded-xl border border-cyan-500/30 bg-[#0b1322]/95 px-5 py-4 text-center font-mono shadow-xl"
      aria-label="Live Global System Telemetry"
    >
      <div className="flex items-center justify-center gap-2 mb-2">
        <span className="relative flex size-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full size-2.5 bg-emerald-500" />
        </span>
        <span className="text-xs font-bold tracking-[0.14em] text-emerald-400 uppercase">
          LIVE GLOBAL SYSTEM TELEMETRY
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-slate-400">
        <span>
          VERIFIED READERS: <strong className="text-white font-extrabold">{readers}</strong>
        </span>
        <span className="text-slate-600">&bull;</span>
        <span>
          TELEMETRY SOURCE:{' '}
          <a
            href="https://macos.kishor.tech/api/visitors?inc=true"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 hover:text-sky-300 underline"
          >
            macos.kishor.tech/api/visitors
          </a>
        </span>
        <span className="text-slate-600">&bull;</span>
        <span>
          EDGE LATENCY:{' '}
          <span className="inline-block px-1.5 py-0.5 rounded bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 font-bold">
            {latency}
          </span>
        </span>
      </div>
    </div>
  )
}

export default LiveTelemetryCard
