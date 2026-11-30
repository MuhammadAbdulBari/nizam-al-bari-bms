import { usePageTitle } from '../hooks.jsx'
import { FEATURED_PRODUCTS, SHOP_NAME } from '../data.js'
import Hero from '../components/Hero.jsx'
import Marquee from '../components/Marquee.jsx'
import { Categories, Emergency, ServicesSection, ProductsTeaser, Stats, Why, Process, Gallery, Faq, CtaBlock } from '../components/Sections.jsx'

export default function Home() {
  usePageTitle('Nizam Al Bari | HVAC, Solar & Electromechanical Services')
  return (
    <>
      <Hero />
      <Marquee />
      <Categories />
      <ServicesSection />
      <ProductsTeaser items={FEATURED_PRODUCTS} title={<>Supplies from <em>{SHOP_NAME}</em></>} />
      <Stats />
      <Why />
      <Emergency />
      <Process />
      <Gallery />
      <Faq />
      <CtaBlock />
    </>
  )
}
