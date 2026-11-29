import { useState } from 'react'
import { ErrorBox, Field, Result } from '../components/ui'

const aNumero = (valor) => {
  const texto = String(valor).trim().replace(',', '.')
  if (texto === '') return NaN
  const numero = Number(texto)
  return Number.isFinite(numero) ? numero : NaN
}

export default function Snell() {
  const [n1Texto, setN1Texto] = useState('1.50')
  const [n2Texto, setN2Texto] = useState('1.45')
  const [anguloTexto, setAnguloTexto] = useState('35')

  const n1 = aNumero(n1Texto)
  const n2 = aNumero(n2Texto)
  const angulo = aNumero(anguloTexto)

  const indicesValidos = n1 > 0 && n2 > 0
  const anguloValido = angulo >= 0 && angulo < 90
  const valido = indicesValidos && anguloValido

  let resultado = null
  if (valido) {
    const rad = (angulo * Math.PI) / 180
    const sin2 = (n1 * Math.sin(rad)) / n2
    const tir = sin2 > 1
    const angulo2 = tir ? null : (Math.asin(sin2) * 180) / Math.PI
    const critico = n1 > n2 ? (Math.asin(n2 / n1) * 180) / Math.PI : null
    resultado = { tir, angulo2, critico }
  }

  const cx = 190
  const cy = 125
  const L = 105
  const rad = valido ? (angulo * Math.PI) / 180 : 0
  const puntoIncidente = { x: cx - L * Math.sin(rad), y: cy - L * Math.cos(rad) }
  const puntoRefractado =
    resultado && !resultado.tir
      ? {
          x: cx + L * Math.sin((resultado.angulo2 * Math.PI) / 180),
          y: cy + L * Math.cos((resultado.angulo2 * Math.PI) / 180),
        }
      : null
  const puntoReflejado = { x: cx + L * Math.sin(rad), y: cy - L * Math.cos(rad) }

  return (
    <div className="card">
      <div className="form-grid">
        <Field label="Índice del medio 1 (n₁)" hint="Por ejemplo, el núcleo: 1.48">
          <input
            className="input mono"
            value={n1Texto}
            onChange={(evento) => setN1Texto(evento.target.value)}
            inputMode="decimal"
          />
        </Field>
        <Field label="Índice del medio 2 (n₂)" hint="Por ejemplo, el revestimiento: 1.46">
          <input
            className="input mono"
            value={n2Texto}
            onChange={(evento) => setN2Texto(evento.target.value)}
            inputMode="decimal"
          />
        </Field>
        <Field label="Ángulo de incidencia (θ₁)" hint="En grados, de 0° a 89.9°">
          <input
            className="input mono"
            value={anguloTexto}
            onChange={(evento) => setAnguloTexto(evento.target.value)}
            inputMode="decimal"
          />
        </Field>
      </div>

      {!indicesValidos && (
        <ErrorBox>Los índices de refracción deben ser números mayores que 0.</ErrorBox>
      )}
      {!anguloValido && (
        <ErrorBox>El ángulo de incidencia debe estar entre 0° y 89.9°.</ErrorBox>
      )}

      <div className="sim-grid" style={{ marginTop: 6 }}>
        <div className="sim">
          <div className="sim-title">
            <span>Refracción en la interfaz</span>
            {resultado && (
              <span className={`pill ${resultado.tir ? 'bad' : 'info'}`}>
                {resultado.tir ? 'Reflexión total' : 'Refracción'}
              </span>
            )}
          </div>

          <svg
            className="diagram"
            viewBox="0 0 380 250"
            role="img"
            aria-label="Diagrama de un rayo que pasa de un medio a otro"
          >
            <rect x="0" y="0" width="380" height="125" fill="#eef4f9" />
            <rect x="0" y="125" width="380" height="125" fill="#faf6ec" />
            <line x1="0" y1="125" x2="380" y2="125" stroke="#8fa0b0" strokeWidth="2" />
            <line
              x1={cx}
              y1="10"
              x2={cx}
              y2="240"
              stroke="#9aa7b4"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />

            <text x="12" y="22" fontSize="11" fill="#46525f">
              n₁ = {indicesValidos ? n1 : '—'}
            </text>
            <text x="12" y="242" fontSize="11" fill="#46525f">
              n₂ = {indicesValidos ? n2 : '—'}
            </text>

            <line
              x1={puntoIncidente.x}
              y1={puntoIncidente.y}
              x2={cx}
              y2={cy}
              stroke="#b4763f"
              strokeWidth="2.5"
            />
            {puntoRefractado && (
              <line
                x1={cx}
                y1={cy}
                x2={puntoRefractado.x}
                y2={puntoRefractado.y}
                stroke="#2c5f8a"
                strokeWidth="2.5"
              />
            )}
            {resultado?.tir && (
              <line
                x1={cx}
                y1={cy}
                x2={puntoReflejado.x}
                y2={puntoReflejado.y}
                stroke="#a63a3a"
                strokeWidth="2.5"
                strokeDasharray="7 4"
              />
            )}

            <text x={cx - 34} y={cy - 16} fontSize="10" fill="#7b5a33">
              θ₁
            </text>
            {puntoRefractado && (
              <text x={cx + 26} y={cy + 30} fontSize="10" fill="#2c5f8a">
                θ₂
              </text>
            )}
            {resultado?.tir && (
              <text x={cx + 30} y={cy - 20} fontSize="9" fill="#a63a3a">
                reflexión
              </text>
            )}
          </svg>
        </div>

        <div className="sim">
          <div className="sim-title">
            <span>Ley de Snell</span>
          </div>
          <p className="mono" style={{ fontSize: '1rem' }}>
            n₁ · sen θ₁ = n₂ · sen θ₂
          </p>
          {resultado ? (
            <>
              <p className="mono" style={{ fontSize: '0.86rem' }}>
                {n1} · sen({angulo}°) = {n2} · sen(θ₂)
              </p>
              {resultado.tir ? (
                <p>
                  El rayo no pasa al segundo medio: se refleja por completo dentro del
                  primero. Ocurre porque n₁ &gt; n₂ y θ₁ supera el ángulo crítico.
                </p>
              ) : (
                <p>
                  θ₂ ={' '}
                  <strong className="mono">{resultado.angulo2.toFixed(2)}°</strong>. El rayo
                  cambia de dirección al entrar en el segundo medio.
                </p>
              )}
              {resultado.critico != null ? (
                <p className="hint">
                  Ángulo crítico para estos índices: {resultado.critico.toFixed(2)}°. Si θ₁
                  lo supera, se produce reflexión total interna.
                </p>
              ) : (
                <p className="hint">
                  Con n₁ ≤ n₂ no existe reflexión total interna: el rayo siempre pasa al
                  segundo medio.
                </p>
              )}
            </>
          ) : (
            <p className="hint">Corrige los valores para calcular el ángulo.</p>
          )}
        </div>
      </div>

      <Result tone={resultado ? (resultado.tir ? 'warn' : 'ok') : ''}>
        {resultado ? (
          resultado.tir ? (
            <p>
              <strong>Reflexión total interna.</strong> Con θ₁ = {angulo}° y n₁ = {n1}, el
              seno del ángulo refractado sería mayor que 1, así que no existe refracción.
              La luz se refleja y queda confinada en el medio 1.
            </p>
          ) : (
            <p>
              <strong>Ángulo de refracción: {resultado.angulo2.toFixed(2)}°.</strong> La luz
              pasa al medio 2 y se desvía respecto a la normal según la Ley de Snell.
            </p>
          )
        ) : (
          <p className="hint">Introduce índices mayores que 0 y un ángulo válido.</p>
        )}
      </Result>
    </div>
  )
}
