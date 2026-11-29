import { useState } from 'react'
import { Shuffle } from 'lucide-react'
import { BitRow, ErrorBox, Field, Note, Pill, Result } from '../components/ui'
import { hammingDistance, isBinary } from '../lib/bits'

export default function DistanciaHamming() {
  const [cadenaA, setCadenaA] = useState('1010101')
  const [cadenaB, setCadenaB] = useState('1110101')

  let error = null
  if (!isBinary(cadenaA) || !isBinary(cadenaB)) {
    error = 'Ambas cadenas deben contener solo 0 y 1.'
  } else if (cadenaA.length !== cadenaB.length) {
    error = 'Las dos cadenas deben tener la misma longitud.'
  } else if (cadenaA.length > 32) {
    error = 'Usa como máximo 32 bits por cadena.'
  }

  const resultado = error ? null : hammingDistance(cadenaA, cadenaB)

  const generarEjemplo = () => {
    const longitud = 7
    const base = Array.from({ length: longitud }, () =>
      Math.random() < 0.5 ? '1' : '0',
    ).join('')
    const alterada = base.split('')
    const cambios = 1 + Math.floor(Math.random() * 3)
    const posiciones = new Set()
    while (posiciones.size < cambios) {
      posiciones.add(Math.floor(Math.random() * longitud))
    }
    posiciones.forEach((posicion) => {
      alterada[posicion] = alterada[posicion] === '1' ? '0' : '1'
    })
    setCadenaA(base)
    setCadenaB(alterada.join(''))
  }

  return (
    <div className="card">
      <div className="form-grid">
        <Field label="Cadena A">
          <input
            className="input mono"
            value={cadenaA}
            onChange={(evento) => setCadenaA(evento.target.value.trim())}
            placeholder="1010101"
          />
        </Field>
        <Field label="Cadena B">
          <input
            className="input mono"
            value={cadenaB}
            onChange={(evento) => setCadenaB(evento.target.value.trim())}
            placeholder="1110101"
          />
        </Field>
      </div>

      {error && <ErrorBox>{error}</ErrorBox>}

      {resultado && (
        <>
          <p className="label" style={{ marginTop: 6 }}>
            Comparación posición por posición
          </p>
          <div className="frames">
            <div className="frame-row">
              <span className="frame-label">Cadena A</span>
              <BitRow
                value={cadenaA}
                changed={resultado.differences}
                showPositions
                ariaLabel="Cadena A"
              />
            </div>
            <div className="frame-row">
              <span className="frame-label">Cadena B</span>
              <BitRow
                value={cadenaB}
                changed={resultado.differences}
                showPositions
                ariaLabel="Cadena B"
              />
            </div>
          </div>

          <div className="kv" style={{ marginTop: 12 }}>
            <Pill tone={resultado.distance === 0 ? 'ok' : 'info'}>
              Distancia de Hamming: {resultado.distance}
            </Pill>
            {resultado.differences.length > 0 && (
              <Pill>
                Posiciones distintas:{' '}
                {resultado.differences.map((indice) => indice + 1).join(', ')}
              </Pill>
            )}
          </div>

          <div className="btn-row" style={{ marginTop: 12 }}>
            <button type="button" className="btn btn-primary" onClick={generarEjemplo}>
              <Shuffle size={15} /> Generar ejemplo
            </button>
          </div>
        </>
      )}

      <Result tone={resultado ? (resultado.distance === 0 ? 'ok' : '') : ''}>
        {!resultado ? (
          <p className="hint">Corrige las cadenas para calcular la distancia.</p>
        ) : resultado.distance === 0 ? (
          <p>
            <strong>Las cadenas son idénticas.</strong> La distancia de Hamming es 0 porque
            no hay ninguna posición diferente.
          </p>
        ) : (
          <p>
            <strong>Distancia de Hamming = {resultado.distance}.</strong> Las cadenas
            difieren en {resultado.distance}{' '}
            {resultado.distance === 1 ? 'posición' : 'posiciones'}:{' '}
            {resultado.differences.map((indice) => indice + 1).join(', ')}. La segunda
            cadena se obtuvo cambiando esos bits.
          </p>
        )}
      </Result>

      <Note>
        La distancia de Hamming indica cuántas posiciones cambian entre dos cadenas de igual
        longitud. Si la distancia mínima entre las palabras válidas de un código es d, se
        pueden detectar hasta d − 1 errores y corregir hasta ⌊(d − 1) / 2⌋ errores.
      </Note>
    </div>
  )
}
