import { useLocation } from 'react-router-dom'
import { waLink, WA_GENERAL, WA_SERVICES, CONTACT } from '../data.js'
import Icon from './Icon.jsx'

const hi = 'Hello Nizam Al Bari, I want more details about '
const PAGES = {
  '/hvac': `${hi}your HVAC services (AC installation, ventilation, chillers and maintenance). Please share the next steps.`,
  '/solar': `${hi}your solar services (solar PV, hybrid and battery systems). Please share the next steps and a quote.`,
  '/electromechanical': `${hi}your electromechanical and all type of electrical work. Please share the next steps.`,
  '/about': `${hi}Nizam Al Bari and your services. Please get back to me.`,
}

export default function WhatsAppFloat() {
  const path = useLocation().pathname
  const shop = path.startsWith('/products')
  const text = shop ? WA_GENERAL : (PAGES[path] || WA_SERVICES)
  const href = waLink(text, shop ? CONTACT.waProducts.num : CONTACT.waServices.num)
  return (
    <a className="wa-float" href={href} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
      <Icon name="chat" size={24} />
      <span>{shop ? 'Electrical materials on WhatsApp' : 'Services on WhatsApp'}</span>
    </a>
  )
}
