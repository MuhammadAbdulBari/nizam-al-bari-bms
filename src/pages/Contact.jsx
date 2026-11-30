import { useState } from 'react'
import { usePageTitle, Reveal } from '../hooks.jsx'
import { CONTACT, MAPS_URL, DIRECTIONS_URL, WA_GENERAL, WA_SERVICES } from '../data.js'
import PageHeader from '../components/PageHeader.jsx'
import MapArt from '../components/MapArt.jsx'
import Icon from '../components/Icon.jsx'
import WaBtn from '../components/WaBtn.jsx'
import { Faq } from '../components/Sections.jsx'

const OPTIONS = ['Electrical', 'HVAC', 'Solar', 'Electromechanical', 'Electrical Building Materials']

export default function Contact() {
  usePageTitle('Contact | Nizam Al Bari')
  const [sent, setSent] = useState(false)
  const [service, setService] = useState('Electrical')
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  // TODO: connect to your backend / Formspree / EmailJS here.
  const submit = (e) => { e.preventDefault(); setSent(true) }

  const info = [
    ['mail', 'Email', CONTACT.email],
    ['phone', 'Mobile', CONTACT.mobiles.map((m) => <a key={m.tel} href={`tel:${m.tel}`}>{m.show}</a>)],
    ['phone', 'Landline', <a href={`tel:${CONTACT.landline.tel}`}>{CONTACT.landline.show}</a>],
    ['chat', 'WhatsApp services', CONTACT.waServices.show],
    ['chat', 'WhatsApp electrical building materials', CONTACT.waProducts.show],
    ['clock', 'Hours', CONTACT.hours],
    ['pin', 'Location', CONTACT.city],
  ]

  return (
    <>
      <PageHeader crumb="Contact" title="Let’s talk about " em="your project"
        text="Send a few details and we’ll come back with a free quote, or visit us using the map." />
      <section className="sec" style={{ paddingTop: 'clamp(32px,4vw,56px)' }}>
        <div className="wrap ct">
          <Reveal className="panel">
            {sent ? (
              <div className="ok">
                <div className="okc"><Icon name="check" size={30} /></div>
                <h3>Thank you, {form.name || 'friend'}!</h3>
                <p>We’ve received your {service} request and will be in touch shortly.</p>
                <button className="btn btn-g" onClick={() => setSent(false)}>Send another</button>
              </div>
            ) : (
              <form onSubmit={submit}>
                <h3>Request a free quote</h3>
                <div className="two">
                  <label>Full name<input required autoComplete="name" value={form.name} onChange={set('name')} /></label>
                  <label>Email<input required type="email" autoComplete="email" value={form.email} onChange={set('email')} /></label>
                </div>
                <div className="lbl">
                  I need
                  <div className="seg">
                    {OPTIONS.map((s) => (
                      <button type="button" key={s} className={service === s ? 'on' : ''} aria-pressed={service === s} onClick={() => setService(s)}>{s}</button>
                    ))}
                  </div>
                </div>
                <label>Project details<textarea rows="4" required value={form.message} onChange={set('message')} /></label>
                <div><button className="btn btn-p" type="submit">Send request <Icon name="arrow" size={16} /></button></div>
              </form>
            )}
          </Reveal>
          <Reveal delay={100}>
            <div className="mapbox"><MapArt /></div>
            <div className="btns" style={{ margin: '18px 0 8px' }}>
              <WaBtn text={WA_SERVICES} num={CONTACT.waServices.num} small>WhatsApp: services</WaBtn>
              <WaBtn text={WA_GENERAL} num={CONTACT.waProducts.num} small>WhatsApp: electrical building materials</WaBtn>
              <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-p btn-s">Open in Google Maps <Icon name="arrow" size={14} /></a>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-g btn-s">Get directions <Icon name="arrow" size={14} /></a>
            </div>
            {info.map(([icon, label, value]) => (
              <div className="inf" key={label}>
                <i><Icon name={icon} /></i>
                <span><b>{label}</b><span className="vals">{value}</span></span>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
      <Faq />
    </>
  )
}
