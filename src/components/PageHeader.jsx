import { Link } from 'react-router-dom'
import { Reveal } from '../hooks.jsx'
import Btn from './Btn.jsx'

export default function PageHeader({ crumb, title, em, text, image, alt, cta = false }) {
  return (
    <section className="ph">
      <div className="wrap">
        <div className="crumb"><Link to="/">Home</Link> / {crumb}</div>
        <div className={image ? 'phg' : ''}>
          <div>
            <h1>{title}{em && <em>{em}</em>}</h1>
            <p className="lead">{text}</p>
            {cta && (
              <div className="btns">
                <Btn to="/contact">Get a free quote</Btn>
                <Btn to="/services" variant="btn-g">All LivinSolutions</Btn>
              </div>
            )}
          </div>
          {image && <Reveal className="arch"><img src={image} alt={alt} /></Reveal>}
        </div>
      </div>
    </section>
  )
}
