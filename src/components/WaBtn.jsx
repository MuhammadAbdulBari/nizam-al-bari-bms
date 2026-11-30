import { waLink } from '../data.js'
import Icon from './Icon.jsx'

/** Opens WhatsApp with a ready-made message. `num` = number to chat with (defaults to the products number). */
export default function WaBtn({ text, num, children = 'Ask on WhatsApp', small = false, className = '' }) {
  return (
    <a href={waLink(text, num)} target="_blank" rel="noopener noreferrer"
      className={`btn btn-wa${small ? ' btn-s' : ''} ${className}`}>
      <Icon name="chat" size={small ? 16 : 18} />{children}
    </a>
  )
}
