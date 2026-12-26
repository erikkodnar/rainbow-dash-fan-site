import { useState } from 'react'

const FACTS = [
  { label: 'Character', value: 'Rainbow Dash — a cheerleader and leader' },
  { label: 'Role', value: 'Cheerleader, friend, and confident pony' },
  { label: 'Personality', value: 'Confident, cheerful, and full of energy' },
  { label: 'Abilities', value: 'Leadership, teamwork, and a rainbow of confidence' },
]

export function About() {
  const [open, setOpen] = useState(false)

  return (
    <section className="about">
      <h2>About Rainbow Dash</h2>
      <p>Rainbow Dash is one of the most beloved characters in My Little Pony. She is cheerful, confident, and always ready to lead the charge. This section gives you a quick look at who she is.</p>
      <div className="about-grid">
        {FACTS.map((f, i) => (
          <div key={i} className="about-card">
            <span className="about-label">{f.label}</span>
            <span className="about-value">{f.value}</span>
          </div>
        ))}
      </div>
      <button className="about-toggle" onClick={() => setOpen(!open)}>
        {open ? 'Hide more details' : 'More details'}
      </button>
      {open && (
        <div className="about-details">
          <p>Rainbow Dash is a cheerleader who leads by example — she brings energy, encouragement, and a rainbow of confidence to her friends. Her personality is a reminder that confidence and kindness go hand in hand.</p>
        </div>
      )}
    </section>
  )
}
