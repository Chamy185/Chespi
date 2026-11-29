export default function Topic({ id, number, title, lead, concept, how, children, conclusion }) {
  return (
    <section className="topic" id={id}>
      <div className="topic-head">
        <span className="topic-num">{number}</span>
        <h2>{title}</h2>
      </div>
      {lead && <p className="topic-intro">{lead}</p>}

      <div className="step">
        <div className="step-label">
          <span>1</span>Concepto
        </div>
        <div className="step-body">
          {typeof concept === 'string' ? <p>{concept}</p> : concept}
        </div>
      </div>

      <div className="step">
        <div className="step-label">
          <span>2</span>Funcionamiento
        </div>
        <div className="step-body">{how}</div>
      </div>

      <div className="step">
        <div className="step-label">
          <span>3</span>Demostración
        </div>
        <div className="step-body">{children}</div>
      </div>

      <div className="step">
        <div className="step-label">
          <span>4</span>Conclusión
        </div>
        <div className="step-body">
          <p>{conclusion}</p>
        </div>
      </div>
    </section>
  )
}
