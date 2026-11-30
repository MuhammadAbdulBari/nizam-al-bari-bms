import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle, Reveal } from '../hooks.jsx'
import { CONTACT, MAPS_URL, DIRECTIONS_URL, WA_GENERAL, WA_SERVICES, waLink } from '../data.js'
import MapArt from '../components/MapArt.jsx'
import Icon from '../components/Icon.jsx'
import { Faq } from '../components/Sections.jsx'

// All contact page styles live here, so no separate CSS file is needed.
const css = `
/* Design tokens (same values as the rest of the site; safe to keep if your project already defines them) */
:root{--bg:#f3f0e9;--sand:#e8e3d5;--ink:#12161f;--mut:#5b6170;--ac:#2b46ff;--line:rgba(18,22,31,.16);--serif:"Archivo","Helvetica Neue",Arial,sans-serif;--sans:"Hanken Grotesk","Helvetica Neue",Arial,sans-serif}

/* Small helpers the page uses */
.hp{position:absolute!important;left:-9999px;width:1px;height:1px;overflow:hidden}
.err{margin:0;padding:12px 16px;border-radius:14px;background:#fdecea;color:#8a1c12;font-size:15px;font-weight:500}
.btn:disabled{opacity:.65;cursor:progress}
.ok{text-align:center;padding:30px 0;display:grid;gap:14px;justify-items:center}.ok p{margin:0;color:var(--mut)}.ok h3{font-size:clamp(24px,3vw,32px);font-weight:800;letter-spacing:-.03em}
.okc{width:64px;height:64px;border-radius:50%;background:var(--ac);color:#fff;display:grid;place-items:center}
.mapbox{border-radius:28px;overflow:hidden;border:1px solid var(--line);background:var(--sand)}.mapbox svg{width:100%;height:auto;display:block}
.crumb{font-size:14px;font-weight:500;color:var(--mut)}.crumb a{color:var(--ac);font-weight:600}

/* ---------- contact page (centered, fully responsive) ---------- */
.cn-wrap{width:100%;max-width:1120px;margin:0 auto;padding:0 clamp(16px,4vw,32px)}
.cn-intro{padding:clamp(28px,5vw,64px) 0 clamp(28px,4vw,48px);text-align:center}
.cn-intro .crumb{margin-bottom:18px}
.cn-intro h1{font-size:clamp(34px,6vw,76px);line-height:.98;letter-spacing:-.045em;font-weight:800;max-width:15ch;margin:0 auto}
.cn-intro .lead{margin:20px auto 0;max-width:560px}
.cn{padding-bottom:clamp(48px,7vw,96px)}
.cn-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-bottom:clamp(28px,4vw,48px)}
.cn-card{display:flex;flex-direction:column;gap:10px;min-width:0;padding:22px;background:#fff;border:1px solid var(--line);border-radius:24px;transition:border-color .2s,transform .25s}
.cn-card:hover{border-color:var(--ink);transform:translateY(-3px)}
.cn-card>i{width:48px;height:48px;border-radius:50%;display:grid;place-items:center;background:var(--ink);color:#fff;flex:none}
.cn-card h3{font-size:20px;font-weight:800;letter-spacing:-.03em;margin-top:4px}
.cn-card p{margin:0;color:var(--mut);font-size:15px;display:flex;gap:6px;align-items:flex-start}
.cn-card p svg{margin-top:4px;flex:none}.cn-strong{color:var(--ink)!important;font-weight:600}
.cn-big{font:800 clamp(20px,2vw,24px)/1.15 var(--serif);letter-spacing:-.02em;font-variant-numeric:tabular-nums;overflow-wrap:anywhere;transition:color .2s}.cn-big:hover{color:var(--ac)}
.cn-mail{font-size:clamp(16px,1.5vw,18px);letter-spacing:-.01em}
.cn-links{display:flex;flex-wrap:wrap;gap:4px 14px}.cn-links a{font-weight:600;font-size:15px;font-variant-numeric:tabular-nums;color:var(--mut)}.cn-links a:hover{color:var(--ac)}
.cn-row{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:11px 14px;border:1.5px solid var(--line);border-radius:14px;font-size:13.5px;color:var(--mut);line-height:1.3;transition:border-color .2s,background .2s,color .2s}
.cn-row b{display:block;color:var(--ink);font-size:16px;font-variant-numeric:tabular-nums;margin-top:2px}
.cn-row svg{flex:none}.cn-row:hover{border-color:var(--ink);background:var(--ink);color:#c9cdd8}.cn-row:hover b{color:#fff}
.cn-grid{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:clamp(20px,3vw,36px);align-items:start}
.cn-form{min-width:0;background:#fff;border:1px solid var(--ink);border-radius:28px;padding:clamp(22px,3.6vw,44px)}
.cn-form form{display:grid;gap:20px}
.cn-form h2{font-size:clamp(26px,3.2vw,38px);font-weight:800;letter-spacing:-.04em;line-height:1.05}
.cn-sub{margin:8px 0 0;color:var(--mut)}
.cn-two{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px}
.cn-f{display:grid;gap:8px;min-width:0;font:600 14px var(--sans);letter-spacing:0;text-transform:none;color:var(--ink)}
.cn-f small{color:var(--mut);font-weight:500}
.cn-f input,.cn-f textarea{width:100%;font:500 16px var(--sans);padding:14px 16px;border:1.5px solid rgba(18,22,31,.28);border-radius:14px;background:var(--bg);color:var(--ink);transition:border-color .2s,box-shadow .2s,background .2s}
.cn-f input{min-height:52px}.cn-f textarea{resize:vertical;min-height:130px;line-height:1.5}
.cn-f input::placeholder,.cn-f textarea::placeholder{color:#8a8f9c}
.cn-f input:focus,.cn-f textarea:focus{outline:none;border-color:var(--ac);background:#fff;box-shadow:0 0 0 4px rgba(43,70,255,.14)}
.cn-chips{display:flex;flex-wrap:wrap;gap:8px}
.cn-chips button{min-height:46px;padding:0 18px;border-radius:999px;border:1.5px solid var(--ink);background:transparent;color:var(--ink);font:600 14.5px var(--sans);cursor:pointer;transition:background .2s,color .2s}
.cn-chips button:hover{background:var(--sand)}.cn-chips button.on{background:var(--ink);color:#fff}
.cn-submit{width:100%;min-height:56px;font-size:16px}
.cn-note{margin:-6px 0 0;text-align:center;color:var(--mut);font-size:13.5px}
.cn-side{min-width:0;display:grid;gap:16px}
.cn-side .mapbox{border-radius:24px}
.cn-btns{display:flex;flex-wrap:wrap;gap:10px}.cn-btns .btn{flex:1 1 180px}
.cn-list{list-style:none;margin:0;padding:6px 20px;background:#fff;border:1px solid var(--line);border-radius:24px}
.cn-list li{display:flex;gap:14px;align-items:flex-start;padding:15px 0;border-top:1px solid var(--line);color:var(--mut);font-size:15px;overflow-wrap:anywhere}
.cn-list li:first-child{border-top:0}.cn-list i{color:var(--ac);flex:none;padding-top:2px}.cn-list b{display:block;color:var(--ink)}.cn-list a{font-weight:600;color:var(--ink)}.cn-list a:hover{color:var(--ac)}
@media(max-width:1100px){.cn-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:900px){.cn-grid{grid-template-columns:minmax(0,1fr);max-width:680px;margin-inline:auto}.cn-cards{max-width:680px;margin-inline:auto}}
@media(max-width:560px){.cn-cards{grid-template-columns:minmax(0,1fr);gap:12px}.cn-card{padding:20px;border-radius:20px}.cn-two{grid-template-columns:minmax(0,1fr)}.cn-form{border-radius:22px;padding:22px 18px}.cn-chips button{flex:1 1 auto;padding:0 14px}.cn-list{border-radius:20px;padding:4px 16px}.cn-side .mapbox{border-radius:20px}}
`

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
      <style>{css}</style>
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
