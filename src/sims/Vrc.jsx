import { useEffect, useState } from 'react'
import { RotateCcw, Send } from 'lucide-react'
import { BitRow, ErrorBox, Field, Note, Pill, Result } from '../components/ui'
import {
  countOnes,
  isBinary,
  parityBit,
  parityCheck,
  toggleBitAt,
} from '../lib/bits'

export default function Vrc() {
  const [mensaje, setMensaje] = useState('1011001')
  const [modo, setModo] = useState('par')
  const [recibido, setRecibido] = useState(null)

  const valido = isBinary(mensaje) && mensaje.length <= 16
  const paridad = valido ? parityBit(mensaje, modo) : ''
  const trama = valido ? mensaje + paridad : ''

  useEffect(() => {
    setRecibido(null)
  }, [trama, modo])

  const cambiarMensaje = (evento) => {
    setMensaje(evento.target.value.trim())
    setRecibido(null)
  }

  const cambiarModo = (evento) => {
    setModo(evento.target.value)
    setRecibido(null)
  }

  const transmitir = () => {
    if (valido) setRecibido(trama)
  }

  const alternar = (indice) => {
    setRecibido((valor) => (valor ? toggleBitAt(valor, indice) : valor))
  }

  const reiniciar = () => {
    setMensaje('1011001')
    setModo('par')
    setRecibido(null)
  }

  const cambiados = recibido
    ? [...recibido]
        .map((bit, indice) => (bit !== trama[indice] ? indice : -1))
        .filter((indice) => indice >= 0)
    : []

  const correcto = recibido ? parityCheck(recibido, modo) : null

  return (
    <div className="card">
      <div className="form-grid">
        <Field
          label="Mensaje binario"
          hint="Solo 0 y 1. Máximo 16 bits para mantener la vista legible."
        >
          <input
            className="input mono"
            value={mensaje}
            onChange={cambiarMensaje}
            placeholder="1011001"
          />
        </Field>
        <Field label="Tipo de paridad" hint="El bit se calcula sobre los datos.">
          <select className="select" value={modo} onChange={cambiarModo}>
            <option value="par">Par (total de unos par)</option>
            <option value="impar">Impar (total de unos impar)</option>
          </select>
        </Field>
      </div>

      {!valido && (
        <ErrorBox>
          Escribe un mensaje binario de 1 a 16 bits. Solo se permiten 0 y 1.
        </ErrorBox>
      )}

      {valido && (
        <>
          <div className="kv">
            <Pill tone="info">Bits en 1: {countOnes(mensaje)}</Pill>
            <Pill>Bit de paridad: {paridad}</Pill>
            <Pill>
              Total de unos en la trama: {countOnes(trama)}
            </Pill>
          </div>

          <p className="label" style={{ marginTop: 10 }}>
            Trama transmitida (datos + paridad)
          </p>
          <BitRow
            value={trama}
            kindAt={(indice) => (indice === trama.length - 1 ? 'P' : '')}
            ariaLabel="Trama transmitida"
          />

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

      {recibido && (
        <>
          <p className="label" style={{ marginTop: 16 }}>
            Trama recibida · haz clic en un bit para alterarlo
          </p>
          <BitRow
            value={recibido}
            onToggle={alternar}
            changed={cambiados}
            kindAt={(indice) => (indice === recibido.length - 1 ? 'P' : '')}
            ariaLabel="Trama recibida editable"
          />
          <p className="hint">
            Bits alterados respecto a la trama original: {cambiados.length}.
          </p>
        </>
      )}

      <Result tone={recibido ? (correcto ? (cambiados.length ? 'warn' : 'ok') : 'bad') : ''}>
        {!recibido ? (
          <p className="hint">
            Calcula la paridad y pulsa «Transmitir» para simular el canal.
          </p>
        ) : correcto ? (
          cambiados.length === 0 ? (
            <p>
              <strong>Sin alteraciones.</strong> El número de unos cumple la paridad{' '}
              {modo}; la trama se acepta.
            </p>
          ) : (
            <p>
              <strong>La paridad coincide, pero se alteraron {cambiados.length} bits.</strong>{' '}
              VRC no detecta un número par de errores, por eso este caso pasa la
              comprobación aunque la información sea distinta.
            </p>
          )
        ) : (
          <p>
            <strong>Error detectado.</strong> El número de unos de la trama recibida no
            cumple la paridad {modo}. El receptor rechaza el dato y solicita retransmisión.
          </p>
        )}
      </Result>

      <Note>
        VRC trabaja a nivel de byte: agrega un solo bit por carácter. Detecta cualquier
        número impar de bits alterados, pero no corrige el error. Su eficiencia es del 50 %
        porque uno de los 8 bits se dedica al control.
      </Note>
    </div>
  )
}
