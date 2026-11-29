import { useEffect, useState } from 'react'
import { RotateCcw } from 'lucide-react'
import { BitRow, ErrorBox, Field, Note, Pill, Result } from '../components/ui'
import { hammingEncode, hammingSyndrome, isBinary, toggleBitAt } from '../lib/bits'

export default function Hamming() {
  const [info, setInfo] = useState('1011')
  const [recibido, setRecibido] = useState('')

  const valido = isBinary(info) && info.length >= 2 && info.length <= 11
  const codificado = valido ? hammingEncode(info) : null
  const codigo = codificado ? codificado.code : ''

  useEffect(() => {
    setRecibido(codigo)
  }, [codigo])

  const cambiarInfo = (evento) => {
    setInfo(evento.target.value.trim())
  }

  const alternar = (indice) => {
    setRecibido((valor) => toggleBitAt(valor, indice))
  }

  const reiniciar = () => {
    setInfo('1011')
    setRecibido(hammingEncode('1011').code)
  }

  const completo = codificado && recibido.length === codigo.length
  const syndrome = completo ? hammingSyndrome(recibido) : 0
  const posicionError =
    completo && syndrome > 0 && syndrome <= codigo.length ? syndrome : 0
  const corregido = posicionError ? toggleBitAt(recibido, posicionError - 1) : null
  const esBitParidad = posicionError
    ? codificado.parityPositions.includes(posicionError)
    : false

  const cambiados = completo
    ? [...recibido]
        .map((bit, indice) => (bit !== codigo[indice] ? indice : -1))
        .filter((indice) => indice >= 0)
    : []

  const syndromeBinario = syndrome
    .toString(2)
    .padStart(codificado ? codificado.parityCount : 0, '0')

  let tono = ''
  if (completo) {
    if (syndrome === 0) tono = cambiados.length ? 'bad' : 'ok'
    else if (posicionError) tono = 'warn'
    else tono = 'bad'
  }

  return (
    <div className="card">
      <Field
        label="Bits de información"
        hint="De 2 a 11 bits. Solo se permiten 0 y 1."
      >
        <input
          className="input mono"
          value={info}
          onChange={cambiarInfo}
          placeholder="1011"
        />
      </Field>

      {!valido && (
        <ErrorBox>
          Escribe entre 2 y 11 bits de información. Solo se permiten 0 y 1.
        </ErrorBox>
      )}

      {codificado && (
        <>
          <div className="kv">
            <Pill tone="info">{codificado.dataLength} bits de datos</Pill>
            <Pill>{codificado.parityCount} bits de paridad</Pill>
            <Pill>Palabra de {codificado.totalLength} bits</Pill>
          </div>

          <p className="label" style={{ marginTop: 10 }}>
            Palabra codificada (P = paridad, D = dato)
          </p>
          <BitRow
            value={codigo}
            showPositions
            kindAt={(indice) =>
              codificado.parityPositions.includes(indice + 1) ? 'P' : 'D'
            }
            ariaLabel="Palabra Hamming codificada"
          />

          <p className="label" style={{ marginTop: 14 }}>
            Cálculo de los bits de paridad
          </p>
          <ul className="list">
            {codificado.details.map((detalle) => (
              <li key={detalle.position}>
                <span className="mono">p{detalle.position}</span> (posición{' '}
                {detalle.position}) ={' '}
                {detalle.covered.map((posicion) => `b${posicion}`).join(' ⊕ ')} ={' '}
                {detalle.values.join(' ⊕ ')} = <strong>{detalle.bit}</strong>
              </li>
            ))}
          </ul>

          <p className="label" style={{ marginTop: 14 }}>
            Palabra recibida · haz clic en un bit para alterarlo
          </p>
          <BitRow
            value={recibido}
            onToggle={alternar}
            changed={cambiados}
            showPositions
            kindAt={(indice) =>
              codificado.parityPositions.includes(indice + 1) ? 'P' : 'D'
            }
            ariaLabel="Palabra Hamming recibida editable"
          />

          <div className="btn-row" style={{ marginTop: 12 }}>
            <button type="button" className="btn" onClick={reiniciar}>
              <RotateCcw size={15} /> Reiniciar
            </button>
          </div>
        </>
      )}

      <Result tone={tono}>
        {!codificado ? (
          <p className="hint">Corrige la entrada para calcular el código.</p>
        ) : !completo ? (
          <p className="hint">Completa la palabra para ver el resultado.</p>
        ) : syndrome === 0 ? (
          cambiados.length === 0 ? (
            <p>
              <strong>Sin errores.</strong> El síndrome es{' '}
              <span className="mono">{syndromeBinario}</span>: todas las comprobaciones de
              paridad coinciden.
            </p>
          ) : (
            <p>
              <strong>El síndrome es {syndromeBinario}, pero la palabra cambió en{' '}
              {cambiados.length} bits.</strong>{' '}
              Con dos o más errores el síndrome puede dar cero y el código no los detecta.
              Este método solo garantiza la corrección de un bit.
            </p>
          )
        ) : posicionError ? (
          <>
            <p>
              <strong>Síndrome = {syndromeBinario} (decimal {syndrome}).</strong> El bit
              dañado está en la posición {syndrome}, que es un bit de{' '}
              {esBitParidad ? 'paridad' : 'información'}. Se corrige invirtiendo ese bit.
            </p>
            <p className="label" style={{ marginTop: 8 }}>
              Palabra corregida
            </p>
            <BitRow
              value={corregido}
              active={posicionError - 1}
              showPositions
              kindAt={(indice) =>
                codificado.parityPositions.includes(indice + 1) ? 'P' : 'D'
              }
              ariaLabel="Palabra Hamming corregida"
            />
          </>
        ) : (
          <p>
            <strong>Síndrome fuera del rango de la palabra ({syndromeBinario}).</strong> Se
            detectaron varios errores; el código Hamming implementado solo corrige un bit,
            por lo que no es posible corregir con seguridad.
          </p>
        )}
      </Result>

      <Note>
        Para m bits de datos se agregan r bits de paridad, con la condición 2^r ≥ m + r + 1.
        Los bits de paridad ocupan las posiciones 1, 2, 4, 8… y cada uno cubre las
        posiciones que tienen ese bit encendido. El síndrome es el XOR de las posiciones que
        contienen un 1.
      </Note>
    </div>
  )
}
