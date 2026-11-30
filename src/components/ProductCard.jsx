import WaBtn from './WaBtn.jsx'
import Icon from './Icon.jsx'

const ICON = { hvac: 'snow', solar: 'sun', electromechanical: 'cog' }

export default function ProductCard({ p, n }) {
  const msg = `Hello Nizam Al Bari, I want more details about this item from your Electrical Building Materials: ${p.name} (${p.catLabel}). Please share the available types and sizes, price and availability.`
  return (
    <article className="pc">
      {p.img
        ? <img src={p.img} alt={p.name} loading="lazy" />
        : (
          <div className={`pt pt-${p.cat}`} aria-hidden="true">
            <span className="pt-i"><Icon name={ICON[p.cat]} size={26} /></span>
            {n && <span className="pt-n">{String(n).padStart(2, '0')}</span>}
            <span className="pt-w">{p.catLabel}</span>
          </div>
        )}
      <span className="pcat">{p.catLabel}</span>
      <h3>{p.name}</h3>
      <p>{p.desc}</p>
      <div className="pills">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
      <WaBtn text={msg} className="pwa">Ask price on WhatsApp</WaBtn>
    </article>
  )
}
