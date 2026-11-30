const WORDS = ['All type of electrical work', 'HVAC', 'Solar', 'Electromechanical', 'Generators & UPS', 'Control panels', 'Electrical building materials']

/** One slow ticker between the hero and the services. */
export default function Marquee() {
  const row = WORDS.map((w) => <span key={w}>{w}</span>)
  return (
    <div className="mq" aria-hidden="true"><div>{row}{row}</div></div>
  )
}
