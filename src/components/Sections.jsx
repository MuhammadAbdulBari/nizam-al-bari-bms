import { useState } from 'react'
import { Reveal, Count } from '../hooks.jsx'
import { Link } from 'react-router-dom'
import { IMAGES, ALT, FEATURED_SERVICES, CATEGORIES, SERVICES, REASONS, STATS, STEPS, FAQS, GALLERY, SHOP_NAME } from '../data.js'
import ProductCard from './ProductCard.jsx'
import SectionHead from './SectionHead.jsx'
import Cards from './Cards.jsx'
import Btn from './Btn.jsx'
import Icon from './Icon.jsx'
import { CONTACT } from '../data.js'

export function ServicesSection() {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead
          eyebrow="LivinSolutions"
          title={<>All type of electrical work and <em>more</em></>}
          sub="All type of electrical work, HVAC, solar and electromechanical systems, handled by one dependable team."
          action={<Btn to="/services" variant="btn-g">All LivinSolutions</Btn>}
        />
        <Cards items={FEATURED_SERVICES} />
      </div>
    </section>
  )
}

export function Stats() {
  return (
    <div className="stats">
      <div className="wrap sg">
        {STATS.map((s) => (
          <div key={s.label}><Count to={s.to} suffix={s.suffix} /><span>{s.label}</span></div>
        ))}
      </div>
    </div>
  )
}

export function Why() {
  return (
    <section className="sec dark">
      <div className="wrap split">
        <Reveal className="arch"><img src={IMAGES.panel} alt={ALT.panel} loading="lazy" /></Reveal>
        <div>
          <Reveal>
            <span className="eyebrow">Why Nizam Al Bari</span>
            <h2>Built to run. <em>Serviced to last.</em></h2>
          </Reveal>
          <div className="why">
            {REASONS.map(([title, text], i) => (
              <Reveal key={title} className="wi" delay={i * 70}>
                <span className="num">{String(i + 1).padStart(2, '0')}</span>
                <div><h4>{title}</h4><p>{text}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Process() {
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead eyebrow="How it works" title={<>From first call to <em>full power</em></>} />
        <div className="steps">
          {STEPS.map(([title, text], i) => (
            <Reveal key={title} className="step" delay={i * 80}>
              <b>{String(i + 1).padStart(2, '0')}</b><h4>{title}</h4><p>{text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Gallery() {
  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead eyebrow="In the field" title={<>Our work, <em>up close</em></>} />
        <div className="gal">
          {GALLERY.map(([key, caption, cls], i) => (
            <Reveal key={key} as="figure" className={cls} delay={i * 70}>
              <img src={IMAGES[key]} alt={ALT[key]} loading="lazy" />
              <figcaption>{caption}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead eyebrow="FAQ" title={<>Questions, <em>answered</em></>} />
        <div className="faq">
          {FAQS.map(([q, a], i) => {
            const on = open === i
            return (
              <Reveal key={q} className={`q${on ? ' o' : ''}`}>
                <button aria-expanded={on} onClick={() => setOpen(on ? -1 : i)}>
                  {q}<Icon name="plus" size={22} />
                </button>
                {on && <p>{a}</p>}
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export function ProductsTeaser({ items, title, eyebrow = SHOP_NAME }) {
  return (
    <section className="sec" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <SectionHead
          eyebrow={eyebrow}
          title={title}
          sub="Electrical building materials available through us. Message us on WhatsApp and we’ll confirm stock and price."
          action={<Btn to="/products" variant="btn-g">Browse all electrical building materials</Btn>}
        />
        <div className="pgrid">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
      </div>
    </section>
  )
}

export function CtaBlock({
  title = <>Ready to talk through <em>your project?</em></>,
  text = 'Get a free site assessment and a clear, itemised quote from our engineers.',
  actions,
}) {
  return (
    <section className="wrap">
      <Reveal className="ctab">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="btns">
          {actions || (
            <>
              <Btn to="/contact" variant="btn-w">Request a quote</Btn>
              <a className="btn btn-o" href={`tel:${CONTACT.landline.tel}`}>Call {CONTACT.landline.show}</a>
            </>
          )}
        </div>
      </Reveal>
    </section>
  )
}

const CAT_IMG = { hvac: 'chiller', solar: 'hybrid', electromechanical: 'electrical' }

export function Categories({ head = true, counts = false }) {
  return (
    <section className="sec" style={head ? { paddingBottom: 0 } : { paddingTop: 0 }}>
      <div className="wrap">
        {head && <SectionHead eyebrow="What we do" title={<>One team for <em>power, cooling and solar</em></>} />}
        <div className="cat3">
          {CATEGORIES.map((c, i) => (
            <Reveal key={c.key} delay={i * 80}>
              <Link to={c.to} className="cx">
                <img src={IMAGES[CAT_IMG[c.key]]} alt={ALT[CAT_IMG[c.key]]} loading="lazy" />
                <span className="cx-n">{String(i + 1).padStart(2, '0')}</span>
                <div className="cx-b">
                  <h3>{c.title}</h3>
                  <p>{c.desc}</p>
                  {counts && <span className="cx-c">{SERVICES.filter((s) => s.cat === c.key).length} solutions</span>}
                  <span className="cx-go"><Icon name="arrow" size={20} /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Emergency() {
  return (
    <section className="wrap" style={{ marginTop: 'clamp(56px,7vw,96px)' }}>
      <Reveal className="emg">
        <div>
          <span className="eyebrow">24/7 emergency</span>
          <h2>Power cut, tripping breaker or AC down? <em>We come to you.</em></h2>
        </div>
        <a className="emg-n" href={`tel:${CONTACT.landline.tel}`}><i />{CONTACT.landline.show}</a>
      </Reveal>
    </section>
  )
}
