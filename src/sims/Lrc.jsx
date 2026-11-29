import { useEffect, useState } from 'react'
import { RotateCcw, Send } from 'lucide-react'
import { ErrorBox, Field, Note, Pill, Result } from '../components/ui'
import { columnParity, parseBlock, parityBit, toggleBitAt } from '../lib/bits'

const EJEMPLO = '10110010\n11001010\n01110101'

function Matriz({ rows, bcc, onToggle, esCambiado, columnasError = [], etiqueta }) {
  const ancho = rows[0].length

  return (
    <div className="table-wrap">
      <table className="matrix">
        <thead>
          <tr>
            <th className="row-label">{etiqueta}</th>
            {Array.from({ length: ancho }, (_, columna) => (
              <th
                key={columna}
                className={columnasError.includes(columna) ? 'col-bad' : ''}
              >
                C{columna + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((fila, indiceFila) => (
            <tr key={indiceFila}>
              <td className="row-label">D{indiceFila + 1}</td>
              {[...fila].map((bit, columna) => {
                const clases = ['cell-bit', bit === '1' ? 'one' : '']
                if (esCambiado?.(indiceFila, columna)) clases.push('changed')
                return (
                  <td
                    key={columna}
                    className={columnasError.includes(columna) ? 'col-bad' : ''}
                  >
                    {onToggle ? (
                      <button
                        type="button"
                        className={clases.join(' ')}
                        onClick={() => onToggle(indiceFila, columna)}
                        title={`Fila ${indiceFila + 1}, columna ${columna + 1}. Clic para cambiar.`}
                      >
                        {bit}
                      </button>
                    ) : (
                      <span className={clases.join(' ')}>{bit}</span>
                    )}
                  </td>
                )
              })}
            </tr>
          ))}
          <tr className="bcc-tr">
            <td className="row-label bcc-row">BCC</td>
            {[...bcc].map((bit, columna) => {
              const clases = ['cell-bit', bit === '1' ? 'one' : '']
              if (esCambiado?.('bcc', columna)) clases.push('changed')
              return (
                <td
                  key={columna}
                  className={columnasError.includes(columna) ? 'col-bad' : ''}
                >
                  {onToggle ? (
                    <button
                      type="button"
                      className={clases.join(' ')}
                      onClick={() => onToggle('bcc', columna)}
                      title={`BCC, columna ${columna + 1}. Clic para cambiar.`}
                    >
                      {bit}
                    </button>
                  ) : (
                    <span className={clases.join(' ')}>{bit}</span>
                  )}
                </td>
              )
            })}
          </tr>
        </tbody>
      </table>
    </div>
  )
}

export default function Lrc() {
  const [texto, setTexto] = useState(EJEMPLO)
  const [modo, setModo] = useState('par')
  const [recibido, setRecibido] = useState(null)

  const parseado = parseBlock(texto)
  const rows = parseado.rows
  const bcc = rows ? columnParity(rows, modo) : null

  useEffect(() => {
    setRecibido(null)
  }, [texto, modo])

  const cambiarTexto = (evento) => {
    setTexto(evento.target.value)
    setRecibido(null)
  }

  const cambiarModo = (evento) => {
    setModo(evento.target.value)
    setRecibido(null)
  }

  const transmitir = () => {
    if (!rows) return
    setRecibido({
      rows: [...rows],
      bcc,
      refRows: [...rows],
      refBcc: bcc,
    })
  }

  const alternar = (fila, columna) => {
    setRecibido((actual) => {
      if (!actual) return actual
      if (fila === 'bcc') {
        return { ...actual, bcc: toggleBitAt(actual.bcc, columna) }
      }
      return {
        ...actual,
        rows: actual.rows.map((contenido, indice) =>
          indice === fila ? toggleBitAt(contenido, columna) : contenido,
        ),
      }
    })
  }

  const reiniciar = () => {
    setTexto(EJEMPLO)
    setModo('par')
    setRecibido(null)
  }

  const columnasError = []
  if (recibido) {
    for (let columna = 0; columna < recibido.rows[0].length; columna += 1) {
      const valores = recibido.rows.map((fila) => fila[columna]).join('')
      if (parityBit(valores, modo) !== recibido.bcc[columna]) {
        columnasError.push(columna)
      }
    }
  }

  const bccCalculado = recibido ? columnParity(recibido.rows, modo) : null

  return (
    <div className="card">
      <Field
        label="Bloque de datos (una fila por línea)"
        hint="Todas las filas deben tener la misma cantidad de bits. Máximo 8 filas y 16 columnas."
      >
        <textarea
          className="input mono"
          value={texto}
          onChange={cambiarTexto}
          spellCheck="false"
        />
      </Field>

      <div className="form-grid">
        <Field label="Tipo de paridad">
          <select className="select" value={modo} onChange={cambiarModo}>
            <option value="par">Par (total de unos par)</option>
            <option value="impar">Impar (total de unos impar)</option>
          </select>
        </Field>
      </div>

      {parseado.error && <ErrorBox>{parseado.error}</ErrorBox>}

      {rows && (
        <>
          <div className="kv">
            <Pill tone="info">
              {rows.length} filas × {rows[0].length} columnas
            </Pill>
            <Pill>BCC calculado: {bcc}</Pill>
          </div>

          <p className="label" style={{ marginTop: 10 }}>
            Bloque transmitido (datos + BCC)
          </p>
          <Matriz
            rows={recibido ? recibido.refRows : rows}
            bcc={recibido ? recibido.refBcc : bcc}
            etiqueta="Datos"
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
            Bloque recibido · haz clic en cualquier bit para alterarlo
          </p>
          <Matriz
            rows={recibido.rows}
            bcc={recibido.bcc}
            onToggle={alternar}
            esCambiado={(fila, columna) =>
              fila === 'bcc'
                ? recibido.bcc[columna] !== recibido.refBcc[columna]
                : recibido.rows[fila][columna] !== recibido.refRows[fila][columna]
            }
            columnasError={columnasError}
            etiqueta="Recibido"
          />
          <p className="hint">
            BCC recalculado con los datos recibidos: <span className="mono">{bccCalculado}</span>{' '}
            · BCC recibido: <span className="mono">{recibido.bcc}</span>
          </p>
        </>
      )}

      <Result
        tone={
          !recibido ? '' : columnasError.length === 0 ? 'ok' : 'bad'
        }
      >
        {!recibido ? (
          <p className="hint">
            Revisa el bloque y pulsa «Transmitir» para simular la recepción.
          </p>
        ) : columnasError.length === 0 ? (
          <p>
            <strong>BCC correcto.</strong> La paridad de cada columna coincide con el BCC
            recibido, por lo que no se detectaron alteraciones.
          </p>
        ) : (
          <p>
            <strong>Error detectado.</strong> La paridad no coincide en la(s) columna(s){' '}
            {columnasError.map((columna) => `C${columna + 1}`).join(', ')}. El BCC
            recalculado es distinto del recibido.
          </p>
        )}
      </Result>

      <Note>
        LRC calcula un bit de paridad por cada columna del bloque y los reúne en el BCC
        (Block Check Character), que se envía al final. Detecta mejor las ráfagas de
        errores que VRC, pero tampoco corrige. Dos errores en la misma columna pueden
        anularse entre sí.
      </Note>
    </div>
  )
}
