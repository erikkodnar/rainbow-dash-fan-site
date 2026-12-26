const FACTS = [
  'Rainbow Dash is a cheerleader and a natural leader.',
  'Her name reflects her vibrant, rainbow-like personality.',
  'She is known for being confident, friendly, and full of energy.',
  'Rainbow Dash is a symbol of confidence and positivity in My Little Pony.',
  'She brings cheer to her friends and leads by example.',
]

export function FunFacts() {
  return (
    <section className="funfacts">
      <h2>Fun Facts</h2>
      <ul className="funfacts-list">
        {FACTS.map((f, i) => (
          <li key={i} className="funfact-item">
            <span className="funfact-icon">★</span>
            <span className="funfact-text">{f}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
