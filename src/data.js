import hvac from './assets/hvac.jpg'
import vent from './assets/vent.jpg'
import maint from './assets/maint.jpg'
import hvactech from './assets/hvactech.jpg'
import motor from './assets/motor.jpg'
import panel from './assets/panel.jpg'
import gen from './assets/gen.jpg'
import chiller from './assets/chiller.jpg'
import cold from './assets/cold.jpg'
import solarpv from './assets/solarpv.jpg'
import hybrid from './assets/hybrid.jpg'
import battery from './assets/battery.jpg'
import solarmaint from './assets/solarmaint.jpg'
import net from './assets/net.jpg'
import electrical from './assets/electrical.jpg'
import wiring from './assets/wiring.jpg'
import ups from './assets/ups.jpg'

export const IMAGES = { hvac, vent, maint, hvactech, motor, panel, gen, chiller, cold, solarpv, hybrid, battery, solarmaint, net, electrical, wiring, ups }

export const ALT = {
  hvac: 'Technician servicing an outdoor air-conditioning unit',
  vent: 'Technician installing ventilation ductwork',
  maint: 'Technician connecting service gauges to an AC unit',
  hvactech: 'HVAC technician servicing a rooftop outdoor unit',
  motor: 'Electric motors and pumps in a plant room',
  panel: 'Industrial control panel with organised wiring',
  gen: 'Standby generator sets',
  chiller: 'Rooftop chillers and VRF outdoor units',
  cold: 'Cold room with compressor rack and evaporator fans',
  solarpv: 'Crew installing solar panels on a rooftop',
  hybrid: 'Home with solar panels, inverter and battery at sunset',
  battery: 'Wall-mounted lithium battery storage units',
  solarmaint: 'Technicians cleaning solar panels',
  net: 'Engineer checking a solar inverter and net meter',
  electrical: 'Electrician working on a distribution board',
  wiring: 'Electrician wiring a socket in a modern home',
  ups: 'UPS and voltage stabilizer beside a distribution board',
}

/* ------------------------------------------------------------------ */
/*  CONTACT: replace these placeholders with your real details         */
/*  whatsapp = country code + number, digits only (e.g. 923001234567)  */
/* ------------------------------------------------------------------ */
export const CONTACT = {
  email: 'info@nizamalbari.com',
  mobiles: [
    { show: '0300 9246477', tel: '+923009246477' },
    { show: '0333 2688848', tel: '+923332688848' },
  ],
  landline: { show: '021-36653746', tel: '+922136653746' },
  waProducts: { show: '0300 9246477', num: '923009246477' },
  waServices: { show: '0333 2688848', num: '923332688848' },
  hours: 'Mon–Sat 9am–6pm, emergency 24/7',
  city: 'Karachi, Pakistan',
  mapsQuery: 'Nizam Al Bari Karachi',
}
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.mapsQuery)}`
export const DIRECTIONS_URL = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(CONTACT.mapsQuery)}`
// Electrical building materials chats go to the products number, services chats to the services number.
export const waLink = (text, num = CONTACT.waProducts.num) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`
export const WA_GENERAL = 'Hello Nizam Al Bari, I want more details about your electrical building materials. Please share what is available, pricing and delivery.'
export const WA_SERVICES = 'Hello Nizam Al Bari, I want more details about your services and electrical work. Please get back to me with the next steps.'

// Name of the shop section. Change it here and it updates everywhere.
export const SHOP_NAME = 'Nizam Al Bari Electrical Building Materials'

export const NAV = [
  { to: '/', label: 'Home', end: true },
  { to: '/services', label: 'LivinSolutions' },
  { to: '/products', label: 'Electrical Building Materials' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export const CATEGORIES = [
  { key: 'hvac', title: 'HVAC', icon: 'snow', to: '/hvac', desc: 'Air conditioning, ventilation, chillers and refrigeration for homes, offices and industry.' },
  { key: 'solar', title: 'Solar', icon: 'sun', to: '/solar', desc: 'Solar PV, hybrid and battery systems that cut your electricity bill and keep the lights on.' },
  { key: 'electromechanical', title: 'Electromechanical', icon: 'cog', to: '/electromechanical', desc: 'Motors, panels, wiring, generators and automation, installed and serviced by engineers.' },
]
const CAT = Object.fromEntries(CATEGORIES.map((c) => [c.key, c]))

const RAW_SERVICES = [
  // HVAC
  { key: 'hvac', cat: 'hvac', title: 'AC & HVAC Installation', desc: 'Split, ducted and central systems sized for your space and budget.', tags: ['Split', 'Ducted', 'Central'], img: 'hvac' },
  { key: 'vent', cat: 'hvac', title: 'Ventilation & Ducting', desc: 'Fresh, filtered airflow with efficient duct design and balancing.', tags: ['Design', 'Balancing'], img: 'vent' },
  { key: 'maint', cat: 'hvac', title: 'Preventive Maintenance', desc: 'Scheduled servicing that prevents breakdowns and extends equipment life.', tags: ['Contracts', '24/7 repair'], img: 'hvactech' },
  { key: 'chiller', cat: 'hvac', title: 'Chillers & VRF Systems', desc: 'Installation and servicing of chillers, VRF and fan coil units for larger buildings.', tags: ['Chillers', 'VRF', 'Fan coils'], img: 'chiller' },
  { key: 'cold', cat: 'hvac', title: 'Refrigeration & Cold Rooms', desc: 'Cold room, chiller and commercial refrigeration installation and repair.', tags: ['Cold rooms', 'Repair'], img: 'cold' },
  // Solar
  { key: 'solar-pv', cat: 'solar', title: 'Solar PV Installation', desc: 'Grid-tied solar systems for homes, shops, factories and institutions.', tags: ['Residential', 'Commercial', 'Industrial'], img: 'solarpv' },
  { key: 'solar-hybrid', cat: 'solar', title: 'Hybrid & Off-grid Systems', desc: 'Solar with battery backup so you stay powered through load-shedding and outages.', tags: ['Hybrid', 'Off-grid', 'Backup'], img: 'hybrid' },
  { key: 'solar-battery', cat: 'solar', title: 'Battery Storage & Inverters', desc: 'Lithium and tubular battery banks with the right inverter for your load.', tags: ['Lithium', 'Inverters'], img: 'battery' },
  { key: 'solar-maint', cat: 'solar', title: 'Solar Maintenance & Cleaning', desc: 'Inspection, panel cleaning, fault finding and performance monitoring.', tags: ['Inspection', 'Cleaning', 'Monitoring'], img: 'solarmaint' },
  { key: 'solar-net', cat: 'solar', title: 'Net Metering Support', desc: 'Guidance on documentation and system requirements for grid-connected solar.', tags: ['Guidance', 'Paperwork'], img: 'net' },
  // Electromechanical
  { key: 'electrical', cat: 'electromechanical', title: 'All Type Of Electrical Work', desc: 'Every kind of electrical work for homes, shops, offices and factories, from a single socket to complete building wiring.', tags: ['Domestic', 'Commercial', 'Industrial', 'Repairs'], img: 'electrical' },
  { key: 'motor', cat: 'electromechanical', title: 'Motors, Pumps & Drives', desc: 'Installation, alignment and repair for industrial machinery.', tags: ['Rewinding', 'Alignment'], img: 'motor' },
  { key: 'panel', cat: 'electromechanical', title: 'Control Panels & Automation', desc: 'Panel building, wiring, PLC controls and safe power distribution.', tags: ['Panels', 'PLC', 'Wiring'], img: 'panel' },
  { key: 'gen', cat: 'electromechanical', title: 'Generators & Backup Power', desc: 'Supply, installation, servicing and testing of standby generators.', tags: ['Standby', 'Testing'], img: 'gen' },
  { key: 'wiring', cat: 'electromechanical', title: 'Electrical Installation & Wiring', desc: 'Safe wiring, distribution boards and earthing for new and existing buildings.', tags: ['Wiring', 'Distribution', 'Earthing'], img: 'wiring' },
  { key: 'ups', cat: 'electromechanical', title: 'UPS & Power Protection', desc: 'UPS, stabilisers and surge protection to keep sensitive equipment safe.', tags: ['UPS', 'Stabilisers', 'Surge'], img: 'ups' },
]

export const SERVICES = RAW_SERVICES.map((s) => ({
  ...s,
  to: CAT[s.cat].to,
  icon: CAT[s.cat].icon,
  catLabel: CAT[s.cat].title,
  img: s.img ? IMAGES[s.img] : null,
  alt: s.img ? ALT[s.img] : '',
}))
export const FEATURED_SERVICES = ['electrical', 'hvac', 'solar-pv', 'solar-hybrid', 'motor', 'panel'].map((k) => SERVICES.find((s) => s.key === k))

export const DETAILS = {
  hvac: {
    crumb: 'HVAC', title: 'HVAC ', em: 'services',
    text: 'Installation, ventilation, chillers and maintenance for homes, offices and industrial sites.',
    image: 'hvac', side: 'vent',
    points: ['Right-sized systems that cut energy bills', 'Neat installation with minimal disruption', 'Planned maintenance to prevent breakdowns', 'Fast emergency callouts'],
  },
  solar: {
    crumb: 'Solar', title: 'Solar ', em: 'solutions',
    text: 'Solar PV, hybrid and battery systems designed around your load, your roof and your budget.',
    image: 'hybrid', side: null,
    callout: { icon: 'sun', title: 'Free solar site survey', text: 'Tell us about your property and monthly electricity bill and we’ll size a system for you.', msg: 'Hello Nizam Al Bari, I want more details about solar installation and a free site survey. Please share the next steps and a quote.' },
    points: ['Site survey and accurate system sizing', 'Quality panels, inverters and batteries', 'Neat, safe installation and testing', 'Monitoring, maintenance and after-sales support'],
  },
  electromechanical: {
    crumb: 'Electromechanical', title: 'Electromechanical ', em: 'services',
    text: 'All type of electrical work: motors, panels, wiring, automation and backup power, installed and serviced by skilled engineers.',
    image: 'electrical', side: 'wiring',
    points: ['All type of electrical work, big or small', 'Safe, code-compliant electrical works', 'Accurate diagnosis and lasting repairs', 'Testing and commissioning on every job', 'Support when downtime costs money'],
  },
}

export const REASONS = [
  ['Safety first', 'Certified practices and strict standards on every job.'],
  ['Skilled engineers', 'Technicians who diagnose the real fault, not just the symptom.'],
  ['Fast response', 'Quick turnaround when downtime costs you money.'],
  ['Honest pricing', 'Clear scope and itemised quotes before any work begins.'],
]

export const STATS = [
  { to: 15, suffix: '+', label: 'Years combined experience' },
  { to: 500, suffix: '+', label: 'Projects delivered' },
  { to: 24, suffix: '/7', label: 'Emergency response' },
  { to: 100, suffix: '%', label: 'Safety-first workmanship' },
]

export const STEPS = [
  ['Consult', 'Tell us your needs and we assess the site.'],
  ['Plan', 'Clear scope, timeline and itemised pricing.'],
  ['Deliver', 'Installation, testing and commissioning.'],
  ['Support', 'Ongoing maintenance and fast repairs.'],
]

export const FAQS = [
  ['Do you offer emergency repairs?', 'Yes. Our team provides round-the-clock emergency support for HVAC, solar and electromechanical faults.'],
  ['Which areas do you serve?', 'We’re based in Karachi and serve residential, commercial and industrial clients. Contact us to confirm coverage for your location.'],
  ['How do I buy electrical building materials?', `Browse ${SHOP_NAME}, tap “Ask on WhatsApp” on the item you need, and we’ll confirm stock, price and delivery. There’s no online checkout.`],
  ['Can you maintain systems you didn’t install?', 'Absolutely. We inspect your existing equipment and propose a maintenance plan that fits it.'],
  ['How do I get a quote?', 'Use the contact form or message us on WhatsApp. We’ll arrange a free site assessment and send a clear, itemised quote.'],
]

export const GALLERY = [
  ['hvac', 'AC installation', 'g1'],
  ['vent', 'Ductwork', 'g2'],
  ['panel', 'Control panels', 'g3'],
  ['motor', 'Motors & pumps', 'g4'],
  ['gen', 'Backup power', 'g5'],
]

/* ------------------------------------------------------------------ */
/*  MATERIALS (kept as PRODUCTS in code): edit freely. Add `img` (import a photo) to show a photo, */
/*  and any extra details in `desc`. No prices are shown on purpose.   */
/* ------------------------------------------------------------------ */
export const PRODUCTS = [
  // HVAC
  { id: 'h1', cat: 'hvac', name: 'Copper Pipes & Fittings', desc: 'Copper tubing, flare nuts, elbows and joints for AC and refrigeration lines.', tags: ['Copper','Fittings'] },
  { id: 'h2', cat: 'hvac', name: 'Insulation & Armaflex', desc: 'Closed-cell pipe insulation, tapes and jackets that stop heat gain and sweating.', tags: ['Armaflex','Tape'] },
  { id: 'h3', cat: 'hvac', name: 'Refrigerant Gases', desc: 'Common refrigerants such as R32, R410A and R134a in standard cylinders.', tags: ['R32','R410A','R134a'] },
  { id: 'h4', cat: 'hvac', name: 'GI & Flexible Ducting', desc: 'Galvanised duct sections, flexible duct and duct accessories.', tags: ['GI duct','Flexible'] },
  { id: 'h5', cat: 'hvac', name: 'Grilles & Diffusers', desc: 'Supply and return grilles, diffusers and louvres for ducted systems.', tags: ['Grilles','Diffusers'] },
  { id: 'h6', cat: 'hvac', name: 'Drain Pipes & Fittings', desc: 'PVC drain pipes, traps and fittings for condensate lines.', tags: ['PVC','Condensate'] },
  { id: 'h7', cat: 'hvac', name: 'Brackets & Mounting Stands', desc: 'Outdoor-unit stands, wall brackets and anti-vibration pads.', tags: ['Stands','Brackets'] },
  { id: 'h8', cat: 'hvac', name: 'AC Power Cables & Isolators', desc: 'Power and interconnecting cable, isolators and outdoor-rated switches.', tags: ['Cable','Isolators'] },
  { id: 'h9', cat: 'hvac', name: 'Control & Thermostat Wire', desc: 'Multi-core control cable and thermostat wire for HVAC controls.', tags: ['Control wire'] },
  { id: 'h10', cat: 'hvac', name: 'Brazing Rods, Sealants & Tapes', desc: 'Brazing rods, flux, sealants and duct tapes for clean installations.', tags: ['Brazing','Sealants'] },
  // Solar
  { id: 's1', cat: 'solar', name: 'Solar Panels', desc: 'Mono PERC and N-type panels in a range of wattages.', tags: ['Mono PERC','N-type'] },
  { id: 's2', cat: 'solar', name: 'DC Solar Cable', desc: 'UV-resistant double-insulated DC cable in 4mm² to 10mm².', tags: ['DC cable','UV rated'] },
  { id: 's3', cat: 'solar', name: 'MC4 Connectors', desc: 'Weatherproof MC4 connectors, Y-branches and crimping accessories.', tags: ['MC4','Connectors'] },
  { id: 's4', cat: 'solar', name: 'Mounting Structures & Clamps', desc: 'Roof and ground mounting rails, clamps and hardware.', tags: ['Roof','Ground'] },
  { id: 's5', cat: 'solar', name: 'DC Breakers, Fuses & Isolators', desc: 'Protection for solar strings and battery circuits.', tags: ['Breakers','Fuses'] },
  { id: 's6', cat: 'solar', name: 'Surge Protection (SPD)', desc: 'DC and AC surge protection devices for solar systems.', tags: ['SPD','Protection'] },
  { id: 's7', cat: 'solar', name: 'Earthing Rods & Strips', desc: 'Copper-bonded earthing rods, strips and clamps for safe grounding.', tags: ['Earthing','Copper'] },
  { id: 's8', cat: 'solar', name: 'Combiner & Junction Boxes', desc: 'Weatherproof boxes for combining strings and joining cables.', tags: ['Combiner','IP65'] },
  { id: 's9', cat: 'solar', name: 'Cable Lugs, Glands & Ferrules', desc: 'Lugs, glands and ferrules for neat, secure terminations.', tags: ['Lugs','Glands'] },
  { id: 's10', cat: 'solar', name: 'Conduit & Cable Ducts', desc: 'UV-stable conduit and ducting to protect solar cabling.', tags: ['Conduit','Ducts'] },
  // Electromechanical
  { id: 'e1', cat: 'electromechanical', name: 'Wires & Cables', desc: 'House wire, flexible cable and armoured power cable in standard sizes.', tags: ['House wire','Armoured'] },
  { id: 'e2', cat: 'electromechanical', name: 'Switches & Sockets', desc: 'Modular switches, sockets and plates for homes and offices.', tags: ['Switches','Sockets'] },
  { id: 'e3', cat: 'electromechanical', name: 'MCBs, MCCBs & Distribution Boards', desc: 'Circuit protection and distribution boards for every load.', tags: ['MCB','MCCB','DB'] },
  { id: 'e4', cat: 'electromechanical', name: 'Conduit Pipes & Fittings', desc: 'PVC and GI conduit, bends, junctions and clips.', tags: ['Conduit','PVC','GI'] },
  { id: 'e5', cat: 'electromechanical', name: 'Junction Boxes & Enclosures', desc: 'Plastic and metal boxes and enclosures for wiring and panels.', tags: ['Boxes','Enclosures'] },
  { id: 'e6', cat: 'electromechanical', name: 'Cable Trays & Trunking', desc: 'Perforated trays, ladder trays and trunking for neat cable runs.', tags: ['Trays','Trunking'] },
  { id: 'e7', cat: 'electromechanical', name: 'Lugs, Glands & Terminals', desc: 'Cable lugs, glands, terminal blocks and ferrules.', tags: ['Lugs','Terminals'] },
  { id: 'e8', cat: 'electromechanical', name: 'Lighting & LED Fixtures', desc: 'LED bulbs, panels, tube lights and flood lights.', tags: ['LED','Panels'] },
  { id: 'e9', cat: 'electromechanical', name: 'Earthing Materials', desc: 'Earth rods, plates, strips and chemical earthing compounds.', tags: ['Earthing'] },
  { id: 'e10', cat: 'electromechanical', name: 'Tapes, Ties & Wiring Accessories', desc: 'Insulation tape, cable ties, clips and other consumables.', tags: ['Tape','Ties'] },
].map((p) => ({ ...p, catLabel: CAT[p.cat].title }))
export const FEATURED_PRODUCTS = ['h1', 'h3', 's1', 's2', 'e1', 'e3'].map((id) => PRODUCTS.find((p) => p.id === id))
