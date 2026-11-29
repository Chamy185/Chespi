import { useEffect, useRef, useState } from 'react'
import { AlertTriangle, Monitor, Play, Radio, RotateCcw } from 'lucide-react'
import { Pill, Result } from '../components/ui'

const ESTADOS = {
  inactivo: 'En espera',
  enviando: 'Trama en el canal',
  nack: 'NACK recibido',
  reenvio: 'Retransmitiendo',
  ack: 'ACK recibido',
  listo: 'Completado',
}

export default function Arq() {
  const [fase, setFase] = useState('inactivo')
  const [intento, setIntento] = useState(1)
  const [log, setLog] = useState([])
  const timers = useRef([])

  const limpiar = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  useEffect(
    () => () => {
      timers.current.forEach(clearTimeout)
    },
    [],
  )

  const programar = (accion, ms) => {
    const timer = setTimeout(accion, ms)
    timers.current.push(timer)
  }

  const registrar = (texto) => setLog((previo) => [...previo, texto])

  const iniciar = (conError) => {
    limpiar()
    setLog([])
    setIntento(1)
    setFase('enviando')
    registrar('Emisor: envía la trama 1 y la guarda en el búfer.')

    programar(() => {
      if (conError) {
        setFase('nack')
        registrar('Receptor: detecta un error en la trama. Responde NACK.')
      } else {
        setFase('ack')
        registrar('Receptor: la trama llega correcta. Responde ACK.')
      }
    }, 1400)

    if (conError) {
      programar(() => {
        setIntento(2)
        setFase('reenvio')
        registrar('Emisor: recibe NACK y retransmite la trama guardada en el búfer.')
      }, 2900)

      programar(() => {
        setFase('ack')
        registrar('Receptor: la retransmisión llega correcta. Responde ACK.')
      }, 4400)

      programar(() => {
        setFase('listo')
        registrar('Emisor: recibe ACK. La transmisión finaliza correctamente.')
      }, 5900)
    } else {
      programar(() => {
        setFase('listo')
        registrar('Emisor: recibe ACK. La transmisión finaliza correctamente.')
      }, 2900)
    }
  }

  const reiniciar = () => {
    limpiar()
    setFase('inactivo')
    setIntento(1)
    setLog([])
  }

  const enCurso = ['enviando', 'nack', 'reenvio', 'ack'].includes(fase)

  const tono =
    fase === 'listo' ? 'ok' : fase === 'nack' ? 'bad' : fase === 'inactivo' ? '' : 'info'

  return (
    <div className="card">
      <div className="sim">
        <div className="sim-title">
          <span>Comunicación con parada y espera</span>
          <Pill tone={tono}>{ESTADOS[fase]}</Pill>
        </div>

        <div className="devices">
          <div className="device">
            <span className="dev-icon">
              <Monitor size={16} />
            </span>
            <strong>Emisor</strong>
            <small>Búfer: trama {intento}</small>
          </div>

          <div className="channel" aria-label="Canal entre emisor y receptor">
            <div className="lane top">
              <span className="lane-line" />
              <span className="lane-label">TRAMA →</span>
              {(fase === 'enviando' || fase === 'reenvio') && (
                <span className="packet" key={`${fase}-${intento}`}>
                  TRAMA {intento}
                </span>
              )}
            </div>

            <div className="lane bottom">
              <span className="lane-line" />
              <span className="lane-label">← ACK / NACK</span>
              {fase === 'nack' && (
                <span className="packet rev nack" key={`nack-${intento}`}>
                  NACK
                </span>
              )}
              {fase === 'ack' && (
                <span className="packet rev ack" key={`ack-${intento}`}>
                  ACK
                </span>
              )}
            </div>
          </div>

          <div className="device">
            <span className="dev-icon">
              <Radio size={16} />
            </span>
            <strong>Receptor</strong>
            <small>
              {fase === 'nack'
                ? 'Error detectado'
                : fase === 'ack' || fase === 'listo'
                  ? 'Trama válida'
                  : 'Esperando trama'}
            </small>
          </div>
        </div>

        <div className="btn-row" style={{ marginTop: 12 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => iniciar(false)}
            disabled={enCurso}
          >
            <Play size={15} /> Iniciar transmisión
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={() => iniciar(true)}
            disabled={enCurso}
          >
            <AlertTriangle size={15} /> Simular error
          </button>
          <button type="button" className="btn" onClick={reiniciar}>
            <RotateCcw size={15} /> Reiniciar
          </button>
        </div>
      </div>

      <Result tone={fase === 'listo' ? 'ok' : fase === 'nack' ? 'bad' : ''}>
        {log.length === 0 ? (
          <p className="hint">
            Pulsa «Iniciar transmisión» para un envío correcto o «Simular error» para ver la
            retransmisión.
          </p>
        ) : (
          <>
            <ul className="log" style={{ marginTop: 0 }}>
              {log.map((texto, indice) => (
                <li key={indice}>{texto}</li>
              ))}
            </ul>
            {fase === 'listo' && (
              <p style={{ marginTop: 8 }}>
                <strong>Resultado:</strong> el emisor recibió la confirmación ACK y liberó
                el búfer. La trama llegó completa al receptor.
              </p>
            )}
          </>
        )}
      </Result>
    </div>
  )
}
