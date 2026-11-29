import { useEffect, useRef, useState } from 'react'
import { Monitor, Play, Radio, RotateCcw } from 'lucide-react'
import { Pill, Result } from '../components/ui'

const TIPOS = {
  spx: {
    nombre: 'Simplex (SPX)',
    corto: 'Una sola dirección',
    detalle:
      'Los datos viajan únicamente del equipo A al equipo B. El equipo B solo recibe y nunca responde.',
    rolA: 'Transmisor',
    rolB: 'Receptor',
  },
  hdx: {
    nombre: 'Half-Duplex (HDX)',
    corto: 'Ambas direcciones, por turnos',
    detalle:
      'Ambos equipos pueden transmitir, pero no al mismo tiempo: mientras uno envía, el otro espera su turno. También se conoce como transmisión alternada.',
    rolA: 'Emisor / receptor',
    rolB: 'Emisor / receptor',
  },
  fdx: {
    nombre: 'Full-Duplex (FDX)',
    corto: 'Ambas direcciones a la vez',
    detalle:
      'Los dos equipos transmiten y reciben de forma simultánea. Para lograrlo se usan canales separados para cada dirección.',
    rolA: 'Emisor / receptor',
    rolB: 'Emisor / receptor',
  },
}

export default function Sentidos() {
  const [tipo, setTipo] = useState('spx')
  const [running, setRunning] = useState(false)
  const [packets, setPackets] = useState([])
  const [log, setLog] = useState([])
  const counter = useRef(0)
  const nextId = useRef(0)
  const timers = useRef(new Set())

  useEffect(() => {
    const pending = timers.current
    return () => {
      pending.forEach(clearTimeout)
    }
  }, [])

  useEffect(() => {
    if (!running) return undefined

    let turno = 'ab'

    const tick = () => {
      counter.current += 1
      const bloque = counter.current
      const nuevos = []

      if (tipo === 'spx') {
        nuevos.push({ dir: 'ab', bloque })
      } else if (tipo === 'hdx') {
        nuevos.push({ dir: turno, bloque })
        turno = turno === 'ab' ? 'ba' : 'ab'
      } else {
        nuevos.push({ dir: 'ab', bloque })
        nuevos.push({ dir: 'ba', bloque })
      }

      const conId = nuevos.map((packet) => ({ ...packet, id: (nextId.current += 1) }))
      setPackets((prev) => [...prev, ...conId])
      setLog((prev) =>
        [
          ...prev,
          ...conId.map((packet) => ({
            id: packet.id,
            texto:
              packet.dir === 'ab'
                ? `Equipo A envía el bloque ${packet.bloque} al equipo B.`
                : `Equipo B envía el bloque ${packet.bloque} al equipo A.`,
          })),
        ].slice(-8),
      )

      conId.forEach((packet) => {
        const timer = setTimeout(() => {
          setPackets((prev) => prev.filter((item) => item.id !== packet.id))
          timers.current.delete(timer)
        }, 1500)
        timers.current.add(timer)
      })
    }

    tick()
    const interval = setInterval(tick, 1600)
    return () => clearInterval(interval)
  }, [running, tipo])

  const cambiarTipo = (id) => {
    setTipo(id)
    setRunning(false)
    setPackets([])
    setLog([])
    counter.current = 0
    timers.current.forEach(clearTimeout)
    timers.current.clear()
  }

  const reiniciar = () => {
    setRunning(false)
    setPackets([])
    setLog([])
    counter.current = 0
    timers.current.forEach(clearTimeout)
    timers.current.clear()
  }

  const actual = TIPOS[tipo]

  return (
    <div className="card">
      <div className="type-grid">
        {Object.entries(TIPOS).map(([id, item]) => (
          <button
            key={id}
            type="button"
            className={`type-btn ${tipo === id ? 'active' : ''}`}
            onClick={() => cambiarTipo(id)}
          >
            <strong>{item.nombre}</strong>
            <small>{item.corto}</small>
          </button>
        ))}
      </div>

      <div className="sim">
        <div className="sim-title">
          <span>Canal de comunicación</span>
          <Pill tone={running ? 'info' : ''}>
            {running ? 'Transmitiendo' : 'En espera'}
          </Pill>
        </div>

        <div className="devices">
          <div className="device">
            <span className="dev-icon">
              <Monitor size={16} />
            </span>
            <strong>Equipo A</strong>
            <small>{actual.rolA}</small>
          </div>

          <div className="channel" aria-label="Canal entre el equipo A y el equipo B">
            <div className="lane top">
              <span className="lane-line" />
              <span className="lane-label">A → B</span>
              {packets
                .filter((packet) => packet.dir === 'ab')
                .map((packet) => (
                  <span className="packet" key={packet.id}>
                    D{packet.bloque}
                  </span>
                ))}
            </div>

            <div className={`lane bottom ${tipo === 'spx' ? 'muted' : ''}`}>
              <span className="lane-line" />
              <span className="lane-label">{tipo === 'spx' ? 'sin retorno' : 'B → A'}</span>
              {packets
                .filter((packet) => packet.dir === 'ba')
                .map((packet) => (
                  <span className="packet rev" key={packet.id}>
                    D{packet.bloque}
                  </span>
                ))}
            </div>
          </div>

          <div className="device">
            <span className="dev-icon">
              <Radio size={16} />
            </span>
            <strong>Equipo B</strong>
            <small>{actual.rolB}</small>
          </div>
        </div>

        <div className="btn-row" style={{ marginTop: 12 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setRunning(true)}
            disabled={running}
          >
            <Play size={15} /> Iniciar demostración
          </button>
          <button type="button" className="btn" onClick={reiniciar}>
            <RotateCcw size={15} /> Reiniciar
          </button>
        </div>
      </div>

      <Result>
        <p>
          <strong>{actual.nombre}.</strong> {actual.detalle}
        </p>
        {log.length > 0 ? (
          <ul className="log">
            {log.map((item) => (
              <li key={item.id}>{item.texto}</li>
            ))}
          </ul>
        ) : (
          <p className="hint">
            Pulsa «Iniciar demostración» y observa cómo se mueven los bloques de datos.
          </p>
        )}
      </Result>
    </div>
  )
}
