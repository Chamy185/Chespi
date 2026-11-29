import { useState } from 'react'
import { Cable } from 'lucide-react'
import { Note, Result } from '../components/ui'

const TIPOS = {
  utp: {
    nombre: 'UTP',
    largo: 'Par trenzado sin blindaje',
    blindaje: 'Ninguno',
    impedancia: '100 Ω',
    uso: 'Redes locales (Ethernet) y telefonía.',
    ventaja: 'Bajo costo, flexible y fácil de instalar.',
    desventaja: 'Más sensible a interferencias y limitado en distancia sin regenerar la señal.',
    detalle:
      'Cuatro pares de cobre sin protección adicional. Es el cable más utilizado en redes de área local.',
  },
  stp: {
    nombre: 'STP',
    largo: 'Par trenzado blindado',
    blindaje: 'Blindaje individual en cada par',
    impedancia: '150 Ω',
    uso: 'Ethernet y Token Ring en entornos con interferencias.',
    ventaja: 'Mayor inmunidad a las interferencias que el UTP.',
    desventaja: 'Más caro y menos flexible que la versión sin blindaje.',
    detalle:
      'Cada par de conductores está rodeado por su propia protección metálica, lo que reduce el acoplamiento entre pares.',
  },
  ftp: {
    nombre: 'FTP',
    largo: 'Par trenzado con blindaje global',
    blindaje: 'Pantalla conductora global (foil)',
    impedancia: '120 Ω',
    uso: 'Redes locales con interferencias moderadas.',
    ventaja: 'Mejora la protección frente a interferencias sin blindar cada par.',
    desventaja: 'Requiere conexión a tierra adecuada de la pantalla.',
    detalle:
      'Los cuatro pares comparten una pantalla conductora global en forma de lámina. Es más ligero que un blindaje por par.',
  },
  fstp: {
    nombre: 'FSTP',
    largo: 'Par trenzado totalmente blindado y apantallado',
    blindaje: 'Blindaje por par + malla global',
    impedancia: '100 – 150 Ω según la categoría',
    uso: 'Entornos industriales y enlaces de alta velocidad.',
    ventaja: 'Máxima protección contra interferencias electromagnéticas.',
    desventaja: 'El más costoso y rígido de los cuatro tipos.',
    detalle:
      'Combina el blindaje individual de cada par con una malla o pantalla global: una mezcla de las protecciones de FTP y STP.',
  },
}

const PARES = [
  { x: 102, y: 74, c1: '#3f6f9f', c2: '#a8c6e0' },
  { x: 158, y: 74, c1: '#b4763f', c2: '#e8c9aa' },
  { x: 102, y: 126, c1: '#4f8a63', c2: '#b7d8c3' },
  { x: 158, y: 126, c1: '#7d5c3f', c2: '#d8c4ae' },
]

function CorteCable({ tipo }) {
  const porPar = tipo === 'stp' || tipo === 'fstp'
  const global = tipo === 'ftp' || tipo === 'fstp'

  return (
    <svg
      className="diagram"
      viewBox="0 0 260 200"
      role="img"
      aria-label={`Corte transversal del cable ${TIPOS[tipo].nombre}`}
    >
      <circle cx="130" cy="100" r="86" fill="#eef1f4" stroke="#c9d2da" strokeWidth="2" />
      {global && (
        <circle
          cx="130"
          cy="100"
          r="76"
          fill="none"
          stroke="#8fa0b0"
          strokeWidth="3"
          strokeDasharray="6 4"
        />
      )}
      <circle cx="130" cy="100" r="68" fill="#fff" stroke="#dde3e8" />

      {PARES.map((par, index) => (
        <g key={index}>
          {porPar && (
            <circle
              cx={par.x}
              cy={par.y}
              r="24"
              fill="#f8fafc"
              stroke="#9aa7b4"
              strokeWidth="2"
              strokeDasharray="5 3"
            />
          )}
          <circle cx={par.x - 7} cy={par.y - 6} r="8" fill={par.c1} />
          <circle cx={par.x + 7} cy={par.y + 6} r="8" fill={par.c2} />
        </g>
      ))}

      <text x="130" y="196" textAnchor="middle" fontSize="9" fill="#7b8794">
        4 pares · 8 conductores
      </text>
    </svg>
  )
}

function onda(desfase) {
  const puntos = []
  for (let x = 20; x <= 280; x += 6) {
    const y = 55 + 24 * Math.sin(((x - 20) / 80) * Math.PI * 2 + desfase)
    puntos.push(`${x} ${y.toFixed(1)}`)
  }
  return `M ${puntos.join(' L ')}`
}

export default function ParTrenzado() {
  const [tipo, setTipo] = useState('utp')
  const actual = TIPOS[tipo]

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
            <small>{item.largo}</small>
          </button>
        ))}
      </div>

      <div className="sim-grid">
        <div className="sim">
          <div className="sim-title">
            <span>Estructura del cable</span>
            <span className="pill info">{actual.nombre}</span>
          </div>
          <CorteCable tipo={tipo} />
          <p className="hint">
            {actual.blindaje === 'Ninguno'
              ? 'Sin capa de protección: solo el aislamiento de cada conductor y la cubierta exterior.'
              : `Protección: ${actual.blindaje.toLowerCase()}.`}
          </p>
        </div>

        <div className="sim">
          <div className="sim-title">
            <span>¿Por qué se trenzan los pares?</span>
            <Cable size={15} />
          </div>
          <svg
            className="diagram"
            viewBox="0 0 300 110"
            role="img"
            aria-label="Dos conductores trenzados en forma helicoidal"
          >
            <path d={onda(0)} fill="none" stroke="#3f6f9f" strokeWidth="3" />
            <path d={onda(Math.PI)} fill="none" stroke="#b4763f" strokeWidth="3" />
          </svg>
          <p className="hint">
            Dos cables paralelos se comportan como una antena. Al trenzarlos, las
            interferencias afectan a ambos conductores por igual y se cancelan en el
            receptor.
          </p>
        </div>
      </div>

      <dl className="detail-list" style={{ marginTop: 14 }}>
        <div className="detail">
          <dt>Blindaje</dt>
          <dd>{actual.blindaje}</dd>
        </div>
        <div className="detail">
          <dt>Impedancia</dt>
          <dd>{actual.impedancia}</dd>
        </div>
        <div className="detail">
          <dt>Uso principal</dt>
          <dd>{actual.uso}</dd>
        </div>
        <div className="detail">
          <dt>Ventaja</dt>
          <dd>{actual.ventaja}</dd>
        </div>
        <div className="detail">
          <dt>Desventaja</dt>
          <dd>{actual.desventaja}</dd>
        </div>
      </dl>

      <Note>
        Las categorías del par trenzado (Cat 5e, Cat 6, Cat 6a, Cat 7 y Cat 8) definen el
        ancho de banda y la velocidad que soporta el cable. Cuanto mayor es la categoría,
        más estricto es el blindaje y la instalación.
      </Note>

      <Result>
        <p>
          <strong>{actual.nombre}:</strong> {actual.detalle}
        </p>
        <p className="hint">
          Comparado con los demás, su diferencia principal está en el tipo de protección:{' '}
          {actual.blindaje.toLowerCase()}.
        </p>
      </Result>
    </div>
  )
}
