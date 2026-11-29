import {
  ArrowLeftRight,
  ArrowRight,
  Cable,
  CheckCircle2,
  GraduationCap,
  ScanSearch,
  Wrench,
} from 'lucide-react'

const MODULOS = [
  {
    id: 'lineas',
    numero: '01',
    titulo: 'Transmisión en líneas',
    icono: ArrowLeftRight,
    descripcion:
      'Sentidos SPX, HDX y FDX, modos serie y paralelo, y sincronización asíncrona, síncrona e isócrona.',
    temas: ['Sentidos de transmisión', 'Modos de transmisión', 'Tipos de sincronización'],
  },
  {
    id: 'medios',
    numero: '02',
    titulo: 'Medios guiados',
    icono: Cable,
    descripcion:
      'Par trenzado UTP, STP, FTP y FSTP; fibra óptica monomodo y multimodo; reflexión, refracción y Ley de Snell.',
    temas: ['Par trenzado', 'Fibra óptica', 'Ley de Snell'],
  },
  {
    id: 'deteccion',
    numero: '03',
    titulo: 'Detección de errores',
    icono: ScanSearch,
    descripcion:
      'Verificación de redundancia vertical, longitudinal y cíclica con cálculos reales sobre tus datos.',
    temas: ['VRC', 'LRC', 'CRC'],
  },
  {
    id: 'correccion',
    numero: '04',
    titulo: 'Corrección de errores',
    icono: Wrench,
    descripcion:
      'Parada y espera con ACK y NACK, código Hamming con síndrome y distancia de Hamming.',
    temas: ['ARQ', 'Código Hamming', 'Distancia Hamming'],
  },
]

const PRACTICAS = [
  { titulo: 'Simplex, half-duplex y full-duplex', detalle: 'Módulo 1 · Sentidos' },
  { titulo: 'Transmisión serie y paralelo', detalle: 'Módulo 1 · Modos' },
  { titulo: 'Asíncrona, síncrona e isócrona', detalle: 'Módulo 1 · Sincronización' },
  { titulo: 'Tipos de par trenzado', detalle: 'Módulo 2 · Medios guiados' },
  { titulo: 'Trayectoria de la luz en la fibra', detalle: 'Módulo 2 · Fibra óptica' },
  { titulo: 'Ley de Snell y reflexión total', detalle: 'Módulo 2 · Refracción' },
  { titulo: 'VRC: paridad vertical', detalle: 'Módulo 3 · Detección' },
  { titulo: 'LRC: bloque y BCC', detalle: 'Módulo 3 · Detección' },
  { titulo: 'CRC: división polinómica', detalle: 'Módulo 3 · Detección' },
  { titulo: 'ARQ: ACK, NACK y retransmisión', detalle: 'Módulo 4 · Corrección' },
  { titulo: 'Código Hamming y síndrome', detalle: 'Módulo 4 · Corrección' },
  { titulo: 'Distancia de Hamming', detalle: 'Módulo 4 · Corrección' },
]

export default function Home() {
  return (
    <>
      <section className="hero">
        <span className="eyebrow">
          <GraduationCap size={14} /> Proyecto académico · Unidad 2
        </span>
        <h1 className="hero-title">NetLab</h1>
        <p className="hero-sub">Laboratorio Interactivo de Transmisión de Datos</p>
        <p className="hero-text">
          NetLab reúne los temas principales de la Unidad 2 en un solo lugar. Cada apartado
          incluye una explicación breve, una demostración interactiva y un resultado que se
          actualiza con los datos que introduzcas.
        </p>
        <div className="btn-row">
          <a className="btn btn-primary" href="#/lineas">
            Comenzar <ArrowRight size={16} />
          </a>
          <button
            type="button"
            className="btn"
            onClick={() =>
              document.getElementById('modulos')?.scrollIntoView({ behavior: 'smooth' })
            }
          >
            Ver módulos
          </button>
        </div>
        <div className="hero-meta">
          <span>
            <CheckCircle2 size={14} /> 4 módulos
          </span>
          <span>
            <CheckCircle2 size={14} /> 12 prácticas interactivas
          </span>
          <span>
            <CheckCircle2 size={14} /> Cálculos en el navegador
          </span>
        </div>
      </section>

      <section className="section" id="modulos">
        <div className="section-head">
          <h2>Módulos del laboratorio</h2>
          <p>Elige un tema para consultar la teoría y practicar.</p>
        </div>
        <div className="module-grid">
          {MODULOS.map((modulo) => {
            const Icono = modulo.icono
            return (
              <a className="module-card" href={`#/${modulo.id}`} key={modulo.id}>
                <div className="module-top">
                  <span className="module-icon">
                    <Icono size={18} />
                  </span>
                  <span className="module-num">{modulo.numero}</span>
                </div>
                <h3>{modulo.titulo}</h3>
                <p>{modulo.descripcion}</p>
                <span className="more">
                  Abrir módulo <ArrowRight size={14} />
                </span>
              </a>
            )
          })}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Qué puedes practicar</h2>
          <p>Doce herramientas con datos que puedes modificar.</p>
        </div>
        <div className="practice-grid">
          {PRACTICAS.map((practica) => (
            <div className="practice" key={practica.titulo}>
              <CheckCircle2 size={16} />
              <div>
                <strong>{practica.titulo}</strong>
                <span>{practica.detalle}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <h2>Cómo usar NetLab</h2>
          <p>La misma estructura en todos los temas.</p>
        </div>
        <div className="steps-home">
          <div className="step-home">
            <span className="num">1</span>
            <h3>Lee el concepto</h3>
            <p>
              Cada tema empieza con una definición breve y una explicación de su
              funcionamiento.
            </p>
          </div>
          <div className="step-home">
            <span className="num">2</span>
            <h3>Experimenta</h3>
            <p>
              Cambia los datos, inicia las simulaciones y altera bits para observar qué
              ocurre.
            </p>
          </div>
          <div className="step-home">
            <span className="num">3</span>
            <h3>Revisa el resultado</h3>
            <p>
              El panel de resultado explica lo que ocurrió y refuerza la conclusión del
              tema.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
