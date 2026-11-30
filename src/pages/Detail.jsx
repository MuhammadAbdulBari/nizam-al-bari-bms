import { usePageTitle, Reveal } from '../hooks.jsx'
import { IMAGES, ALT, SERVICES, DETAILS, PRODUCTS, CONTACT } from '../data.js'
import PageHeader from '../components/PageHeader.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Cards from '../components/Cards.jsx'
import Btn from '../components/Btn.jsx'
import WaBtn from '../components/WaBtn.jsx'
import Icon from '../components/Icon.jsx'
import { CtaBlock, ProductsTeaser } from '../components/Sections.jsx'

export default function Detail({ kind }) {
  const d = DETAILS[kind]
  usePageTitle(`${d.crumb} | Nizam Al Bari`)
  return (
    <>
      <PageHeader crumb={d.crumb} title={d.title} em={d.em} text={d.text} cta
        image={d.image ? IMAGES[d.image] : null} alt={d.image ? ALT[d.image] : ''} />
      <section className="sec">
        <div className="wrap split">
          <div>
            <Reveal>
              <span className="eyebrow">Scope of work</span>
              <h2>What’s <em>included</em></h2>
            </Reveal>
            <Reveal as="ul" className="checks" delay={80}>
              {d.points.map((p) => <li key={p}><Icon name="check" size={18} />{p}</li>)}
            </Reveal>
            <div style={{ marginTop: 30 }}><Btn to="/contact">Request a quote</Btn></div>
          </div>
          {d.side ? (
            <Reveal className="arch" delay={100}><img src={IMAGES[d.side]} alt={ALT[d.side]} loading="lazy" /></Reveal>
          ) : (
            <Reveal className="callout" delay={100}>
              <Icon name={d.callout.icon} size={56} />
              <h3>{d.callout.title}</h3>
              <p>{d.callout.text}</p>
              <WaBtn text={d.callout.msg} num={CONTACT.waServices.num}>Chat on WhatsApp</WaBtn>
            </Reveal>
          )}
        </div>
      </section>
      <section className="sec" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <SectionHead eyebrow="Specialities" title={<>{d.crumb} <em>specialities</em></>} />
          <Cards items={SERVICES.filter((s) => s.cat === kind)} />
        </div>
      </section>
      <ProductsTeaser eyebrow={`${d.crumb} supplies`} title={<>Related <em>materials</em></>} items={PRODUCTS.filter((p) => p.cat === kind).slice(0, 3)} />
      <CtaBlock />
    </>
  )
}
