import { Link } from 'react-router-dom'
import { Reveal } from '../hooks.jsx'
import Icon from './Icon.jsx'

export default function Cards({ items }) {
  return (
    <div className="cards">
      {items.map((x, i) => (
        <Reveal key={x.key} as={Link} to={x.to} className="card" delay={(i % 3) * 90}>
          <div className={`ci${x.img ? '' : ' noimg'}`}>
            <span className="cnum">{String(i + 1).padStart(2, '0')}</span>
            {x.img
              ? <img src={x.img} alt={x.alt} loading="lazy" />
              : <><Icon name={x.icon} size={64} /><span>{x.catLabel}</span></>}
          </div>
          <div className="cb">
            <div className="cm">
              <span className="ccat">{x.catLabel}</span>
              <span className="go">Explore <Icon name="arrow" size={16} /></span>
            </div>
            <h3>{x.title}</h3>
            <p>{x.desc}</p>
            <div className="pills">{x.tags.map((t) => <span key={t}>{t}</span>)}</div>
          </div>
        </Reveal>
      ))}
    </div>
  )
}
