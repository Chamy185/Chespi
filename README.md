# NetLab

**Laboratorio Interactivo de Transmisión de Datos — Unidad 2**

NetLab es una aplicación web académica que reúne los temas de la Unidad 2
«Medios de transmisión y sus características» en cuatro módulos con
explicaciones breves, simulaciones interactivas y cálculos reales que se
actualizan con los datos que introduce el usuario.

## Tecnologías

- React 18
- Vite 5
- JavaScript (JSX)
- CSS propio
- Iconos de `lucide-react`

No utiliza backend, base de datos, inicio de sesión, APIs externas ni
bibliotecas adicionales. Todos los cálculos se ejecutan en el navegador.

## Requisitos

- Node.js 18 o superior
- npm

## Instalación y ejecución

```bash
npm install
npm run dev
```

Vite mostrará en la terminal la dirección local, normalmente
`http://localhost:5173`.

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

La compilación se guarda en la carpeta `dist`.

## Módulos

### 1. Transmisión en líneas

- **Sentidos de transmisión:** simulación de simplex (SPX), half-duplex (HDX)
  y full-duplex (FDX) con paquetes animados y registro de la transmisión.
- **Modos de transmisión:** comparación entre transmisión serie y paralelo,
  con el recorrido de los bits y el tiempo por carácter.
- **Tipos de sincronización:** demostración de transmisión asíncrona, síncrona
  e isócrona, con sus bits de control y su rendimiento.

### 2. Medios guiados

- **Par trenzado:** selector UTP, STP, FTP y FSTP con corte transversal del
  cable, explicación del trenzado y ficha técnica de cada tipo.
- **Fibra óptica:** recorrido de la luz en fibra monomodo, multimodo de índice
  escalonado y multimodo de índice gradual.
- **Reflexión, refracción y Ley de Snell:** cálculo del ángulo refractado, del
  ángulo crítico y de la reflexión total interna a partir de los índices de
  refracción.

### 3. Detección de errores

- **VRC:** bit de paridad por byte, con paridad par o impar y trama recibida
  editable.
- **LRC:** paridad por columnas sobre un bloque de datos y carácter BCC.
- **CRC:** división polinómica módulo 2 (XOR), residuo, trama transmitida y
  comprobación en el receptor. Incluye el detalle de cada paso.

### 4. Corrección de errores

- **ARQ:** parada y espera con ACK, NACK, temporizador y retransmisión.
- **Código Hamming:** codificación, cálculo de los bits de paridad, síndrome y
  corrección de un bit alterado.
- **Distancia de Hamming:** comparación de dos cadenas y generación automática
  de ejemplos.

## Estructura del proyecto

```text
Unidad_2/
├── index.html
├── package.json
├── vite.config.js
├── scripts/
│   └── test-algoritmos.mjs
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── styles.css
    ├── components/
    │   ├── Layout.jsx
    │   ├── Topic.jsx
    │   └── ui.jsx
    ├── lib/
    │   └── bits.js
    ├── pages/
    │   ├── Home.jsx
    │   ├── Lineas.jsx
    │   ├── Medios.jsx
    │   ├── Deteccion.jsx
    │   └── Correccion.jsx
    └── sims/
        ├── Sentidos.jsx
        ├── Modos.jsx
        ├── Sincronizacion.jsx
        ├── ParTrenzado.jsx
        ├── Fibra.jsx
        ├── Snell.jsx
        ├── Vrc.jsx
        ├── Lrc.jsx
        ├── Crc.jsx
        ├── Arq.jsx
        ├── Hamming.jsx
        └── DistanciaHamming.jsx
```

## Estructura de cada tema

Todos los temas siguen el mismo recorrido:

1. **Concepto:** definición del tema.
2. **Funcionamiento:** cómo se aplica y qué elementos intervienen.
3. **Demostración:** simulación o herramienta interactiva con su panel de
   **Resultado**.
4. **Conclusión:** idea principal que resume el tema.

## Pruebas de los algoritmos

Los cálculos binarios (VRC, LRC, CRC, Hamming y distancia de Hamming) se
verifican con Node.js:

```bash
npm test
```

El script `scripts/test-algoritmos.mjs` comprueba, entre otros casos:

- Paridad par e impar de un mensaje.
- BCC de un bloque de datos.
- Residuo y trama CRC para el mensaje `1010` y el generador `1101`.
- Codificación Hamming de `1101` y localización del bit dañado.
- Distancia de Hamming entre cadenas.

## Uso

1. Abre la aplicación y elige un módulo desde la página de inicio o el menú
   lateral.
2. Lee el concepto y el funcionamiento del tema.
3. En la demostración, modifica los datos, inicia las simulaciones o altera
   bits con un clic.
4. Revisa el panel de resultado: se actualiza automáticamente y explica lo que
   ocurrió.

## Notas

- La navegación utiliza rutas con hash (`#/lineas`, `#/medios`,
  `#/deteccion`, `#/correccion`), por lo que funciona en cualquier servidor
  estático sin configuración adicional.
- Las entradas se validan y los errores se muestran junto al campo
  correspondiente.
- El diseño es responsive y está pensado para lectura académica en escritorio
  y en dispositivos móviles.
