import { Reveal } from '../hooks.jsx'

export default function SectionHead({ eyebrow, title, sub, action }) {
  return (
    <Reveal className="shead">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {sub && <p className="sub">{sub}</p>}
      </div>
      {action}
    </Reveal>
  )
}
