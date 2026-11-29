import { useEffect, useState } from 'react'
import { Pause, Play, RotateCcw } from 'lucide-react'
import { Pill, Result } from '../components/ui'

const CHARS = [
  { etiqueta: 'A', bits: '01000001' },
  { etiqueta: 'B', bits: '01000010' },
  { etiqueta: 'C', bits: '01000011' },
]

const BLOQUES = [
  { nombre: 'SYN', detalle: 'Sincronización' },
  { nombre: 'DATOS', detalle: '128 a 1024 bytes' },
  { nombre: 'FIN', detalle: 'Cierre del bloque' },
]

const TIPOS = {
  async: {
    nombre: 'Asíncrona',
    resumen:
      'Cada carácter se delimita con un bit de inicio (0) y uno de parada (1). No se comparte un reloj: el receptor se sincroniza con cada carácter.',
    detalle:
      'Se usa en transmisiones de 1200 a 2400 baudios, en sentidos SPX y HDX. El equipo es económico, pero el rendimiento es bajo porque se envían bits de control por cada carácter.',
  },
  sync: {
    nombre: 'Síncrona',
    resumen:
      'Transmisor y receptor sincronizan sus relojes antes de empezar y transmiten bloques completos de datos.',
    detalle:
      'Los bloques miden entre 128 y 1024 bytes. Se usa en alta velocidad, en sentidos HDX y FDX. Con bloques de 1024 bytes y pocos bytes de cabecera, el rendimiento supera el 99 %.',
  },
  iso: {
    nombre: 'Isócrona',
    resumen:
      'Los datos se entregan en intervalos de tiempo regulares y garantizados, sin pausas ni ráfagas.',
    detalle:
      'Cada ranura de tiempo transporta una cantidad fija de datos. Es adecuada para audio y video en tiempo real, donde el retardo debe mantenerse constante.',
  },
}

export default function Sincronizacion() {
  const [tipo, setTipo] = useState('async')
  const [step, setStep] = useState(-1)
  const [playing, setPlaying] = useState(false)

  const total = tipo === 'async' ? CHARS.length * 10 : tipo === 'sync' ? 3 : 6

  useEffect(() => {
    if (!playing) return undefined
    const id = setInterval(() => {
      setStep((actual) => Math.min(actual + 1, total - 1))
    }, 240)
    return () => clearInterval(id)
  }, [playing, total])

  useEffect(() => {
    if (step >= total - 1) setPlaying(false)
  }, [step, total])

  const cambiarTipo = (id) => {
    setTipo(id)
    setStep(-1)
    setPlaying(false)
  }

  const alternar = () => {
    if (!playing && step >= total - 1) setStep(-1)
    setPlaying((valor) => !valor)
  }

  const reiniciar = () => {
    setPlaying(false)
    setStep(-1)
  }

  const frameIdx = step >= 0 ? Math.floor(step / 10) : -1
  const bitIdx = step >= 0 ? step % 10 : -1

  const rolActual =
    bitIdx === 0
      ? 'bit de inicio'
      : bitIdx === 9
        ? 'bit de parada'
        : `bit de dato ${bitIdx}`

  const activo = TIPOS[tipo]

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
            <small>{item.resumen.split('.')[0]}.</small>
          </button>
        ))}
      </div>

      <div className="sim">
        <div className="sim-title">
          <span>
            {tipo === 'async'
              ? 'Tramas por carácter'
              : tipo === 'sync'
                ? 'Bloques sincronizados'
                : 'Ranuras de tiempo'}
          </span>
          <Pill tone={playing ? 'info' : ''}>
            {playing ? 'Reproduciendo' : 'Detenido'}
          </Pill>
        </div>

        {tipo === 'async' && (
          <>
            <div className="frames">
              {CHARS.map((caracter, index) => {
                const bits = ['0', ...caracter.bits.split(''), '1']
                return (
                  <div className="frame-row" key={caracter.etiqueta}>
                    <span className="frame-label">Carácter {caracter.etiqueta}</span>
                    <div className="bit-row">
                      {bits.map((bit, posicion) => {
                        const global = index * 10 + posicion
                        const clases = ['bit', bit === '1' ? 'one' : 'zero']
                        if (posicion === 0) clases.push('start')
                        if (posicion === 9) clases.push('stop')
                        if (global === step) clases.push('active')
                        return (
                          <span className={clases.join(' ')} key={posicion}>
                            {bit}
                          </span>
                        )
                      })}
                    </div>
                  </div>
                )
              })}
            </div>
            <p className="hint" style={{ marginTop: 10 }}>
              0 = bit de inicio · 8 bits de dato · 1 = bit de parada
            </p>
            {step >= 0 && (
              <p className="hint">
                Enviando el carácter {CHARS[frameIdx]?.etiqueta} · {rolActual}
              </p>
            )}
          </>
        )}

        {tipo === 'sync' && (
          <>
            <div className="block-row">
              {BLOQUES.map((bloque, index) => (
                <div
                  className={`block ${step === index ? 'active' : ''}`}
                  key={bloque.nombre}
                >
                  <strong>{bloque.nombre}</strong>
                  <small>{bloque.detalle}</small>
                </div>
              ))}
            </div>
            <div className="pulses" aria-hidden="true">
              {Array.from({ length: 24 }).map((_, index) => (
                <span className={`pulse ${index % 2 === 0 ? '' : 'off'}`} key={index} />
              ))}
            </div>
            <p className="hint" style={{ marginTop: 8 }}>
              Reloj del transmisor y del receptor sincronizados antes de enviar el bloque.
            </p>
          </>
        )}

        {tipo === 'iso' && (
          <>
            <div className="slots">
              {Array.from({ length: 6 }).map((_, index) => (
                <div className={`slot ${step === index ? 'active' : ''}`} key={index}>
                  <strong>D{index + 1}</strong>
                  <span>t{index + 1}</span>
                </div>
              ))}
            </div>
            <p className="hint" style={{ marginTop: 8 }}>
              Cada ranura dura lo mismo: los datos se entregan en intervalos regulares.
            </p>
          </>
        )}

        <div className="btn-row" style={{ marginTop: 14 }}>
          <button type="button" className="btn btn-primary" onClick={alternar}>
            {playing ? <Pause size={15} /> : <Play size={15} />}
            {playing ? 'Pausar' : 'Reproducir'}
          </button>
          <button type="button" className="btn" onClick={reiniciar}>
            <RotateCcw size={15} /> Reiniciar
          </button>
        </div>
      </div>

      <Result>
        <p>
          <strong>{activo.nombre}.</strong> {activo.detalle}
        </p>
      </Result>

      <div className="table-wrap" style={{ marginTop: 14 }}>
        <table className="matrix compare">
          <thead>
            <tr>
              <th className="row-label">Aspecto</th>
              <th>Asíncrona</th>
              <th>Síncrona</th>
              <th>Isócrona</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="row-label">Sincronización</td>
              <td>Bit de inicio y parada por carácter</td>
              <td>Relojes sincronizados antes de transmitir</td>
              <td>Ranuras de tiempo fijas</td>
            </tr>
            <tr>
              <td className="row-label">Velocidad</td>
              <td>1200 – 2400 baudios</td>
              <td>Igual o mayor a 1200 baudios</td>
              <td>Intervalos regulares garantizados</td>
            </tr>
            <tr>
              <td className="row-label">Sentidos</td>
              <td>SPX y HDX</td>
              <td>HDX y FDX</td>
              <td>Según el servicio</td>
            </tr>
            <tr>
              <td className="row-label">Rendimiento</td>
              <td>Bajo</td>
              <td>Alto (supera el 99 %)</td>
              <td>Constante</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
