import { Activity, AlertTriangle, Info } from 'lucide-react'

export function PageHeader({ eyebrow, title, lead, chips = [] }) {
  return (
    <header className="page-head">
      <span className="eyebrow">{eyebrow}</span>
      <h1 className="page-title">{title}</h1>
      {lead && <p className="page-lead">{lead}</p>}
      {chips.length > 0 && (
        <div className="chips">
          {chips.map((chip) => (
            <span className="chip" key={chip}>
              {chip}
            </span>
          ))}
        </div>
      )}
    </header>
  )
}

export function Card({ title, icon: Icon, aside, children, className = '' }) {
  return (
    <section className={`card ${className}`}>
      {(title || aside) && (
        <div className="card-head">
          {title && (
            <h3 className="card-title">
              {Icon && <Icon size={16} />}
              {title}
            </h3>
          )}
          {aside}
        </div>
      )}
      {children}
    </section>
  )
}

export function Field({ label, hint, children }) {
  return (
    <label className="field">
      <span className="label">{label}</span>
      {children}
      {hint && <span className="hint">{hint}</span>}
    </label>
  )
}

export function Result({ tone = '', title = 'Resultado', children }) {
  return (
    <div className={`result ${tone}`}>
      <div className="result-title">
        <Activity size={13} /> {title}
      </div>
      {children}
    </div>
  )
}

export function ErrorBox({ children }) {
  return (
    <p className="error" role="alert">
      <AlertTriangle size={14} />
      <span>{children}</span>
    </p>
  )
}

export function Note({ children }) {
  return (
    <div className="note">
      <Info size={15} />
      <div>{children}</div>
    </div>
  )
}

export function Pill({ tone = '', children }) {
  return <span className={`pill ${tone}`}>{children}</span>
}

export function BitRow({
  value,
  onToggle,
  changed = [],
  active = -1,
  showPositions = false,
  kindAt,
  ariaLabel,
}) {
  return (
    <div className="bit-row" aria-label={ariaLabel}>
      {[...value].map((bit, index) => {
        const classes = ['bit', bit === '1' ? 'one' : 'zero']
        if (changed.includes(index)) classes.push('changed')
        if (index === active) classes.push('active')
        return (
          <div className="bit-col" key={index}>
            {showPositions && <span className="bit-pos">{index + 1}</span>}
            {onToggle ? (
              <button
                type="button"
                className={classes.join(' ')}
                onClick={() => onToggle(index)}
                title={`Bit ${index + 1}: ${bit}. Clic para cambiar.`}
              >
                {bit}
              </button>
            ) : (
              <span className={classes.join(' ')}>{bit}</span>
            )}
            {kindAt && <span className="bit-kind">{kindAt(index)}</span>}
          </div>
        )
      })}
    </div>
  )
}
