import { usePageTitle } from '../hooks.jsx'
import { IMAGES, ALT } from '../data.js'
import PageHeader from '../components/PageHeader.jsx'
import { Why, Stats, Gallery, CtaBlock } from '../components/Sections.jsx'

export default function About() {
  usePageTitle('About | Nizam Al Bari')
  return (
    <>
      <PageHeader crumb="About" title="Engineers you can switch on and " em="trust"
        text="Nizam Al Bari is a Karachi-based team specialising in HVAC, solar and electromechanical services, focused on safe work, clear pricing and fast response."
        image={IMAGES.maint} alt={ALT.maint} cta />
      <Why />
      <Stats />
      <div style={{ height: 'clamp(72px,9vw,120px)' }} />
      <Gallery />
      <CtaBlock />
    </>
  )
}
