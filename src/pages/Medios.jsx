import { PageHeader } from '../components/ui'
import Topic from '../components/Topic'
import ParTrenzado from '../sims/ParTrenzado'
import Fibra from '../sims/Fibra'
import Snell from '../sims/Snell'

export default function Medios() {
  return (
    <>
      <PageHeader
        eyebrow="Módulo 2"
        title="Medios guiados"
        lead="Medios físicos que conducen la señal: el par trenzado y la fibra óptica. Incluye el recorrido de la luz en la fibra y el cálculo de la Ley de Snell."
        chips={['Par trenzado', 'Fibra óptica', 'Reflexión y refracción']}
      />

      <Topic
        id="par-trenzado"
        number="2.1"
        title="Par trenzado"
        lead="UTP, STP, FTP y FSTP."
        concept="El par trenzado es el medio guiado más antiguo y el más utilizado. Consiste en dos alambres de cobre aislados, de aproximadamente 1 mm, entrelazados en forma helicoidal."
        how={
          <ul className="list">
            <li>
              <strong>¿Por qué se trenza?</strong> Dos cables paralelos se comportan como una
              antena simple; al entrelazarlos, las interferencias afectan a ambos conductores
              por igual y se cancelan en el receptor.
            </li>
            <li>
              <strong>UTP:</strong> par trenzado sin blindaje. Impedancia de 100 Ω, bajo costo
              y fácil instalación; produce más errores a altas velocidades y tiene limitaciones
              de distancia sin regenerar la señal.
            </li>
            <li>
              <strong>STP:</strong> blindaje individual en cada par. Impedancia de 150 Ω y
              mayor inmunidad, aunque es más caro y menos flexible.
            </li>
            <li>
              <strong>FTP:</strong> pantalla conductora global en forma de lámina. Impedancia
              de 120 Ω; mejora la protección frente a interferencias.
            </li>
            <li>
              <strong>FSTP:</strong> combina blindaje por par y malla global. Es el más
              protegido, el más costoso y el más rígido.
            </li>
            <li>
              <strong>Categorías:</strong> Cat 5e, Cat 6, Cat 6a, Cat 7 y Cat 8 definen el
              ancho de banda y la velocidad que soporta el cable.
            </li>
          </ul>
        }
        conclusion="El blindaje mejora la inmunidad a cambio de costo y rigidez. UTP es suficiente para la mayoría de las redes locales; STP, FTP y FSTP se reservan para entornos con más interferencias o mayores velocidades."
      >
        <ParTrenzado />
      </Topic>

      <Topic
        id="fibra-optica"
        number="2.2"
        title="Fibra óptica"
        lead="Monomodo y multimodo."
        concept="La fibra óptica es un hilo muy fino de vidrio o material plástico que guía pulsos de luz. Cada pulso representa los datos que se transmiten. Es el medio con mayor ancho de banda y alcance."
        how={
          <ul className="list">
            <li>
              <strong>Confinamiento:</strong> la luz queda atrapada en el núcleo por reflexión
              total interna, porque el núcleo tiene un índice de refracción mayor que el
              revestimiento. La fuente puede ser un LED o un diodo láser.
            </li>
            <li>
              <strong>Multimodo de índice escalonado:</strong> núcleo de 50 a 62.5 µm. Los
              rayos rebotan en zigzag y llegan en instantes distintos, lo que produce alta
              dispersión modal. Se usa en distancias menores a 2 km.
            </li>
            <li>
              <strong>Multimodo de índice gradual:</strong> el índice de refracción cambia
              gradualmente dentro del núcleo. Los rayos se curvan y llegan más juntos, con
              menor dispersión modal.
            </li>
            <li>
              <strong>Monomodo:</strong> núcleo de 8.3 a 10 µm que solo permite un modo de
              propagación. La luz viaja paralela al eje; alcanza hasta 400 km y decenas de
              Gbit/s.
            </li>
          </ul>
        }
        conclusion="El tamaño del núcleo y el perfil del índice determinan cuántos caminos sigue la luz. Menos modos significa menos dispersión y mayor alcance; más modos abarata el equipo, pero limita la distancia."
      >
        <Fibra />
      </Topic>

      <Topic
        id="snell"
        number="2.3"
        title="Reflexión, refracción y Ley de Snell"
        lead="El cálculo del ángulo refractado y la reflexión total interna."
        concept="Cuando la luz pasa de un medio a otro con distinto índice de refracción, cambia de dirección. Ese cambio se describe con la Ley de Snell."
        how={
          <ul className="list">
            <li>
              <strong>Ley de Snell:</strong> <span className="mono">n₁ · sen θ₁ = n₂ · sen θ₂</span>,
              donde n₁ y n₂ son los índices de refracción y θ₁ y θ₂ los ángulos respecto a la
              normal.
            </li>
            <li>
              <strong>Reflexión total interna:</strong> si n₁ &gt; n₂ y el ángulo de
              incidencia supera el ángulo crítico, no existe refracción: toda la luz se
              refleja y queda dentro del primer medio.
            </li>
            <li>
              <strong>Ángulo crítico:</strong> <span className="mono">θc = arcsen(n₂ / n₁)</span>.
              Solo existe cuando el primer medio tiene mayor índice que el segundo.
            </li>
            <li>
              <strong>En la fibra:</strong> este fenómeno es el que mantiene la luz confinada
              en el núcleo y permite transmitir datos a larga distancia.
            </li>
          </ul>
        }
        conclusion="La Ley de Snell permite calcular el ángulo refractado y predecir cuándo ocurre la reflexión total. Ese límite es lo que hace posible guiar la luz por la fibra óptica."
      >
        <Snell />
      </Topic>
    </>
  )
}
