import { Link } from 'react-router-dom'
import { NAV, CATEGORIES, CONTACT, MAPS_URL, waLink, WA_GENERAL, WA_SERVICES } from '../data.js'
import logoFull from '../assets/logo-full-light.png'
import Icon from './Icon.jsx'

export default function Footer() {
  const top = () => window.scrollTo({ top: 0, behavior: 'smooth' })
  return (
    <footer className="ft">
      <div className="wrap">
        <div className="ft-top">
          <div>
            <span className="ft-eyebrow">Electrical, HVAC and Solar</span>
            <h2>Got a job in mind? <em>Call us today.</em></h2>
          </div>
          <div className="ft-call">
            <a className="ft-big" href={`tel:${CONTACT.landline.tel}`}>{CONTACT.landline.show}</a>
            <div className="btns">
              <a className="btn btn-p" href={waLink(WA_SERVICES, CONTACT.waServices.num)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} />Services on WhatsApp</a>
              <a className="btn btn-g" href={waLink(WA_GENERAL, CONTACT.waProducts.num)} target="_blank" rel="noopener noreferrer"><Icon name="chat" size={18} />Materials on WhatsApp</a>
            </div>
          </div>
        </div>

        <div className="ft-grid">
          <div className="ft-brand">
            <div className="flogo"><img src={logoFull} alt="Nizam Al Bari: HVAC, Solar, Electromechanical" width="280" height="118" /></div>
            <p>Reliable electrical, HVAC, solar and electromechanical services, plus electrical building materials, for homes, businesses and industry.</p>
          </div>
          <nav aria-label="Pages">
            <h5>Explore</h5>
            {NAV.map((n) => <Link key={n.to} to={n.to}>{n.label}</Link>)}
          </nav>
          <nav aria-label="Services">
            <h5>LivinSolutions</h5>
            <Link to="/electromechanical">All Type Of Electrical Work</Link>
            {CATEGORIES.map((c) => <Link key={c.key} to={c.to}>{c.title}</Link>)}
          </nav>
          <div>
            <h5>Reach us</h5>
            {CONTACT.mobiles.map((m) => <a key={m.tel} href={`tel:${m.tel}`}>{m.show}</a>)}
            <a href={`tel:${CONTACT.landline.tel}`}>{CONTACT.landline.show} <small>landline</small></a>
            <span>{CONTACT.email}</span>
            <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">{CONTACT.city}</a>
            <span className="ft-hrs">{CONTACT.hours}</span>
          </div>
        </div>
      </div>

      <div className="ft-word" aria-hidden="true">Nizam Al Bari</div>

      <div className="wrap">
        <div className="ft-bar">
          <span>© {new Date().getFullYear()} Nizam Al Bari. All rights reserved.</span>
          <span>Electrical · HVAC · Solar · Electromechanical</span>
          <button type="button" onClick={top}>Back to top ↑</button>
        </div>
      </div>
    </footer>
  )
}
