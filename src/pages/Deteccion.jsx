import { PageHeader } from '../components/ui'
import Topic from '../components/Topic'
import Vrc from '../sims/Vrc'
import Lrc from '../sims/Lrc'
import Crc from '../sims/Crc'

export default function Deteccion() {
  return (
    <>
      <PageHeader
        eyebrow="Módulo 3"
        title="Detección de errores"
        lead="Un error es una alteración que hace que el mensaje recibido no sea idéntico al transmitido. VRC, LRC y CRC agregan información de control para que el receptor pueda comprobarlo."
        chips={['VRC', 'LRC', 'CRC']}
      />

      <Topic
        id="vrc"
        number="3.1"
        title="VRC · Verificación de Redundancia Vertical"
        lead="Un bit de paridad por cada byte."
        concept="VRC agrega un bit de paridad a cada byte. El bit se elige para que el total de unos sea par o impar, según el criterio definido."
        how={
          <ul className="list">
            <li>
              <strong>Cálculo:</strong> se cuentan los bits en 1 del byte. Con paridad par, el
              bit de paridad completa un número par de unos; con paridad impar, completa un
              número impar.
            </li>
            <li>
              <strong>Comprobación:</strong> el receptor vuelve a contar los unos de la trama
              recibida. Si el criterio no se cumple, detecta que hubo un error.
            </li>
            <li>
              <strong>Alcance:</strong> detecta cualquier número impar de bits alterados. No
              corrige y su eficiencia es del 50 %, porque uno de los 8 bits se dedica al
              control.
            </li>
          </ul>
        }
        conclusion="VRC es simple y barato, pero su capacidad es limitada: un número par de errores puede pasar inadvertido. Sirve como primera comprobación, no como única protección."
      >
        <Vrc />
      </Topic>

      <Topic
        id="lrc"
        number="3.2"
        title="LRC · Verificación de Redundancia Longitudinal"
        lead="Paridad por columnas y carácter BCC."
        concept="LRC calcula la paridad por columnas sobre un bloque de caracteres y reúne los resultados en un carácter de comprobación llamado BCC (Block Check Character)."
        how={
          <ul className="list">
            <li>
              <strong>Organización:</strong> los datos se acomodan en filas y columnas, con
              la misma cantidad de bits por fila.
            </li>
            <li>
              <strong>Cálculo:</strong> se toma el i-ésimo bit de cada fila y se calcula su
              paridad. El resultado es el i-ésimo bit del BCC.
            </li>
            <li>
              <strong>Envío:</strong> el BCC se agrega al final del bloque. El receptor
              recalcula la paridad de cada columna y la compara con el BCC recibido.
            </li>
            <li>
              <strong>Alcance:</strong> detecta mejor las ráfagas que VRC, pero tampoco
              corrige. Dos errores en la misma columna pueden anularse.
            </li>
          </ul>
        }
        conclusion="LRC revisa el bloque completo en lugar de cada byte por separado. Es más robusto que VRC, aunque sigue dependiendo de la paridad y no puede corregir por sí mismo."
      >
        <Lrc />
      </Topic>

      <Topic
        id="crc"
        number="3.3"
        title="CRC · Verificación de Redundancia Cíclica"
        lead="División polinómica con XOR."
        concept="CRC trabaja a nivel de mensaje. Trata los bits como coeficientes de un polinomio y los divide entre un polinomio generador; el residuo se agrega como información de control."
        how={
          <ul className="list">
            <li>
              <strong>Grado:</strong> el grado del generador es su cantidad de bits menos uno.
              Por ejemplo, 1101 tiene grado 3.
            </li>
            <li>
              <strong>Preparación:</strong> se agregan al mensaje tantos ceros como el grado
              del generador.
            </li>
            <li>
              <strong>División:</strong> se divide con XOR (módulo 2): se alinea el generador
              bajo el primer 1 del dividendo y se repite el proceso. El residuo final tiene
              tantos bits como el grado.
            </li>
            <li>
              <strong>Trama:</strong> el residuo se añade al mensaje original. El receptor
              divide la trama recibida entre el mismo generador; si el residuo es cero, no
              detecta error.
            </li>
          </ul>
        }
        conclusion="CRC es el método más potente de los tres para detectar ráfagas de errores. No corrige por sí solo: cuando el residuo no es cero, el receptor solicita la retransmisión."
      >
        <Crc />
      </Topic>
    </>
  )
}
