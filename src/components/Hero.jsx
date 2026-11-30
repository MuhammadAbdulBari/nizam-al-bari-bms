import { Reveal } from '../hooks.jsx'
import { IMAGES, ALT, CONTACT } from '../data.js'
import Btn from './Btn.jsx'

const FACTS = [
  ['LivinSolutions', 'Electrical, HVAC, Solar'],
  ['Response', '24/7 emergency'],
  ['Based in', 'Karachi, PK'],
  ['Quote', 'Free site assessment'],
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="wrap">
        <div className="hero-g">
          <div>
            <Reveal as="span" className="kicker">Electrical, HVAC, Solar and Electromechanical in {CONTACT.city.split(',')[0]}</Reveal>
            <h1 className="h1x"><span className="ln"><i>All type of</i></span><span className="ln"><i>electrical work,</i></span><span className="ln"><i><em>engineered to last.</em></i></span></h1>
            <Reveal as="p" className="lead" delay={120}>
              Nizam Al Bari handles all type of electrical work and installs, services and repairs HVAC, solar and electromechanical systems, and supplies the electrical building materials and parts to keep them running.
            </Reveal>
            <Reveal className="btns" delay={180}>
              <Btn to="/contact">Request a quote</Btn>
              <Btn to="/services" variant="btn-g">LivinSolutions</Btn>
            </Reveal>
          </div>
          <Reveal className="collage" delay={100}>
            <div className="a1"><img src={IMAGES.hvac} alt={ALT.hvac} /></div>
            <div className="a2x"><img src={IMAGES.electrical} alt={ALT.electrical} /></div>
            <div className="b247"><b>24/7</b><span>Emergency<br />service</span></div>
            <div className="hot">
              <b>Call us now</b>
              {CONTACT.mobiles.map((m) => <a key={m.tel} href={`tel:${m.tel}`}>{m.show}</a>)}
              <a href={`tel:${CONTACT.landline.tel}`}>{CONTACT.landline.show} <small>landline</small></a>
            </div>
          </Reveal>
        </div>
        <Reveal className="facts" delay={100}>
          {FACTS.map(([label, value]) => (
            <div key={label}><span>{label}</span><b>{value}</b></div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
