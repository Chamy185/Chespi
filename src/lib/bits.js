/**
 * Utilidades binarias compartidas por las herramientas de NetLab.
 * Todas las operaciones se ejecutan en el navegador y devuelven datos reales.
 */

export const isBinary = (value) => /^[01]+$/.test(value)

export const cleanBits = (value) => value.replace(/[^01]/g, '')

export const countOnes = (value) =>
  [...value].reduce((total, bit) => total + (bit === '1' ? 1 : 0), 0)

export const toggleBitAt = (value, index) =>
  value
    .split('')
    .map((bit, i) => (i === index ? (bit === '1' ? '0' : '1') : bit))
    .join('')

/**
 * Bit de paridad para un conjunto de bits.
 * - par: el total de unos (datos + paridad) debe ser par.
 * - impar: el total de unos (datos + paridad) debe ser impar.
 */
export function parityBit(bits, mode) {
  const ones = countOnes(bits)
  return mode === 'par' ? String(ones % 2) : String(ones % 2 === 0 ? 1 : 0)
}

/** Comprueba si una trama completa (datos + paridad) cumple el criterio. */
export function parityCheck(frame, mode) {
  const ones = countOnes(frame)
  return mode === 'par' ? ones % 2 === 0 : ones % 2 === 1
}

/** Paridad por columna para un bloque de filas binarias (LRC). */
export function columnParity(rows, mode) {
  const width = rows[0].length
  const result = []
  for (let col = 0; col < width; col += 1) {
    const column = rows.map((row) => row[col]).join('')
    result.push(parityBit(column, mode))
  }
  return result.join('')
}

/** Valida y separa un bloque escrito por el usuario. */
export function parseBlock(text, { maxRows = 8, maxCols = 16 } = {}) {
  const rows = text
    .split('\n')
    .map((row) => row.trim())
    .filter((row) => row.length > 0)

  if (rows.length === 0) return { error: 'Escribe al menos una fila de bits.' }
  if (rows.some((row) => !isBinary(row))) {
    return { error: 'Cada fila debe contener únicamente 0 y 1, sin espacios.' }
  }
  const width = rows[0].length
  if (rows.some((row) => row.length !== width)) {
    return { error: 'Todas las filas deben tener la misma cantidad de bits.' }
  }
  if (rows.length > maxRows) {
    return { error: `Usa como máximo ${maxRows} filas para mantener legible la tabla.` }
  }
  if (width > maxCols) {
    return { error: `Usa como máximo ${maxCols} columnas para mantener legible la tabla.` }
  }
  return { rows, width }
}

/**
 * División binaria módulo 2 (XOR) usada por CRC.
 * Devuelve el residuo y el detalle de cada paso aplicado.
 */
export function crcDivide(dividend, divisor) {
  const work = dividend.split('')
  const divisorLength = divisor.length
  const steps = []

  for (let i = 0; i <= work.length - divisorLength; i += 1) {
    if (work[i] !== '1') continue

    const before = work.join('')
    for (let j = 0; j < divisorLength; j += 1) {
      work[i + j] = work[i + j] === divisor[j] ? '0' : '1'
    }
    steps.push({
      position: i,
      before,
      after: work.join(''),
      alignedDivisor: ' '.repeat(i) + divisor,
    })
  }

  const remainder = work.slice(work.length - (divisorLength - 1)).join('')
  return { remainder, steps, result: work.join('') }
}

/** Calcula la trama CRC completa a partir del mensaje y el generador. */
export function crcCompute(message, generator) {
  const degree = generator.length - 1
  const augmented = message + '0'.repeat(degree)
  const { remainder, steps } = crcDivide(augmented, generator)
  return {
    degree,
    augmented,
    remainder,
    frame: message + remainder,
    steps,
  }
}

/** Verifica una trama recibida dividiéndola entre el polinomio generador. */
export function crcVerify(frame, generator) {
  return crcDivide(frame, generator)
}

/**
 * Código Hamming con paridad par.
 * Los bits de paridad ocupan las posiciones 1, 2, 4, 8...
 */
export function hammingEncode(info) {
  const dataLength = info.length
  let parityCount = 1
  while (2 ** parityCount < dataLength + parityCount + 1) parityCount += 1

  const totalLength = dataLength + parityCount
  const parityPositions = Array.from({ length: parityCount }, (_, i) => 2 ** i)
  const code = new Array(totalLength).fill('0')

  let dataIndex = 0
  for (let position = 1; position <= totalLength; position += 1) {
    if (!parityPositions.includes(position)) {
      code[position - 1] = info[dataIndex]
      dataIndex += 1
    }
  }

  const details = parityPositions.map((parityPosition) => {
    const covered = []
    for (let position = 1; position <= totalLength; position += 1) {
      if (position !== parityPosition && (position & parityPosition) !== 0) {
        covered.push(position)
      }
    }
    const values = covered.map((position) => code[position - 1])
    const bit = String(values.reduce((acc, value) => acc ^ Number(value), 0))
    code[parityPosition - 1] = bit
    return { position: parityPosition, covered, values, bit }
  })

  return {
    code: code.join(''),
    totalLength,
    dataLength,
    parityCount,
    parityPositions,
    details,
  }
}

/** Síndrome de Hamming: XOR de las posiciones que contienen un 1. */
export function hammingSyndrome(received) {
  let syndrome = 0
  for (let position = 1; position <= received.length; position += 1) {
    if (received[position - 1] === '1') syndrome ^= position
  }
  return syndrome
}

/** Distancia de Hamming entre dos cadenas de igual longitud. */
export function hammingDistance(a, b) {
  const differences = []
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) differences.push(i)
  }
  return { distance: differences.length, differences }
}
