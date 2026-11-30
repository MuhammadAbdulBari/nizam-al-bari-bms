import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { NAV, CONTACT, waLink, WA_SERVICES } from '../data.js'
import Icon from './Icon.jsx'
import Mark from './Mark.jsx'

export default function Header() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const close = () => setOpen(false)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = '' }
  }, [open])

  return (
    <>
      <div className="topbar"><div className="wrap">
        <span>All type of electrical work · HVAC · Solar</span>
        <span className="tb-r">
          <a href={`tel:${CONTACT.landline.tel}`}><span className="lb">Landline </span>{CONTACT.landline.show}</a>
          <a href={`tel:${CONTACT.mobiles[0].tel}`}><span className="lb">Mobile </span>{CONTACT.mobiles[0].show}</a>
        </span>
      </div></div>
      <header className={`hd${scrolled ? ' sc' : ''}`}>
        <div className="wrap">
          <div className="nav">
            <Link to="/" className="logo" onClick={close} aria-label="Nizam Al Bari, home">
              <Mark /><span className="lt">Nizam Al Bari</span>
            </Link>
            <nav className="pl" aria-label="Main">
              {NAV.map((n) => (
                <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => (isActive ? 'on' : '')}>{n.label}</NavLink>
              ))}
            </nav>
            <div className="navr">
              <a className="callb" href={`tel:${CONTACT.landline.tel}`} aria-label={`Call ${CONTACT.landline.show}`}><Icon name="phone" size={20} /></a>
              <Link to="/contact" className="btn btn-p btn-s qb" onClick={close}>Get a quote <Icon name="arrow" size={14} /></Link>
              <button className="burger" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
                <Icon name={open ? 'x' : 'menu'} size={22} />
              </button>
            </div>
          </div>
        </div>
        <div className={`dw${open ? ' open' : ''}`} aria-hidden={!open}>
          <nav aria-label="Mobile">
            {NAV.map((n, i) => (
              <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => (isActive ? 'on' : '')} onClick={close} tabIndex={open ? 0 : -1}>
                <span>{String(i + 1).padStart(2, '0')}</span>{n.label}
              </NavLink>
            ))}
          </nav>
          <div className="dw-c">
            <a className="dw-big" href={`tel:${CONTACT.landline.tel}`} tabIndex={open ? 0 : -1}>{CONTACT.landline.show}</a>
            <div className="btns">
              <a className="btn btn-p" href={waLink(WA_SERVICES, CONTACT.waServices.num)} target="_blank" rel="noopener noreferrer" tabIndex={open ? 0 : -1}><Icon name="chat" size={18} />WhatsApp us</a>
              <Link className="btn btn-g" to="/contact" onClick={close} tabIndex={open ? 0 : -1}>Get a quote</Link>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
