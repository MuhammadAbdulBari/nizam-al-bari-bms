import { Link } from 'react-router-dom'
import Icon from './Icon.jsx'

/** Internal link (`to`) or external link (`href`). variant: btn-p | btn-g | btn-w | btn-o */
export default function Btn({ to, href, children, variant = 'btn-p', small = false }) {
  const cls = `btn ${variant}${small ? ' btn-s' : ''}`
  const icon = <Icon name="arrow" size={small ? 14 : 16} />
  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>{children}{icon}</a>
  }
  return <Link to={to} className={cls}>{children}{icon}</Link>
}
