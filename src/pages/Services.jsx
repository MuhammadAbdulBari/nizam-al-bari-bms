import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usePageTitle, Reveal } from '../hooks.jsx'
import { CATEGORIES, SERVICES, CONTACT, IMAGES, ALT } from '../data.js'
import WaBtn from '../components/WaBtn.jsx'
import PageHeader from '../components/PageHeader.jsx'
import Cards from '../components/Cards.jsx'
import Icon from '../components/Icon.jsx'
import SectionHead from '../components/SectionHead.jsx'
import { Categories, Process, CtaBlock } from '../components/Sections.jsx'

export default function Services() {
  usePageTitle('LivinSolutions | Nizam Al Bari')
  const [cat, setCat] = useState('all')
  const groups = cat === 'all' ? CATEGORIES : CATEGORIES.filter((c) => c.key === cat)
  return (
    <>
      <PageHeader crumb="LivinSolutions" title="Livin" em="Solutions" cta image={IMAGES.electrical} alt={ALT.electrical}
        text="All type of electrical work, plus HVAC, solar and electromechanical solutions from one team, from installation to round-the-clock maintenance." />
      <section className="wrap" style={{ marginBottom: 'clamp(40px,5vw,64px)' }}>
        <Reveal className="elec">
          <div>
            <h2>All Type Of Electrical Work</h2>
            <p>Wiring, distribution boards, earthing, lighting, repairs, fault finding and maintenance for homes, shops, offices and factories.</p>
          </div>
          <div className="btns">
            <WaBtn text="Hello Nizam Al Bari, I want more details about your All Type Of Electrical Work service. Please share how you can help and when you are available." num={CONTACT.waServices.num}>Chat: {CONTACT.waServices.show}</WaBtn>
            <a className="btn btn-w" href={`tel:${CONTACT.landline.tel}`}>Call {CONTACT.landline.show}</a>
          </div>
        </Reveal>
      </section>
      <Categories head={false} counts />
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow="Every solution" title={<>Find the <em>right service</em></>} sub="Filter by category, or browse everything we do below." />
          <div className="seg fl" role="group" aria-label="Filter LivinSolutions">
            {[{ key: 'all', title: 'All LivinSolutions' }, ...CATEGORIES].map((c) => (
              <button key={c.key} type="button" className={cat === c.key ? 'on' : ''} aria-pressed={cat === c.key} onClick={() => setCat(c.key)}>
                {c.title} <small>{c.key === 'all' ? SERVICES.length : SERVICES.filter((s) => s.cat === c.key).length}</small>
              </button>
            ))}
          </div>
          {groups.map((g, gi) => (
            <div key={g.key} className="grp">
              <div className="grp-h">
                <span className="num">{String(gi + 1).padStart(2, '0')}</span>
                <h3>{g.title}</h3>
                <p>{g.desc}</p>
                <Link to={g.to} className="go">View {g.title} <Icon name="arrow" size={16} /></Link>
              </div>
              <Cards items={SERVICES.filter((s) => s.cat === g.key)} />
            </div>
          ))}
        </div>
      </section>
      <Process />
      <CtaBlock />
    </>
  )
}
