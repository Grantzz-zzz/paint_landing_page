import { useEffect, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowDownRight, ArrowRight, Building2, Check, CheckCircle2, Factory, HeartPulse, MapPin, Menu, PaintRoller, School, ShieldCheck, ShoppingBag, Sparkles, UtensilsCrossed, X } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const asset = (path) => `${import.meta.env.BASE_URL}${path}`

const navItems = [
  ['home', 'Home'], ['services', 'Services'], ['process', 'Process'], ['why', 'Why us'],
  ['industries', 'Industries'], ['areas', 'Areas'], ['contact', 'Quote'],
]

const services = [
  'Office painting', 'Retail shops and shopping centres', 'Warehouses and factories',
  'Medical centres and clinics', 'Schools and childcare centres', 'Restaurants and cafés',
  'Apartment complexes and body corporate maintenance', 'Strata painting',
  'Interior and exterior commercial painting', 'Scheduled maintenance painting',
]

const process = [
  'Site inspection and detailed quotation.',
  'Project planning and scheduling around your business hours.',
  'Surface preparation, repairs and priming.',
  'Professional paint application using quality commercial coatings.',
  'Final inspection, touch-ups and complete site clean-up.',
]

const industries = [
  [Building2, 'Offices'], [ShoppingBag, 'Retail stores'], [UtensilsCrossed, 'Hospitality venues'],
  [School, 'Schools'], [HeartPulse, 'Aged care facilities'], [HeartPulse, 'Medical practices'],
  [PaintRoller, 'Builders'], [Building2, 'Developers'], [Factory, 'Industrial sites'], [ShieldCheck, 'Property management companies'],
]

const areas = ['Chadstone', 'Mount Waverley', 'Glen Waverley', 'Oakleigh', 'Mulgrave', 'Clayton', 'Dandenong', 'Springvale', 'Keysborough', 'Berwick', 'Narre Warren', 'Endeavour Hills', 'Surrounding suburbs']

const reveal = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: .58, ease: [.22, 1, .36, 1] } },
}

function Logo() {
  return <a href="#home" className="flex items-center gap-2.5" aria-label="Superior Plus Painting home">
    <span className="relative grid h-9 w-9 place-items-center rounded-[44%_56%_52%_48%/55%_40%_60%_45%] bg-[#175CD3] text-white rotate-[-7deg]"><PaintRoller size={19} /></span>
    <span className="leading-[.9]"><strong className="display block text-[15px] uppercase">Superior Plus</strong><span className="text-[10px] font-bold uppercase tracking-[.24em] text-slate-500">Painting</span></span>
  </a>
}

function Navbar({ active }) {
  const [open, setOpen] = useState(false)
  const go = () => setOpen(false)
  return <header className="nav-shadow fixed inset-x-0 top-0 z-50 bg-white/95 backdrop-blur-md">
    <nav className="section-shell flex h-[72px] items-center justify-between" aria-label="Main navigation">
      <Logo />
      <div className="hidden items-center gap-1 lg:flex">
        {navItems.map(([id, label]) => <a key={id} href={`#${id}`} className={`rounded-full px-3 py-2 text-[13px] font-bold transition-colors ${active === id ? 'bg-[#175CD3] text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-[#12233f]'}`}>{label}</a>)}
      </div>
      <a href="#contact" className="hidden items-center gap-2 rounded-full bg-[#12233f] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#175CD3] md:flex">Get a free quote <ArrowRight size={15} /></a>
      <button className="grid h-10 w-10 place-items-center rounded-full border border-slate-200 lg:hidden" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </nav>
    {open && <div id="mobile-menu" className="section-shell grid gap-1 border-t border-slate-100 py-3 lg:hidden">
      {navItems.map(([id, label]) => <a key={id} href={`#${id}`} onClick={go} className={`rounded-xl px-4 py-2.5 text-sm font-bold ${active === id ? 'bg-blue-50 text-[#175CD3]' : 'text-slate-700'}`}>{label}</a>)}
    </div>}
  </header>
}

const dividerPaths = {
  jagged: 'M0,50 C90,5 165,15 250,45 L330,20 L420,58 L520,24 L620,48 L710,12 L810,48 L910,22 L1020,55 L1120,15 L1200,38 L1200,88 L0,88 Z',
  smear: 'M0,40 Q100,3 210,36 T430,37 T650,30 T870,43 T1080,22 Q1150,15 1200,36 L1200,82 L0,82Z',
  angle: 'M0,20 L430,58 L760,8 L1200,52 L1200,84 L0,84Z',
  drip: 'M0,25 Q130,5 270,28 T560,24 T850,28 T1200,20 L1200,53 L1110,51 L1080,80 L1050,51 L790,54 L770,72 L748,53 L470,55 L440,82 L415,54 L0,58Z',
  torn: 'M0,20 L90,46 L170,24 L250,55 L335,18 L430,48 L520,20 L610,56 L700,25 L790,50 L880,16 L970,54 L1080,24 L1200,45 L1200,84 L0,84Z',
  blob: 'M0,45 C140,66 210,2 350,35 C470,64 540,8 675,32 C820,62 920,6 1040,38 C1110,57 1160,44 1200,30 L1200,86 L0,86Z',
  streak: 'M0,48 C210,9 370,63 570,30 C760,1 950,70 1200,20 L1200,62 C930,78 760,43 570,69 C330,93 180,45 0,82Z',
}

function PaintDivider({ type, colors, flip = false }) {
  const ref = useRef(null)
  return <div ref={ref} className={`paint-divider relative h-16 overflow-hidden sm:h-20 ${flip ? '-scale-x-100' : ''}`} aria-hidden="true">
    <svg viewBox="0 0 1200 88" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
      <defs><linearGradient id={`g-${type}`} x1="0" y1="0" x2="1" y2=".5"><stop stopColor={colors[0]} /><stop offset="1" stopColor={colors[1]} /></linearGradient></defs>
      <path d={dividerPaths[type]} fill={`url(#g-${type})`} />
    </svg>
  </div>
}

function SectionHeading({ kicker, title, intro, center = false }) {
  return <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} className={`${center ? 'mx-auto text-center' : ''} max-w-3xl`}>
    <div className={`mb-4 flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.2em] text-[#175CD3] ${center ? 'justify-center' : ''}`}><span className="h-2 w-2 rounded-full bg-[#F36C35]" />{kicker}</div>
    <h2 className="display text-balance text-3xl leading-[1.08] text-[#12233f] sm:text-5xl">{title}</h2>
    {intro && <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">{intro}</p>}
  </motion.div>
}

function PaintPhoto({ src, alt, label, color = '#F4C430', className = '' }) {
  const card = useRef(null)
  const splash = useRef(null)
  const onMove = e => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = card.current.getBoundingClientRect()
    gsap.set(splash.current, { left: e.clientX - r.left - 35, top: e.clientY - r.top - 35 })
  }
  const onEnter = () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    gsap.fromTo(splash.current, { opacity: 0, scale: .15, rotation: -18 }, { opacity: .92, scale: 1, rotation: 8, duration: .42, ease: 'back.out(1.8)' })
  }
  const onLeave = () => gsap.to(splash.current, { opacity: 0, scale: .6, duration: .2 })
  return <div ref={card} onMouseMove={onMove} onMouseEnter={onEnter} onMouseLeave={onLeave} className={`group relative min-w-0 w-full overflow-hidden rounded-[2rem] bg-slate-100 ${className}`}>
    <img src={src} alt={alt} className="h-full min-w-0 max-w-full w-full object-cover transition duration-700 group-hover:scale-[1.035]" />
    <div ref={splash} className="splash" style={{ '--splash': color }} />
    {label && <div className="absolute bottom-4 left-4 rounded-full bg-white/95 px-4 py-2 text-xs font-extrabold uppercase tracking-wider text-[#12233f] shadow-lg">{label}</div>}
  </div>
}

function Hero() {
  return <section id="home" className="relative overflow-hidden pt-[72px]">
    <div className="section-shell grid min-h-[760px] items-center gap-12 py-14 lg:grid-cols-[1.05fr_.95fr] lg:py-20">
      <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7 }} className="relative z-10 min-w-0">
        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-extrabold uppercase tracking-[.16em] text-[#175CD3]"><MapPin size={14} /> Commercial painters · Melbourne</div>
        <h1 className="display text-balance text-[clamp(2.7rem,7vw,6.6rem)] leading-[.94] text-[#12233f]">Professional <span className="relative inline-block text-[#175CD3]">commercial<svg className="absolute -bottom-2 left-0 -z-10 h-4 w-full" viewBox="0 0 420 20" preserveAspectRatio="none"><path d="M4 13 C100 2 255 20 416 7" fill="none" stroke="#F4C430" strokeWidth="12" strokeLinecap="round" /></svg></span> painting services in Melbourne</h1>
        <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-600">Superior Plus Painting delivers reliable commercial painting for businesses, builders, property managers, body corporates and industrial facilities—completed safely, on time, and to a professional standard.</p>
        <div className="mt-9 flex flex-wrap items-center gap-4">
          <motion.a whileHover={{ y: -3 }} whileTap={{ scale: .98 }} href="#contact" className="group inline-flex items-center gap-3 rounded-full bg-[#F36C35] px-7 py-4 font-extrabold text-white shadow-[0_10px_25px_rgba(243,108,53,.25)]">Get a Free Quote <ArrowDownRight className="transition group-hover:rotate-45" size={20} /></motion.a>
          <a href="#services" className="inline-flex items-center gap-2 px-3 py-4 font-bold text-[#12233f]">Explore our services <ArrowDownRight size={18} /></a>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm font-bold text-slate-600">{['Projects of all sizes', 'Safe & organised', 'Minimal downtime'].map(x => <span key={x} className="flex items-center gap-2"><CheckCircle2 size={17} className="text-[#148A68]" />{x}</span>)}</div>
      </motion.div>
      <motion.div initial={{ opacity: 0, scale: .94, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: .15, duration: .8 }} className="relative mx-auto min-w-0 w-full max-w-[580px]">
        <div className="absolute -inset-6 rotate-3 rounded-[32%_68%_45%_55%/56%_36%_64%_44%] bg-gradient-to-br from-[#175CD3] to-[#0E4EBD]" />
        <div className="absolute -right-10 -top-10 h-28 w-28 rounded-[43%_57%_38%_62%] bg-[#F4C430]" />
        <PaintPhoto src={asset('images/office-painting.png')} alt="Commercial painters refreshing a modern office interior" className="paint-shadow relative aspect-[4/5] lg:min-h-[500px]" />
        <div className="absolute -bottom-8 -left-5 max-w-[220px] rotate-[-3deg] rounded-2xl bg-white p-5 shadow-xl"><div className="display text-3xl text-[#175CD3]">Small to large</div><p className="mt-1 text-sm font-semibold text-slate-500">From retail fit-outs to offices and industrial warehouses.</p></div>
      </motion.div>
    </div>
    <PaintDivider type="jagged" colors={['#D62976', '#B91E64']} />
  </section>
}

function Services() {
  return <section id="services" className="scroll-mt-20 py-20 sm:py-28">
    <div className="section-shell">
      <SectionHeading kicker="What we paint" title="Commercial painting, covered end to end." intro="Flexible painting services for Melbourne workplaces and properties, delivered with the same careful preparation and professional finish." />
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {services.map((s, i) => <motion.article key={s} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .2 }} transition={{ delay: i % 5 * .05 }} whileHover={{ y: -5 }} className="relative min-h-44 overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_7px_22px_rgba(18,35,63,.05)]">
          <span className={`absolute right-[-18px] top-[-22px] h-20 w-20 rotate-12 rounded-[35%_65%_50%_50%] ${i % 3 === 0 ? 'bg-[#175CD3]' : i % 3 === 1 ? 'bg-[#F4C430]' : 'bg-[#148A68]'}`} />
          <PaintRoller className="relative z-10 mb-8" size={22} color={i % 3 === 1 ? '#12233f' : '#fff'} />
          <h3 className="relative z-10 text-[15px] font-extrabold leading-5 text-[#12233f]">{s}</h3>
        </motion.article>)}
      </div>
    </div>
    <div className="mt-16"><PaintDivider type="smear" colors={['#148A68', '#0F7659']} flip /></div>
  </section>
}

function Process() {
  return <section id="process" className="scroll-mt-20 py-16 sm:py-24">
    <div className="section-shell grid gap-14 lg:grid-cols-[.85fr_1.15fr]">
      <div><SectionHeading kicker="How it works" title="A clear process. No messy surprises." intro="Careful planning keeps your site organised, your people informed and your project moving." />
        <PaintPhoto src={asset('images/retail-painting.png')} alt="Painter applying a commercial finish in a modern retail fit-out" label="Planned around your business" color="#F4C430" className="mt-9 aspect-[4/3]" />
      </div>
      <ol className="relative space-y-3 before:absolute before:bottom-8 before:left-7 before:top-8 before:w-px before:bg-slate-200">
        {process.map((step, i) => <motion.li key={step} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, amount: .4 }} className="relative flex gap-5 rounded-2xl border border-transparent bg-white p-4 transition hover:border-slate-200 hover:shadow-lg">
          <span className={`relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-[42%_58%_48%_52%] display text-lg text-white ${i % 2 ? 'bg-[#6C4BD3]' : 'bg-[#D62976]'}`}>0{i + 1}</span>
          <div className="pt-1"><p className="mb-1 text-xs font-extrabold uppercase tracking-[.14em] text-slate-400">Step {i + 1}</p><p className="font-bold leading-6 text-[#12233f]">{step}</p></div>
        </motion.li>)}
      </ol>
    </div>
    <div className="mt-16"><PaintDivider type="angle" colors={['#F4C430', '#E5B517']} /></div>
  </section>
}

function Why() {
  const points = ['Consistent quality', 'Clear communication', 'Dependable service', 'Safe work practices', 'Organised job sites', 'Durable paint systems']
  return <section id="why" className="scroll-mt-20 py-20 sm:py-28">
    <div className="section-shell grid items-center gap-12 lg:grid-cols-2">
      <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative">
        <div className="absolute -left-5 -top-5 h-full w-full -rotate-3 rounded-[2rem] bg-[#6C4BD3]" />
        <PaintPhoto src={asset('images/warehouse-painting.png')} alt="Commercial painters safely painting a Melbourne industrial warehouse" label="Safety. Quality. Reliability." color="#F4C430" className="relative aspect-[4/3]" />
      </motion.div>
      <div><SectionHeading kicker="Why Superior Plus" title="Professional from the first coat to the final clean-up." intro="We’re committed to consistent quality, clear communication and dependable service. Our painters work efficiently to reduce downtime, with durable systems made for busy commercial environments." />
        <div className="mt-8 grid gap-3 sm:grid-cols-2">{points.map((p, i) => <motion.div key={p} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 font-bold"><span className={`grid h-7 w-7 place-items-center rounded-full ${i % 2 ? 'bg-violet-100 text-[#6C4BD3]' : 'bg-green-100 text-[#148A68]'}`}><Check size={15} strokeWidth={3} /></span>{p}</motion.div>)}</div>
      </div>
    </div>
    <div className="mt-16"><PaintDivider type="drip" colors={['#175CD3', '#0E4EBD']} flip /></div>
  </section>
}

function Industries() {
  return <section id="industries" className="scroll-mt-20 py-20 sm:py-28">
    <div className="section-shell">
      <SectionHeading kicker="Industries" title="Experience across the places Melbourne works." intro="We work with commercial clients, operators and property teams throughout Melbourne." center />
      <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">{industries.map(([Icon, label], i) => <motion.div key={label} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} whileHover={{ y: -4, rotate: i % 2 ? 1 : -1 }} className="group rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-sm"><span className={`mx-auto mb-4 grid h-12 w-12 place-items-center rounded-2xl transition group-hover:rotate-6 ${i % 3 === 0 ? 'bg-orange-50 text-[#F36C35]' : i % 3 === 1 ? 'bg-blue-50 text-[#175CD3]' : 'bg-fuchsia-50 text-[#D62976]'}`}><Icon size={23} /></span><h3 className="text-sm font-extrabold leading-5">{label}</h3></motion.div>)}</div>
    </div>
    <div className="mt-16"><PaintDivider type="torn" colors={['#F36C35', '#DD5724']} /></div>
  </section>
}

function Areas() {
  return <section id="areas" className="scroll-mt-20 py-20 sm:py-28">
    <div className="section-shell grid gap-12 lg:grid-cols-[.75fr_1.25fr]">
      <SectionHeading kicker="Service area" title="Local to Melbourne’s south-east—and ready to roll." intro="Our commercial painting team services these suburbs and surrounding areas." />
      <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="relative overflow-hidden rounded-[2rem] border border-blue-100 bg-blue-50/60 p-6 sm:p-10">
        <svg className="absolute -right-16 -top-20 h-72 w-72 text-[#175CD3]/5" viewBox="0 0 200 200" fill="currentColor"><path d="M100 5c-38 0-69 30-69 68 0 53 69 122 69 122s69-69 69-122c0-38-31-68-69-68Zm0 93a28 28 0 1 1 0-56 28 28 0 0 1 0 56Z" /></svg>
        <div className="relative flex flex-wrap gap-3">{areas.map((area, i) => <span key={area} className={`inline-flex items-center gap-2 rounded-full border bg-white px-4 py-3 text-sm font-bold shadow-sm ${i === areas.length - 1 ? 'border-[#F36C35] text-[#F36C35]' : 'border-blue-100 text-[#12233f]'}`}><MapPin size={15} className={i % 2 ? 'text-[#D62976]' : 'text-[#175CD3]'} />{area}</span>)}</div>
      </motion.div>
    </div>
    <div className="mt-16"><PaintDivider type="blob" colors={['#D62976', '#BA1E63']} flip /></div>
  </section>
}

function Contact() {
  const [sent, setSent] = useState(false)
  const submit = e => { e.preventDefault(); setSent(true) }
  return <section id="contact" className="scroll-mt-20 pb-10 pt-16 sm:pt-24">
    <div className="section-shell overflow-hidden rounded-[2.5rem] bg-[#12233f] text-white shadow-[0_28px_70px_rgba(18,35,63,.2)]">
      <div className="grid lg:grid-cols-[.8fr_1.2fr]">
        <div className="noise relative overflow-hidden p-8 sm:p-12 lg:p-14">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-[40%_60%_48%_52%] bg-gradient-to-br from-[#6C4BD3] to-[#D62976] opacity-80" />
          <div className="relative z-10"><div className="mb-5 text-xs font-extrabold uppercase tracking-[.2em] text-[#F4C430]">Request a quote</div><h2 className="display text-balance text-4xl leading-[1.05] sm:text-5xl">Let’s give your property a professional finish.</h2><p className="mt-6 leading-7 text-slate-300">Whether it’s a single office repainted or a complete commercial property makeover, Superior Plus Painting is ready to help. Request a free, no-obligation quotation.</p>
            <div className="mt-9 space-y-3 text-sm font-bold">{['Free, no-obligation quotation', 'Scheduling around business hours', 'Commercial projects of all sizes'].map(x => <div key={x} className="flex items-center gap-3"><span className="grid h-7 w-7 place-items-center rounded-full bg-white/10"><Check size={15} /></span>{x}</div>)}</div>
          </div>
        </div>
        <form onSubmit={submit} className="bg-slate-50 p-7 text-[#12233f] sm:p-12" aria-label="Free quote request">
          {sent ? <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} className="grid h-full min-h-96 place-items-center text-center"><div><span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-green-100 text-[#148A68]"><CheckCircle2 size={32} /></span><h3 className="display text-3xl">Thanks for reaching out.</h3><p className="mt-3 max-w-md text-slate-600">Your quote request is ready to be sent. Connect this form to your preferred email or CRM endpoint when you launch the site.</p><button type="button" onClick={() => setSent(false)} className="mt-6 font-bold text-[#175CD3]">Send another request</button></div></motion.div> : <>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="text-sm font-bold">Name *<input required className="field mt-2" name="name" autoComplete="name" placeholder="Your name" /></label>
              <label className="text-sm font-bold">Business / Property<input className="field mt-2" name="business" placeholder="Business name" /></label>
              <label className="text-sm font-bold">Phone *<input required type="tel" className="field mt-2" name="phone" autoComplete="tel" placeholder="04xx xxx xxx" /></label>
              <label className="text-sm font-bold">Email *<input required type="email" className="field mt-2" name="email" autoComplete="email" placeholder="you@business.com.au" /></label>
              <label className="text-sm font-bold sm:col-span-2">Suburb<input className="field mt-2" name="suburb" autoComplete="address-level2" placeholder="Project suburb" /></label>
              <label className="text-sm font-bold sm:col-span-2">Tell us about the project *<textarea required className="field mt-2 min-h-32 resize-y" name="message" placeholder="Property type, areas to paint, and preferred timing…" /></label>
            </div>
            <motion.button whileHover={{ y: -2 }} whileTap={{ scale: .98 }} className="mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#F36C35] px-7 py-4 font-extrabold text-white shadow-lg sm:w-auto">Request My Free Quote <ArrowRight size={19} /></motion.button>
          </>}
        </form>
      </div>
    </div>
    <div className="section-shell mt-10 flex flex-col items-center justify-between gap-5 border-t border-slate-200 pt-7 text-center text-sm text-slate-500 sm:flex-row sm:text-left"><Logo /><p>© {new Date().getFullYear()} Superior Plus Painting. Commercial painters Melbourne.</p><a href="#home" className="font-bold text-[#175CD3]">Back to top ↑</a></div>
  </section>
}

export default function App() {
  const [active, setActive] = useState('home')
  const reduced = useReducedMotion()
  useEffect(() => {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: '-35% 0px -55% 0px' })
    navItems.forEach(([id]) => { const el = document.getElementById(id); if (el) observer.observe(el) })
    return () => observer.disconnect()
  }, [])
  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.paint-divider svg').forEach((el, i) => {
        gsap.fromTo(el, { scaleX: 0, transformOrigin: i % 2 ? '100% 50%' : '0% 50%', y: 8 }, { scaleX: 1, y: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 94%' } })
        gsap.to(el, { yPercent: i % 2 ? 8 : -8, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: .6 } })
      })
    })
    return () => ctx.revert()
  }, [reduced])
  return <><Navbar active={active} /><main><Hero /><Services /><Process /><Why /><Industries /><Areas /><Contact /></main></>
}
