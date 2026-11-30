import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle, Reveal } from '../hooks.jsx'
import { CONTACT, MAPS_URL, DIRECTIONS_URL, WA_GENERAL, WA_SERVICES, waLink } from '../data.js'
import MapArt from '../components/MapArt.jsx'
import Icon from '../components/Icon.jsx'
import { Faq } from '../components/Sections.jsx'

const OPTIONS = ['Electrical', 'HVAC', 'Solar', 'Electromechanical', 'Electrical Building Materials']

export default function Contact() {
  usePageTitle('Contact | Nizam Al Bari')
  const [sent, setSent] = useState(false)
  const [service, setService] = useState('Electrical')
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '', website: '' })
  const [status, setStatus] = useState('idle') // idle | sending | error
  const [error, setError] = useState('')
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  // Sends the form to the PHP backend (public/api/contact.php, deployed as ./api/contact.php).
  const submit = async (e) => {
    e.preventDefault()
    if (status === 'sending') return
    setStatus('sending'); setError('')
    try {
      const res = await fetch('./api/contact.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, service }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong. Please try again.')
      setSent(true); setStatus('idle')
      setForm((f) => ({ ...f, email: '', phone: '', message: '', website: '' }))
    } catch (err) {
      setError(err.message || 'Could not send.')
      setStatus('error')
    }
  }

  const ext = { target: '_blank', rel: 'noopener noreferrer' }

  return (
    <>
      <section className="cn-intro">
        <div className="cn-wrap">
          <div className="crumb"><Link to="/">Home</Link> / Contact</div>
          <h1>Let’s talk about <em>your project</em></h1>
          <p className="lead">Call, message or send a few details. We’ll come back with a free quote, or visit us using the map.</p>
        </div>
      </section>

      <section className="cn">
        <div className="cn-wrap">
          {/* quick ways to reach us */}
          <div className="cn-cards">
            <Reveal className="cn-card">
              <i><Icon name="phone" size={22} /></i>
              <h3>Call us</h3>
              <a className="cn-big" href={`tel:${CONTACT.landline.tel}`}>{CONTACT.landline.show}</a>
              <div className="cn-links">
                {CONTACT.mobiles.map((m) => <a key={m.tel} href={`tel:${m.tel}`}>{m.show}</a>)}
              </div>
            </Reveal>

            <Reveal className="cn-card" delay={70}>
              <i><Icon name="chat" size={22} /></i>
              <h3>WhatsApp</h3>
              <a className="cn-row" href={waLink(WA_SERVICES, CONTACT.waServices.num)} {...ext}>
                <span>Services<b>{CONTACT.waServices.show}</b></span><Icon name="arrow" size={16} />
              </a>
              <a className="cn-row" href={waLink(WA_GENERAL, CONTACT.waProducts.num)} {...ext}>
                <span>Electrical Building Materials<b>{CONTACT.waProducts.show}</b></span><Icon name="arrow" size={16} />
              </a>
            </Reveal>

            <Reveal className="cn-card" delay={140}>
              <i><Icon name="mail" size={22} /></i>
              <h3>Email</h3>
              <a className="cn-big cn-mail" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <p>Send plans, photos or a list of what you need.</p>
            </Reveal>

            <Reveal className="cn-card" delay={210}>
              <i><Icon name="pin" size={22} /></i>
              <h3>Visit us</h3>
              <p className="cn-strong">{CONTACT.city}</p>
              <p><Icon name="clock" size={15} /> {CONTACT.hours}</p>
            </Reveal>
          </div>

          {/* form + map */}
          <div className="cn-grid">
            <Reveal className="cn-form">
              {sent ? (
                <div className="ok">
                  <div className="okc"><Icon name="check" size={30} /></div>
                  <h3>Thank you, {form.name || 'friend'}!</h3>
                  <p>We’ve received your {service} request and will be in touch shortly.</p>
                  <button className="btn btn-g" onClick={() => { setSent(false); setForm((f) => ({ ...f, name: '' })) }}>Send another</button>
                </div>
              ) : (
                <form onSubmit={submit} noValidate={false}>
                  <div>
                    <h2>Request a free quote</h2>
                    <p className="cn-sub">Tell us what you need and how to reach you.</p>
                  </div>

                  <div className="cn-two">
                    <label className="cn-f">Full name
                      <input required autoComplete="name" placeholder="Your name" value={form.name} onChange={set('name')} />
                    </label>
                    <label className="cn-f">Email
                      <input required type="email" autoComplete="email" inputMode="email" placeholder="you@example.com" value={form.email} onChange={set('email')} />
                    </label>
                  </div>

                  <label className="cn-f">Phone / WhatsApp <small>(optional)</small>
                    <input type="tel" autoComplete="tel" inputMode="tel" placeholder="03xx xxxxxxx" value={form.phone} onChange={set('phone')} />
                  </label>

                  <div className="cn-f" role="group" aria-label="What do you need?">
                    I need
                    <div className="cn-chips">
                      {OPTIONS.map((s) => (
                        <button type="button" key={s} className={service === s ? 'on' : ''} aria-pressed={service === s} onClick={() => setService(s)}>{s}</button>
                      ))}
                    </div>
                  </div>

                  <label className="cn-f">Project details
                    <textarea required rows="5" placeholder="Tell us about the job: location, size, timeline…" value={form.message} onChange={set('message')} />
                  </label>

                  <div className="hp" aria-hidden="true"><label>Website<input tabIndex="-1" autoComplete="off" value={form.website} onChange={set('website')} /></label></div>

                  {status === 'error' && (
                    <p className="err" role="alert">{error} You can also call {CONTACT.landline.show} or message us on WhatsApp.</p>
                  )}

                  <button className="btn btn-p cn-submit" type="submit" disabled={status === 'sending'}>
                    {status === 'sending' ? 'Sending…' : <>Send request <Icon name="arrow" size={16} /></>}
                  </button>
                  <p className="cn-note">We only use your details to reply to this enquiry.</p>
                </form>
              )}
            </Reveal>

            <Reveal className="cn-side" delay={100}>
              <div className="mapbox"><MapArt /></div>
              <div className="cn-btns">
                <a href={MAPS_URL} {...ext} className="btn btn-p btn-s">Open in Google Maps <Icon name="arrow" size={14} /></a>
                <a href={DIRECTIONS_URL} {...ext} className="btn btn-g btn-s">Get directions <Icon name="arrow" size={14} /></a>
              </div>
              <ul className="cn-list">
                <li><i><Icon name="clock" size={18} /></i><span><b>Hours</b>{CONTACT.hours}</span></li>
                <li><i><Icon name="pin" size={18} /></i><span><b>Location</b>{CONTACT.city}</span></li>
                <li><i><Icon name="phone" size={18} /></i><span><b>Landline</b><a href={`tel:${CONTACT.landline.tel}`}>{CONTACT.landline.show}</a></span></li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <Faq />
    </>
  )
}
