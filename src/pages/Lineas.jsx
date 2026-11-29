import { PageHeader } from '../components/ui'
import Topic from '../components/Topic'
import Sentidos from '../sims/Sentidos'
import Modos from '../sims/Modos'
import Sincronizacion from '../sims/Sincronizacion'

export default function Lineas() {
  return (
    <>
      <PageHeader
        eyebrow="Módulo 1"
        title="Transmisión en líneas"
        lead="Cómo viajan los datos por un enlace: la dirección del flujo, la forma de enviar los bits y el mecanismo que mantiene sincronizados al transmisor y al receptor."
        chips={[
          'Sentidos de transmisión',
          'Modos de transmisión',
          'Tipos de sincronización',
        ]}
      />

      <Topic
        id="sentidos"
        number="1.1"
        title="Sentidos de transmisión"
        lead="Simplex, half-duplex y full-duplex."
        concept="El sentido de transmisión define en qué dirección pueden viajar los datos entre dos dispositivos. No describe la velocidad, sino quién puede transmitir y en qué momento."
        how={
          <ul className="list">
            <li>
              <strong>Simplex (SPX):</strong> transmisión en una sola dirección. Un equipo
              transmite y el otro únicamente recibe. Ejemplo: un teclado que envía datos a la
              computadora.
            </li>
            <li>
              <strong>Half-duplex (HDX):</strong> ambos equipos pueden transmitir, pero no al
              mismo tiempo; se alternan. También se llama transmisión alternada. Ejemplo: un
              walkie-talkie.
            </li>
            <li>
              <strong>Full-duplex (FDX):</strong> ambos equipos transmiten y reciben de forma
              simultánea, normalmente con canales separados para cada dirección. Ejemplo: una
              llamada telefónica.
            </li>
          </ul>
        }
        conclusion="SPX solo permite un camino, HDX comparte el canal por turnos y FDX lo usa en ambos sentidos a la vez. El tipo elegido determina el rendimiento y la complejidad del enlace."
      >
        <Sentidos />
      </Topic>

      <Topic
        id="modos"
        number="1.2"
        title="Modos de transmisión"
        lead="Transmisión en serie y en paralelo."
        concept="El modo de transmisión describe cómo se envían los bits que forman cada carácter: uno detrás de otro por un solo canal (serie) o todos a la vez por canales separados (paralelo)."
        how={
          <ul className="list">
            <li>
              <strong>Serie:</strong> la transmisión se realiza por un único canal de enlace
              y es secuencial. Es económica y permite distancias largas, aunque tarda más por
              carácter. Es la base de los puertos serie.
            </li>
            <li>
              <strong>Paralelo:</strong> los n bits que componen cada byte se envían
              simultáneamente por líneas separadas o por frecuencias distintas sobre la misma
              línea. Es más rápido, pero requiere más conductores y solo es práctico en
              distancias cortas.
            </li>
          </ul>
        }
        conclusion="La serie prioriza economía y distancia; el paralelo prioriza velocidad a corta distancia. Por eso la mayoría de los enlaces de datos utilizan transmisión serie."
      >
        <Modos />
      </Topic>

      <Topic
        id="sincronizacion"
        number="1.3"
        title="Tipos de sincronización"
        lead="Asíncrona, síncrona e isócrona."
        concept="La sincronización permite al receptor saber dónde empieza y termina cada bit, cada carácter o cada bloque. Sin ella, los bits se interpretarían en posiciones incorrectas."
        how={
          <ul className="list">
            <li>
              <strong>Asíncrona:</strong> cada carácter se delimita con un bit de inicio (0)
              y uno de parada (1). Se usa de 1200 a 2400 baudios, en sentidos SPX y HDX. El
              equipo es económico, pero el rendimiento es bajo porque se envían bits de
              control por cada carácter.
            </li>
            <li>
              <strong>Síncrona:</strong> los relojes se sincronizan antes de transmitir y los
              datos viajan en bloques de 128 a 1024 bytes. Se usa en alta velocidad, en HDX y
              FDX, con un rendimiento que supera el 99 %.
            </li>
            <li>
              <strong>Isócrona:</strong> los datos se entregan en intervalos de tiempo
              regulares y garantizados. Es adecuada para audio y video en tiempo real, donde
              el retardo debe mantenerse constante.
            </li>
          </ul>
        }
        conclusion="La asíncrona es simple y económica; la síncrona es más eficiente para bloques grandes; la isócrona garantiza tiempos constantes. La elección depende del flujo de datos y del costo del equipo."
      >
        <Sincronizacion />
      </Topic>
    </>
  )
}
