import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { Note, Result } from '../components/ui'

const TIPOS = {
  monomodo: {
    nombre: 'Monomodo',
    nucleo: '8.3 – 10 µm',
    modos: 'Un solo modo de propagación',
    distancia: 'Hasta 400 km (con láser de alta intensidad)',
    fuente: 'Láser',
    detalle:
      'El núcleo es muy delgado y la luz viaja paralela al eje. Tiene menor dispersión modal y alcanza grandes distancias y altas tasas de transmisión.',
    corto: 'Un camino',
  },
  escalonado: {
    nombre: 'Multimodo de índice escalonado',
    nucleo: '50 – 62.5 µm',
    modos: 'Más de mil modos',
    distancia: 'Menos de 2 km',
    fuente: 'LED',
    detalle:
      'El núcleo tiene un índice de refracción constante. Los rayos rebotan en saltos y llegan en instantes distintos, lo que produce alta dispersión modal.',
    corto: 'Rebotes en zigzag',
  },
  gradual: {
    nombre: 'Multimodo de índice gradual',
    nucleo: '50 – 62.5 µm',
    modos: 'Varios modos',
    distancia: 'Distancias medias (menos de 2 km)',
    fuente: 'LED',
    detalle:
      'El índice de refracción cambia gradualmente dentro del núcleo. Los rayos se curvan y llegan más juntos, reduciendo la dispersión modal.',
    corto: 'Trayectoria curva',
  },
}

function trayectoria(tipo) {
  if (tipo === 'monomodo') return 'M 70 110 L 580 110'
  if (tipo === 'escalonado') {
    return 'M 70 110 L 110 84 L 190 136 L 270 84 L 350 136 L 430 84 L 510 136 L 580 90.5'
  }
  const puntos = []
  for (let x = 70; x <= 580; x += 6) {
    const y = 110 + 26 * Math.sin(((x - 70) / 90) * Math.PI * 2)
    puntos.push(`${x} ${y.toFixed(1)}`)
  }
  return `M ${puntos.join(' L ')}`
}

export default function Fibra() {
  const [tipo, setTipo] = useState('monomodo')
  const [animar, setAnimar] = useState(true)
  const actual = TIPOS[tipo]
  const esMonomodo = tipo === 'monomodo'

  return (
    <div className="card">
      <div className="type-grid">
        {Object.entries(TIPOS).map(([id, item]) => (
          <button
            key={id}
            type="button"
            className={`type-btn ${tipo === id ? 'active' : ''}`}
            onClick={() => setTipo(id)}
          >
            <strong>{item.nombre}</strong>
            <small>{item.corto}</small>
          </button>
        ))}
      </div>

      <div className="sim">
        <div className="sim-title">
          <span>Recorrido de la luz dentro de la fibra</span>
          <span className="pill info">{actual.fuente}</span>
        </div>

        <svg
          className="diagram"
          viewBox="0 0 640 220"
          role="img"
          aria-label={`Recorrido de la luz en una fibra ${actual.nombre}`}
        >
          <rect
            x="58"
            y="34"
            width="524"
            height="152"
            rx="10"
            fill="#eef1f4"
            stroke="#c9d2da"
            strokeWidth="2"
          />
          <rect x="64" y="44" width="512" height="132" fill="#e8eef4" stroke="#cdd8e2" />
          <rect
            x="64"
            y={esMonomodo ? 96 : 76}
            width="512"
            height={esMonomodo ? 28 : 68}
            fill="#f4f9fd"
            stroke="#bcd3e4"
          />

          <text x="320" y="60" textAnchor="middle" fontSize="10" fill="#7b8794">
            Revestimiento
          </text>
          <line
            x1="320"
            y1="158"
            x2="320"
            y2={esMonomodo ? 124 : 144}
            stroke="#9aa7b4"
            strokeWidth="1"
          />
          <text x="320" y="170" textAnchor="middle" fontSize="10" fill="#7b8794">
            Núcleo
          </text>

          <rect x="12" y="86" width="44" height="48" rx="6" fill="#fff" stroke="#c9d2da" />
          <text x="34" y="114" textAnchor="middle" fontSize="10" fill="#46525f">
            {actual.fuente}
          </text>

          <rect x="584" y="86" width="44" height="48" rx="6" fill="#fff" stroke="#c9d2da" />
          <text x="606" y="114" textAnchor="middle" fontSize="9" fill="#46525f">
            Detector
          </text>

          <path className={`ray ${animar ? 'animated' : ''}`} d={trayectoria(tipo)} />
        </svg>

        <div className="btn-row" style={{ marginTop: 10 }}>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => setAnimar((valor) => !valor)}
          >
            {animar ? <EyeOff size={14} /> : <Eye size={14} />}
            {animar ? 'Detener recorrido' : 'Animar recorrido'}
          </button>
          <span className="hint">
            {esMonomodo
              ? 'La luz viaja en línea recta por el eje de la fibra.'
              : 'La luz rebota o se curva dentro del núcleo por reflexión total interna.'}
          </span>
        </div>
      </div>

      <dl className="detail-list" style={{ marginTop: 14 }}>
        <div className="detail">
          <dt>Diámetro del núcleo</dt>
          <dd>{actual.nucleo}</dd>
        </div>
        <div className="detail">
          <dt>Modos de propagación</dt>
          <dd>{actual.modos}</dd>
        </div>
        <div className="detail">
          <dt>Distancia típica</dt>
          <dd>{actual.distancia}</dd>
        </div>
        <div className="detail">
          <dt>Fuente de luz</dt>
          <dd>{actual.fuente}</dd>
        </div>
      </dl>

      <Note>
        El núcleo tiene un índice de refracción mayor que el revestimiento. Cuando la luz
        incide con un ángulo mayor que el crítico, se refleja por completo y queda
        confinada dentro de la fibra.
      </Note>

      <Result>
        <p>
          <strong>{actual.nombre}:</strong> {actual.detalle}
        </p>
        <p className="hint">
          Observa la diferencia en la trayectoria: {actual.corto.toLowerCase()}.
        </p>
      </Result>
    </div>
  )
}
