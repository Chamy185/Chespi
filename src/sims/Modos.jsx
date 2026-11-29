import { useState } from 'react'
import { Play, RotateCcw } from 'lucide-react'
import { Result } from '../components/ui'

const BITS = '10110101'

export default function Modos() {
  const [playing, setPlaying] = useState(false)
  const [runId, setRunId] = useState(0)

  const iniciar = () => {
    setRunId((id) => id + 1)
    setPlaying(true)
  }

  const reiniciar = () => {
    setPlaying(false)
    setRunId((id) => id + 1)
  }

  return (
    <div className="card">
      <div className="kv">
        <span>
          Secuencia de ejemplo: <strong className="mono">{BITS}</strong>
        </span>
        <span className="hint">8 bits = 1 byte</span>
      </div>

      <div className="sim-grid">
        <div className="sim">
          <div className="sim-title">
            <span>Transmisión en serie</span>
            <span className="pill info">1 canal</span>
          </div>
          <div className="track" key={`serie-${runId}`}>
            <span className="track-line" />
            {playing &&
              [...BITS].map((bit, index) => (
                <span
                  className="moving-bit"
                  key={index}
                  style={{ animationDelay: `${index * 0.42}s` }}
                >
                  {bit}
                </span>
              ))}
          </div>
          <p className="hint">
            Los bits salen uno después de otro por el mismo canal. Para enviar 8 bits se
            necesitan 8 tiempos de bit.
          </p>
        </div>

        <div className="sim">
          <div className="sim-title">
            <span>Transmisión en paralelo</span>
            <span className="pill info">8 canales</span>
          </div>
          <div className="wires" key={`paralelo-${runId}`}>
            {[...BITS].map((bit, index) => (
              <div className="wire" key={index}>
                <span className="wire-label">L{index + 1}</span>
                <div className="wire-track">
                  {playing && <span className="moving-bit">{bit}</span>}
                </div>
              </div>
            ))}
          </div>
          <p className="hint">
            Cada bit viaja por su propia línea al mismo tiempo. Los 8 bits se envían en un
            solo tiempo de bit.
          </p>
        </div>
      </div>

      <div className="btn-row" style={{ marginTop: 14 }}>
        <button type="button" className="btn btn-primary" onClick={iniciar}>
          <Play size={15} /> Iniciar comparación
        </button>
        <button type="button" className="btn" onClick={reiniciar}>
          <RotateCcw size={15} /> Reiniciar
        </button>
      </div>

      <div className="table-wrap" style={{ marginTop: 14 }}>
        <table className="matrix compare">
          <thead>
            <tr>
              <th className="row-label">Aspecto</th>
              <th>Serie</th>
              <th>Paralelo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="row-label">Canales necesarios</td>
              <td>1</td>
              <td>8 (uno por bit)</td>
            </tr>
            <tr>
              <td className="row-label">Tiempo para 8 bits</td>
              <td>8 tiempos de bit</td>
              <td>1 tiempo de bit</td>
            </tr>
            <tr>
              <td className="row-label">Costo y complejidad</td>
              <td>Bajo</td>
              <td>Alto</td>
            </tr>
            <tr>
              <td className="row-label">Distancia recomendada</td>
              <td>Larga</td>
              <td>Corta</td>
            </tr>
          </tbody>
        </table>
      </div>

      <Result>
        {playing ? (
          <p>
            La secuencia <span className="mono">{BITS}</span> se envió por un solo canal en
            serie (bit por bit) y por ocho canales en paralelo (todos a la vez). El modo
            paralelo es más rápido, pero requiere más líneas y solo es práctico en
            distancias cortas.
          </p>
        ) : (
          <p className="hint">
            Pulsa «Iniciar comparación» para ver los dos modos al mismo tiempo.
          </p>
        )}
      </Result>
    </div>
  )
}
