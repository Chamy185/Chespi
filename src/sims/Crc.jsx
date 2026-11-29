import { useEffect, useState } from 'react'
import { RotateCcw, Send } from 'lucide-react'
import { BitRow, ErrorBox, Field, Note, Pill, Result } from '../components/ui'
import { crcCompute, crcVerify, isBinary, toggleBitAt } from '../lib/bits'

function Pasos({ pasos }) {
  if (pasos.length === 0) {
    return (
      <p className="hint">
        No se requirieron pasos: el dividendo ya era divisible entre el generador.
      </p>
    )
  }

  return (
    <div className="steps-box">
      {pasos.map((paso, indice) => (
        <div className="crc-step" key={indice}>
          <div className="crc-step-title">
            Paso {indice + 1} · posición {paso.position + 1}
          </div>
          <pre>{`${paso.before}\n${paso.alignedDivisor}\n${'-'.repeat(paso.before.length)}\n${paso.after}`}</pre>
        </div>
      ))}
    </div>
  )
}

export default function Crc() {
  const [mensaje, setMensaje] = useState('1010')
  const [generador, setGenerador] = useState('1101')
  const [recibido, setRecibido] = useState(null)

  let error = null
  if (!isBinary(mensaje)) error = 'El mensaje debe contener solo 0 y 1.'
  else if (mensaje.length > 24) error = 'El mensaje puede tener como máximo 24 bits.'
  else if (!isBinary(generador)) error = 'El generador debe contener solo 0 y 1.'
  else if (generador.length < 2) error = 'El generador debe tener al menos 2 bits.'
  else if (generador.length > 12) error = 'El generador puede tener como máximo 12 bits.'
  else if (generador[0] !== '1' || generador[generador.length - 1] !== '1') {
    error = 'El generador debe comenzar y terminar en 1.'
  }

  const valido = error === null
  const resultado = valido ? crcCompute(mensaje, generador) : null

  useEffect(() => {
    setRecibido(null)
  }, [mensaje, generador])

  const cambiarMensaje = (evento) => {
    setMensaje(evento.target.value.trim())
    setRecibido(null)
  }

  const cambiarGenerador = (evento) => {
    setGenerador(evento.target.value.trim())
    setRecibido(null)
  }

  const transmitir = () => {
    if (resultado) setRecibido(resultado.frame)
  }

  const alternar = (indice) => {
    setRecibido((valor) => (valor ? toggleBitAt(valor, indice) : valor))
  }

  const reiniciar = () => {
    setMensaje('1010')
    setGenerador('1101')
    setRecibido(null)
  }

  const verificacion = recibido && resultado ? crcVerify(recibido, generador) : null
  const sinError = verificacion ? /^0+$/.test(verificacion.remainder) : null

  const cambiados = recibido
    ? [...recibido]
        .map((bit, indice) => (bit !== resultado.frame[indice] ? indice : -1))
        .filter((indice) => indice >= 0)
    : []

  return (
    <div className="card">
      <div className="form-grid">
        <Field label="Mensaje binario" hint="Máximo 24 bits.">
          <input
            className="input mono"
            value={mensaje}
            onChange={cambiarMensaje}
            placeholder="1010"
          />
        </Field>
        <Field
          label="Polinomio generador"
          hint="En binario. Debe empezar y terminar en 1. Ejemplo: 1101 (x³ + x + 1)."
        >
          <input
            className="input mono"
            value={generador}
            onChange={cambiarGenerador}
            placeholder="1101"
          />
        </Field>
      </div>

      {error && <ErrorBox>{error}</ErrorBox>}

      {resultado && (
        <>
          <div className="kv">
            <Pill tone="info">Grado del generador: {resultado.degree}</Pill>
            <Pill>Mensaje aumentado: {resultado.augmented}</Pill>
            <Pill>Residuo: {resultado.remainder}</Pill>
          </div>

          <p className="label" style={{ marginTop: 10 }}>
            Trama a transmitir (mensaje + residuo)
          </p>
          <BitRow
            value={resultado.frame}
            kindAt={(indice) => (indice >= mensaje.length ? 'R' : '')}
            ariaLabel="Trama CRC a transmitir"
          />

          <p className="label" style={{ marginTop: 14 }}>
            División módulo 2 (XOR)
          </p>
          <Pasos pasos={resultado.steps} />

          <div className="btn-row" style={{ marginTop: 12 }}>
            <button type="button" className="btn btn-primary" onClick={transmitir}>
              <Send size={15} /> Transmitir
            </button>
            <button type="button" className="btn" onClick={reiniciar}>
              <RotateCcw size={15} /> Reiniciar
            </button>
          </div>
        </>
      )}

      {recibido && verificacion && (
        <>
          <p className="label" style={{ marginTop: 16 }}>
            Trama recibida · haz clic en un bit para alterarlo
          </p>
          <BitRow
            value={recibido}
            onToggle={alternar}
            changed={cambiados}
            kindAt={(indice) => (indice >= mensaje.length ? 'R' : '')}
            ariaLabel="Trama CRC recibida editable"
          />
          <p className="hint">
            Bits alterados respecto a la trama transmitida: {cambiados.length}.
          </p>

          <details style={{ marginTop: 10 }}>
            <summary className="hint" style={{ cursor: 'pointer' }}>
              Ver división de comprobación en el receptor
            </summary>
            <Pasos pasos={verificacion.steps} />
          </details>
        </>
      )}

      <Result
        tone={!recibido ? '' : sinError ? 'ok' : 'bad'}
      >
        {!recibido || !verificacion ? (
          <p className="hint">
            Pulsa «Transmitir» y luego altera un bit para comprobar la detección.
          </p>
        ) : sinError ? (
          <p>
            <strong>Sin error.</strong> Al dividir la trama recibida entre el generador se
            obtiene el residuo <span className="mono">{verificacion.remainder}</span>. La
            transmisión se considera correcta.
          </p>
        ) : (
          <p>
            <strong>Error detectado.</strong> El residuo de la comprobación es{' '}
            <span className="mono">{verificacion.remainder}</span> en lugar de ceros. El
            receptor rechaza la trama y solicita una retransmisión.
          </p>
        )}
      </Result>

      <Note>
        CRC trabaja a nivel de mensaje y agrega 2 o 4 bytes de control. La división se hace
        con XOR (módulo 2): se alinea el generador bajo el primer 1 del dividendo y se
        repite el proceso. El residuo se añade al mensaje y el receptor lo recalcula para
        compararlo.
      </Note>
    </div>
  )
}
