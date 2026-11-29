import { PageHeader } from '../components/ui'
import Topic from '../components/Topic'
import Arq from '../sims/Arq'
import Hamming from '../sims/Hamming'
import DistanciaHamming from '../sims/DistanciaHamming'

export default function Correccion() {
  return (
    <>
      <PageHeader
        eyebrow="Módulo 4"
        title="Corrección de errores"
        lead="ARQ, código Hamming y distancia de Hamming. Cómo se recupera la información cuando la detección encuentra un error."
        chips={['ARQ', 'Código Hamming', 'Distancia Hamming']}
      />

      <Topic
        id="arq"
        number="4.1"
        title="ARQ · Corrección hacia atrás"
        lead="Parada y espera con ACK y NACK."
        concept="La corrección hacia atrás o ARQ combina la detección de errores con la retransmisión. El receptor que detecta un error solicita al emisor que vuelva a enviar la trama."
        how={
          <ul className="list">
            <li>
              <strong>Envío:</strong> el emisor transmite una trama y la conserva en un búfer
              mientras espera la respuesta.
            </li>
            <li>
              <strong>Confirmación:</strong> si la trama llega correcta, el receptor responde
              ACK; si contiene un error, responde NACK.
            </li>
            <li>
              <strong>Retransmisión:</strong> al recibir NACK, el emisor vuelve a enviar la
              trama guardada. Al recibir ACK, libera el búfer y continúa con la siguiente.
            </li>
            <li>
              <strong>Temporizador:</strong> si no llega ACK ni NACK antes de que venza el
              tiempo, el emisor retransmite. Si la situación se repite varias veces, aborta la
              comunicación.
            </li>
          </ul>
        }
        conclusion="ARQ es sencillo y fiable, pero cada retransmisión consume tiempo. Es la estrategia de corrección hacia atrás: primero se detecta el error y luego se recupera la trama."
      >
        <Arq />
      </Topic>

      <Topic
        id="hamming"
        number="4.2"
        title="Código Hamming"
        lead="Detección y corrección de un bit mediante paridad."
        concept="El código Hamming es un código autocorrector. Agrega bits de paridad en posiciones estratégicas para detectar y corregir un error sin necesidad de retransmisión."
        how={
          <ul className="list">
            <li>
              <strong>Bits de paridad:</strong> para m bits de datos se agregan r bits de
              paridad, con la condición <span className="mono">2^r ≥ m + r + 1</span>.
            </li>
            <li>
              <strong>Posiciones:</strong> los bits de paridad ocupan las posiciones 1, 2, 4,
              8…; el resto se usa para los datos.
            </li>
            <li>
              <strong>Cobertura:</strong> cada bit de paridad revisa las posiciones que tienen
              ese bit encendido en su número. Por ejemplo, p1 revisa 1, 3, 5, 7…
            </li>
            <li>
              <strong>Síndrome:</strong> el receptor hace XOR de las posiciones que contienen
              un 1. Si el resultado es 0, no hay error; si es distinto de 0, indica la
              posición del bit dañado y permite corregirlo.
            </li>
          </ul>
        }
        conclusion="Hamming corrige un error de un bit sin retransmitir. Con dos o más errores el síndrome puede señalar una posición incorrecta, por eso se usa en canales con baja tasa de error."
      >
        <Hamming />
      </Topic>

      <Topic
        id="distancia-hamming"
        number="4.3"
        title="Distancia de Hamming"
        lead="Cuántas posiciones cambian entre dos cadenas."
        concept="La distancia de Hamming es el número de posiciones en las que dos cadenas binarias de igual longitud difieren. Mide qué tan distintas son entre sí."
        how={
          <ul className="list">
            <li>
              <strong>Comparación:</strong> se revisan las dos cadenas posición por posición y
              se cuentan las diferencias.
            </li>
            <li>
              <strong>Interpretación:</strong> una distancia de 0 indica cadenas idénticas;
              una distancia de 3 indica que cambian tres bits.
            </li>
            <li>
              <strong>Capacidad del código:</strong> si la distancia mínima entre palabras
              válidas es d, se pueden detectar hasta d − 1 errores y corregir hasta
              ⌊(d − 1) / 2⌋.
            </li>
          </ul>
        }
        conclusion="La distancia de Hamming permite comparar palabras y estimar la capacidad de un código. Cuanto mayor es la distancia mínima, más errores puede detectar y corregir el sistema."
      >
        <DistanciaHamming />
      </Topic>
    </>
  )
}
