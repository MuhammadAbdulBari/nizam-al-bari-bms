import { useState } from 'react'
import { usePageTitle, Reveal } from '../hooks.jsx'
import { Link } from 'react-router-dom'
import { CATEGORIES, PRODUCTS, SHOP_NAME, WA_GENERAL, IMAGES, ALT } from '../data.js'
import PageHeader from '../components/PageHeader.jsx'
import ProductCard from '../components/ProductCard.jsx'
import SectionHead from '../components/SectionHead.jsx'
import WaBtn from '../components/WaBtn.jsx'
import { CtaBlock } from '../components/Sections.jsx'

const HOW = [
  ['Find it', 'Browse by category or search for the electrical building material you need.'],
  ['Message us', 'Tap “Ask on WhatsApp”. Your message is pre-filled with the item name.'],
  ['We confirm', 'We reply with availability, price and delivery. Pay and collect on agreement.'],
]

export default function Products() {
  usePageTitle(`${SHOP_NAME}`)
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  const term = q.trim().toLowerCase()
  const list = PRODUCTS.filter((p) =>
    (cat === 'all' || p.cat === cat) &&
    (!term || `${p.name} ${p.desc} ${p.tags.join(' ')} ${p.catLabel}`.toLowerCase().includes(term)))

  return (
    <>
      <PageHeader crumb="Electrical Building Materials" title="Nizam Al Bari " em="Electrical Building Materials"
        text="Electrical building materials for HVAC, solar and electromechanical work. Find what you need, then message us on WhatsApp to confirm stock, price and delivery." image={IMAGES.wiring} alt={ALT.wiring} />
      <div className="wrap"><div className="chips"><span><b>{PRODUCTS.length}</b> materials</span><span><b>3</b> categories</span><span><b>1</b> message to order</span><span>Price &amp; stock on WhatsApp</span></div></div>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="search">
            <div className="seg fl" role="group" aria-label="Filter electrical building materials">
              {[{ key: 'all', title: 'All' }, ...CATEGORIES].map((c) => (
                <button key={c.key} type="button" className={cat === c.key ? 'on' : ''} aria-pressed={cat === c.key} onClick={() => setCat(c.key)}>{c.title} <small>{c.key === 'all' ? PRODUCTS.length : PRODUCTS.filter((x) => x.cat === c.key).length}</small></button>
              ))}
            </div>
            <input type="search" placeholder="Search electrical building materials…" aria-label="Search electrical building materials" value={q} onChange={(e) => setQ(e.target.value)} />
          </div>
          <p className="count">{list.length} {list.length === 1 ? 'material' : 'materials'}</p>
          {list.length ? (
            cat === 'all' && !term ? (
              CATEGORIES.map((g, gi) => (
                <div key={g.key} className="grp">
                  <div className="grp-h">
                    <span className="num">{String(gi + 1).padStart(2, '0')}</span>
                    <h3>{g.title}</h3>
                    <p>{g.desc}</p>
                    <button type="button" className="go lnk" onClick={() => setCat(g.key)}>Only {g.title}</button>
                  </div>
                  <div className="pgrid">{list.filter((x) => x.cat === g.key).map((x, i) => <ProductCard key={x.id} p={x} n={i + 1} />)}</div>
                </div>
              ))
            ) : (
              <div className="pgrid">{list.map((x, i) => <ProductCard key={x.id} p={x} n={i + 1} />)}</div>
            )
          ) : (
            <div className="empty">
              <h3>No match found</h3>
              <p>We may still be able to get it for you. Tell us what you need on WhatsApp.</p>
              <WaBtn text={q ? `Hello Nizam Al Bari, I’m looking for “${q}” in electrical building materials but couldn’t find it on your website. Can you help me with it?` : 'Hello Nizam Al Bari, I’m looking for an electrical building material that isn’t listed on your website. Can you help me with it?'}>Ask on WhatsApp</WaBtn>
            </div>
          )}
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow="How it works" title={<>Ordering is <em>one message</em></>} sub="There’s no cart or online checkout. You deal with a real person from start to finish." />
          <div className="steps">
            {HOW.map(([t, d], i) => (
              <Reveal key={t} className="step" delay={i * 80}>
                <b>{String(i + 1).padStart(2, '0')}</b><h4>{t}</h4><p>{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBlock
        title={<>Can’t find a part? <em>Just ask.</em></>}
        text="Send us the model number or a photo of the part on WhatsApp and we’ll source it."
        actions={<WaBtn text={WA_GENERAL} className="btn-w2">Chat on WhatsApp</WaBtn>}
      />
    </>
  )
}
