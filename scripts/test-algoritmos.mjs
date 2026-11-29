import {
  parityBit,
  parityCheck,
  columnParity,
  crcCompute,
  crcVerify,
  hammingEncode,
  hammingSyndrome,
  hammingDistance,
  toggleBitAt,
} from '../src/lib/bits.js'

let failures = 0

function check(name, received, expected) {
  const ok = JSON.stringify(received) === JSON.stringify(expected)
  if (!ok) {
    failures += 1
    console.error(`FALLO · ${name}`)
    console.error('  esperado:', expected)
    console.error('  recibido:', received)
  } else {
    console.log(`OK    · ${name}`)
  }
}

// VRC
check('paridad par de 1011001', parityBit('1011001', 'par'), '0')
check('paridad impar de 1011001', parityBit('1011001', 'impar'), '1')
check('verificación correcta', parityCheck('10110010', 'par'), true)
check('verificación con error', parityCheck('10110011', 'par'), false)

// LRC
check('paridad por columna', columnParity(['1011', '1100', '0110'], 'par'), '0001')

// CRC
const crc = crcCompute('1010', '1101')
check('grado del generador', crc.degree, 3)
check('mensaje aumentado', crc.augmented, '1010000')
check('residuo CRC', crc.remainder, '001')
check('trama CRC', crc.frame, '1010001')
check('verificación CRC sin error', crcVerify(crc.frame, '1101').remainder, '000')
check('verificación CRC con error', crcVerify(toggleBitAt(crc.frame, 2), '1101').remainder === '000', false)

// Hamming
const hamming = hammingEncode('1101')
check('palabra Hamming de 1101', hamming.code, '1010101')
check('síndrome sin error', hammingSyndrome(hamming.code), 0)
check('síndrome con error en posición 3', hammingSyndrome(toggleBitAt(hamming.code, 2)), 3)
check('síndrome con error en posición 7', hammingSyndrome(toggleBitAt(hamming.code, 6)), 7)

// Distancia Hamming
check('distancia 1', hammingDistance('1010101', '1110101').distance, 1)
check('distancia 6', hammingDistance('1010101', '0001010').distance, 6)

if (failures > 0) {
  console.error(`\n${failures} prueba(s) fallaron.`)
  process.exit(1)
}
console.log('\nTodas las pruebas pasaron.')
