import { useState, useEffect, useRef } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import api from '../lib/api'
import PropertyCard from '../components/PropertyCard'
import { assets } from '../assets/assets'
import { useLanguage } from '../contexts/LanguageContext'

/* ─── Animation variants ────────────────────────────────────────────── */
const fromBottom = (delay = 0) => ({
  hidden: { opacity: 0, y: 56 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1], delay } },
})
const fromLeft = (delay = 0) => ({
  hidden: { opacity: 0, x: -64 },
  show: { opacity: 1, x: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1], delay } },
})
const fromRight = (delay = 0) => ({
  hidden: { opacity: 0, x: 64 },
  show: { opacity: 1, x: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1], delay } },
})
const stagger = (s = 0.12) => ({ hidden: {}, show: { transition: { staggerChildren: s } } })
const vp = { once: true, margin: '-80px' }

/* ─── Reduced-motion wrapper: returns identity variants when motion reduced ── */
const useMotionVariants = () => {
  const shouldReduce = useReducedMotion()
  if (shouldReduce) {
    const instant = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.01 } } }
    return {
      fromBottom: () => instant,
      fromLeft: () => instant,
      fromRight: () => instant,
      stagger: () => ({ hidden: {}, show: {} }),
    }
  }
  return { fromBottom, fromLeft, fromRight, stagger }
}

/* ─── CountUp ───────────────────────────────────────────────────────── */
const CountUp = ({ target, suffix = '' }) => {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const started = useRef(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const num = parseInt(target)
        const step = Math.ceil(num / 50)
        let cur = 0
        const timer = setInterval(() => {
          cur = Math.min(cur + step, num)
          setCount(cur)
          if (cur >= num) clearInterval(timer)
        }, 28)
      }
    })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [target])
  return <span ref={ref}>{count}{suffix}</span>
}

/* ─── Spinner ───────────────────────────────────────────────────────── */
const Spinner = () => (
  <div className="flex justify-center py-16">
    <div className="h-9 w-9 animate-spin rounded-full border-2 border-[#4b6741] border-t-transparent" />
  </div>
)

/* ─── Service icons ─────────────────────────────────────────────────── */
const icons = {
  realestate: (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l9-9 9 9M5 10v9a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1v-9" />
    </svg>
  ),
  architecture: (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
    </svg>
  ),
  construction: (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 21h8m-4 0v-4m-7-4h18M5 3h14l1 10H4L5 3z" />
    </svg>
  ),
  renovation: (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.232 5.232l3.536 3.536M9 11l6-6 3 3-6 6H9v-3z" />
    </svg>
  ),
  interior: (
    <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
    </svg>
  ),
}

const SERVICE_KEYS = ['realestate', 'architecture', 'construction', 'renovation', 'interior']
const SERVICE_HREFS = {
  realestate: '/properties',
  architecture: '/architecture',
  construction: '/construction',
  renovation: '/renovation',
  interior: '/interior-design',
}

const trustIconPaths = {
  trusted: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z',
  local: 'M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z',
  endtoend: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
  international: 'M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129',
}

/* ─── Main component ────────────────────────────────────────────────── */
export default function HomePage() {
  const navigate = useNavigate()
  const { t } = useLanguage()
  const mv = useMotionVariants()

  const [featured, setFeatured] = useState([])
  const [saleCount, setSaleCount] = useState(0)
  const [rentCount, setRentCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [videoError, setVideoError] = useState(false)
  const [reviews, setReviews] = useState([])

  const heroRef = useRef(null)
  const { scrollY } = useScroll()
  const heroY = useTransform(scrollY, [0, 700], [0, 130])
  const heroOpacity = useTransform(scrollY, [0, 450], [1, 0])

  /* SEO */
  useEffect(() => {
    document.title = 'VarliKent — Architecture, Construction, Interior Design & Real Estate in Istanbul'
    let meta = document.querySelector('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.appendChild(meta)
    }
    meta.content = 'VarliKent is Istanbul\'s full-service property company — architecture, construction, renovation, interior design and real estate all under one roof.'
  }, [])

  /* Data fetching */
  useEffect(() => {
    Promise.all([
      api.get('/properties?featured=true&limit=6').catch(() => ({ data: { properties: [] } })),
      api.get('/properties/sale').catch(() => ({ data: { count: 0 } })),
      api.get('/properties/rent').catch(() => ({ data: { count: 0 } })),
    ]).then(([featRes, saleRes, rentRes]) => {
      setFeatured(featRes.data.properties || [])
      setSaleCount(saleRes.data.count || 0)
      setRentCount(rentRes.data.count || 0)
    }).finally(() => setLoading(false))
    api.get('/reviews').then(res => setReviews(res.data.reviews || [])).catch(() => {})
  }, [])

  return (
    <main className="w-full overflow-x-hidden" style={{ backgroundColor: '#080a0e' }}>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 1 — HERO
      ══════════════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        aria-label="Hero"
        className="relative flex min-h-screen items-center justify-center overflow-hidden"
      >
        {/* Villa fallback image — always present behind video */}
        {/* TODO: Replace assets.header_img with /images/hero-villa.jpg once saved */}
        <img
          src={assets.header_img}
          alt="Luxury Istanbul villa"
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Video overlay — plays on top of image when available */}
        {!videoError && (
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            onError={() => setVideoError(true)}
          >
            <source src="/videos/hero.webm" type="video/webm" />
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        )}

        {/* Parallax tint layer */}
        <motion.div
          className="absolute inset-0"
          style={{ y: heroY, background: 'rgba(8,10,14,0.18)' }}
        />

        {/* Cinematic dark gradient overlays */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to bottom, rgba(8,10,14,0.50) 0%, rgba(8,10,14,0.65) 45%, rgba(8,10,14,0.97) 100%)' }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(to right, rgba(8,10,14,0.42) 0%, transparent 38%, transparent 62%, rgba(8,10,14,0.42) 100%)' }}
        />

        {/* Bottom shimmer line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-px pointer-events-none"
          style={{ background: 'linear-gradient(to right, transparent, rgba(245,240,232,0.13), rgba(196,153,58,0.28), rgba(245,240,232,0.13), transparent)' }}
        />

        {/* Ambient green glow */}
        <div
          className="absolute pointer-events-none"
          style={{ top: '-5%', left: '-8%', width: 700, height: 700, background: 'radial-gradient(circle, rgba(75,103,65,0.15) 0%, transparent 68%)', filter: 'blur(70px)' }}
        />

        {/* Hero content */}
        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 mx-auto w-full max-w-5xl px-6 pt-28 pb-36 text-center text-white"
        >
          <motion.div variants={stagger(0.13)} initial="hidden" animate="show">

            <motion.p
              variants={mv.fromBottom(0)}
              style={{ color: '#c4993a', letterSpacing: '0.5em', fontSize: '0.67rem' }}
              className="mb-6 font-semibold uppercase"
            >
              {t.hero.label}
            </motion.p>

            <motion.h1
              variants={mv.fromBottom(0.08)}
              style={{
                fontFamily: 'Cinzel, serif',
                fontSize: 'clamp(2.8rem, 8vw, 6rem)',
                lineHeight: 1.06,
                fontWeight: 700,
                color: '#f5f0e8',
              }}
            >
              {t.hero.heading1}
              <br />
              <span style={{ color: '#f5f0e8' }}>{t.hero.heading2}</span>
              <br />
              <span style={{ color: '#4b6741' }}>{t.hero.heading3}</span>
            </motion.h1>

            {/* Gold + marble rule */}
            <motion.div
              variants={mv.fromBottom(0.16)}
              className="mx-auto my-8 flex items-center justify-center gap-3"
            >
              <div style={{ width: 36, height: 1, background: 'linear-gradient(to right, transparent, rgba(245,240,232,0.35))' }} />
              <div style={{ width: 56, height: 1, backgroundColor: '#c4993a', opacity: 0.85 }} />
              <div style={{ width: 36, height: 1, background: 'linear-gradient(to left, transparent, rgba(245,240,232,0.35))' }} />
            </motion.div>

            <motion.p
              variants={mv.fromBottom(0.22)}
              className="mx-auto max-w-xl text-base leading-relaxed text-slate-300 md:text-lg"
            >
              {t.hero.subtitle}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              variants={mv.fromBottom(0.3)}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                to="/#services"
                className="rounded-full px-9 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#3d5535]"
                style={{ backgroundColor: '#4b6741' }}
              >
                {t.hero.ctaPrimary}
              </Link>
              <Link
                to="/properties"
                className="rounded-full border border-white/25 px-9 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-[#f5f0e8]/50 hover:bg-white/5"
              >
                {t.hero.ctaSecondary}
              </Link>
            </motion.div>

            {/* Mini stats row */}
            <motion.div
              variants={mv.fromBottom(0.38)}
              className="mt-14 flex flex-wrap items-center justify-center gap-10"
            >
              {[
                { n: '500', s: '+', l: t.hero.stats.properties },
                { n: '10', s: '+', l: t.hero.stats.years },
                { n: '40', s: '+', l: t.hero.stats.districts },
                { n: '98', s: '%', l: t.hero.stats.satisfaction },
              ].map(({ n, s, l }) => (
                <div key={l} className="flex flex-col items-center gap-1">
                  <span style={{ fontFamily: 'Cinzel, serif', fontSize: '1.75rem', color: '#f5f0e8', fontWeight: 700 }}>
                    <CountUp target={n} suffix={s} />
                  </span>
                  <span className="text-[10px] tracking-widest uppercase text-slate-500">{l}</span>
                </div>
              ))}
            </motion.div>

          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <span className="text-[10px] tracking-[0.4em] uppercase text-slate-600">{t.hero.scroll}</span>
          <motion.div
            animate={{ scaleY: [0, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: 1, height: 44, backgroundColor: '#c4993a', transformOrigin: 'top' }}
          />
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 2 — SERVICES
      ══════════════════════════════════════════════════════════════ */}
      <section
        id="services"
        aria-label="Services"
        style={{ backgroundColor: '#0e1520' }}
        className="py-24 border-t border-white/5 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(245,240,232,0.1), transparent)' }} />

        <div className="mx-auto max-w-7xl px-6">
          <motion.div initial="hidden" whileInView="show" viewport={vp} variants={stagger()} className="mb-14 text-center">
            <motion.p
              variants={mv.fromBottom()}
              style={{ color: '#c4993a', letterSpacing: '0.45em', fontSize: '0.68rem' }}
              className="mb-3 uppercase"
            >
              {t.services.label}
            </motion.p>
            <motion.h2
              variants={mv.fromBottom(0.06)}
              style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', color: '#f5f0e8' }}
            >
              {t.services.heading}
            </motion.h2>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {SERVICE_KEYS.map((key, i) => (
              <motion.div
                key={key}
                initial="hidden"
                whileInView="show"
                viewport={vp}
                variants={mv.fromBottom(i * 0.1)}
              >
                <Link
                  to={SERVICE_HREFS[key]}
                  className="group flex flex-col gap-4 rounded-2xl border border-white/6 p-6 h-full transition-all duration-300 hover:border-[#4b6741]/50"
                  style={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
                >
                  <span className="text-[#4b6741] transition-colors group-hover:text-[#c4993a]">{icons[key]}</span>
                  <div className="flex-1">
                    <h3
                      style={{ fontFamily: 'Cinzel, serif', fontSize: '0.85rem', color: '#f5f0e8' }}
                      className="mb-2 group-hover:text-[#c4993a] transition-colors"
                    >
                      {t.services.items[key]?.label}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-500">{t.services.items[key]?.desc}</p>
                  </div>
                  <span className="flex items-center gap-1 text-[10px] text-[#4b6741] opacity-0 transition-all group-hover:opacity-100 group-hover:translate-x-0.5">
                    {t.services.learnMore}
                    <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 3 — ABOUT
      ══════════════════════════════════════════════════════════════ */}
      <section
        aria-label="About VarliKent"
        style={{ backgroundColor: '#080a0e' }}
        className="py-24 relative overflow-hidden"
      >
        <div
          className="absolute pointer-events-none"
          style={{ bottom: '-10%', right: '-5%', width: 600, height: 600, background: 'radial-gradient(circle, rgba(196,153,58,0.06) 0%, transparent 70%)', filter: 'blur(80px)' }}
        />

        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2 items-center">

            {/* Left — stat column */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={vp}
              variants={mv.fromLeft()}
              className="flex flex-col gap-6"
            >
              {[
                { value: t.about?.stat1value || '10+', label: t.about?.stat1label || 'Years Experience' },
                { value: t.about?.stat2value || '500+', label: t.about?.stat2label || 'Projects Delivered' },
                { value: t.about?.stat3value || '5', label: t.about?.stat3label || 'Services Under One Roof' },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="flex items-center gap-6 rounded-2xl p-7"
                  style={{ backgroundColor: 'rgba(245,240,232,0.025)', border: '1px solid rgba(245,240,232,0.07)' }}
                >
                  <span
                    style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(2.4rem,5vw,3.2rem)', color: '#c4993a', fontWeight: 700, lineHeight: 1, minWidth: '5rem' }}
                  >
                    {stat.value}
                  </span>
                  <span className="text-sm text-slate-400 leading-snug uppercase tracking-wider">{stat.label}</span>
                </div>
              ))}
            </motion.div>

            {/* Right — text content */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={vp}
              variants={stagger(0.1)}
              className="lg:pl-8"
            >
              <motion.p
                variants={mv.fromRight()}
                style={{ color: '#c4993a', letterSpacing: '0.45em', fontSize: '0.68rem' }}
                className="mb-4 uppercase"
              >
                {t.about?.label || 'Who We Are'}
              </motion.p>
              <motion.h2
                variants={mv.fromRight(0.06)}
                style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.7rem,3.8vw,2.5rem)', color: '#f5f0e8', lineHeight: 1.18 }}
              >
                {t.about?.heading || "Istanbul's Complete Property Company"}
              </motion.h2>
              <motion.p
                variants={mv.fromRight(0.12)}
                className="mt-6 text-slate-400 leading-relaxed text-sm"
              >
                {t.about?.body1 || "VarliKent is Istanbul's full-service property company. We don't just find properties — we design them, build them, renovate them, and bring them to life with exceptional interior work."}
              </motion.p>
              <motion.p
                variants={mv.fromRight(0.18)}
                className="mt-4 text-slate-400 leading-relaxed text-sm"
              >
                {t.about?.body2 || 'Founded with a vision to unify the property lifecycle under one trusted name, we serve homeowners, developers, and investors seeking excellence at every stage.'}
              </motion.p>
              <motion.div variants={mv.fromRight(0.24)} className="mt-8">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#c4993a]/50 hover:text-[#c4993a]"
                >
                  {t.about?.cta || 'Our Story'}
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 4 — BUY / RENT
      ══════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Buy or Rent"
        style={{ backgroundColor: '#0e1520' }}
        className="py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <motion.div initial="hidden" whileInView="show" viewport={vp} variants={stagger()} className="mb-14 text-center">
            <motion.p
              variants={mv.fromBottom()}
              style={{ color: '#c4993a', letterSpacing: '0.45em', fontSize: '0.68rem' }}
              className="mb-3 uppercase"
            >
              {t.browse.label}
            </motion.p>
            <motion.h2
              variants={mv.fromBottom(0.06)}
              style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', color: '#f5f0e8' }}
            >
              {t.browse.heading}
            </motion.h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2">
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={vp}
              variants={mv.fromLeft()}
              onClick={() => navigate('/buy')}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/6 p-10 transition-all duration-300 hover:border-white/12"
              style={{ background: 'linear-gradient(135deg, #0f1a14 0%, #111820 100%)' }}
            >
              <div className="absolute -top-10 -right-10 h-44 w-44 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-35" style={{ backgroundColor: '#4b6741' }} />
              <svg className="relative h-10 w-10 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#4b6741' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 12l9-9 9 9M5 10v9a1 1 0 001 1h4v-6h4v6h4a1 1 0 001-1v-9" />
              </svg>
              <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.4rem', color: '#f5f0e8' }} className="mb-2">{t.browse.sale.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">{t.browse.sale.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">{saleCount} {t.browse.listings}</span>
                <span className="flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white" style={{ backgroundColor: '#4b6741' }}>
                  {t.browse.sale.btn}
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={vp}
              variants={mv.fromRight()}
              onClick={() => navigate('/rent')}
              className="group relative cursor-pointer overflow-hidden rounded-2xl border border-white/6 p-10 transition-all duration-300 hover:border-white/12"
              style={{ background: 'linear-gradient(135deg, #14181a 0%, #0e1520 100%)' }}
            >
              <div className="absolute -top-10 -right-10 h-44 w-44 rounded-full opacity-20 blur-3xl transition-opacity group-hover:opacity-35" style={{ backgroundColor: '#c4993a' }} />
              <svg className="relative h-10 w-10 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: '#c4993a' }}>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
              </svg>
              <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.4rem', color: '#f5f0e8' }} className="mb-2">{t.browse.rent.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-6">{t.browse.rent.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">{rentCount} {t.browse.listings}</span>
                <span className="flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white" style={{ backgroundColor: '#c4993a' }}>
                  {t.browse.rent.btn}
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 5 — WHY VARLIKENT (trust)
      ══════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Why VarliKent"
        style={{ backgroundColor: '#080a0e' }}
        className="py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-16 lg:grid-cols-2 items-center">

            <motion.div initial="hidden" whileInView="show" viewport={vp} variants={mv.fromLeft()} className="relative">
              <div className="overflow-hidden rounded-2xl" style={{ border: '1px solid rgba(245,240,232,0.08)' }}>
                <img
                  src={assets.brand_img}
                  alt="VarliKent luxury real estate Istanbul"
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div
                className="absolute -bottom-6 -right-6 hidden lg:block rounded-xl px-6 py-5"
                style={{ background: 'linear-gradient(135deg, #0e1520 0%, #111820 100%)', border: '1px solid rgba(196,153,58,0.25)' }}
              >
                <p style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', color: '#c4993a', fontWeight: 700 }}>10+</p>
                <p className="text-xs text-slate-400 tracking-wider uppercase mt-1">{t.trust.stat}</p>
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="show" viewport={vp} variants={stagger(0.1)} className="lg:pl-8">
              <motion.p
                variants={mv.fromRight()}
                style={{ color: '#c4993a', letterSpacing: '0.45em', fontSize: '0.68rem' }}
                className="mb-4 uppercase"
              >
                {t.trust.label}
              </motion.p>
              <motion.h2
                variants={mv.fromRight(0.06)}
                style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.6rem,3.5vw,2.3rem)', color: '#f5f0e8', lineHeight: 1.22 }}
              >
                {t.trust.heading}
              </motion.h2>
              <motion.p
                variants={mv.fromRight(0.12)}
                className="mt-5 text-slate-400 leading-relaxed text-sm"
              >
                {t.trust.body}
              </motion.p>

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {Object.entries(t.trust.points).map(([key, pt], i) => (
                  <motion.div
                    key={key}
                    variants={mv.fromBottom(i * 0.08)}
                    className="flex gap-3 p-5 rounded-xl transition-colors hover:border-[#4b6741]/30"
                    style={{ backgroundColor: 'rgba(245,240,232,0.02)', border: '1px solid rgba(245,240,232,0.06)' }}
                  >
                    <svg className="h-6 w-6 shrink-0 mt-0.5" style={{ color: '#4b6741' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d={trustIconPaths[key]} />
                    </svg>
                    <div>
                      <h4 style={{ fontFamily: 'Cinzel, serif', fontSize: '0.82rem', color: '#f5f0e8' }} className="mb-1">{pt.title}</h4>
                      <p className="text-xs text-slate-500 leading-relaxed">{pt.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 6 — PROCESS
      ══════════════════════════════════════════════════════════════ */}
      <section
        id="process"
        aria-label="How We Work"
        style={{ backgroundColor: '#0e1520' }}
        className="py-24 relative overflow-hidden"
      >
        {/* Blueprint grid overlay */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: 'linear-gradient(rgba(245,240,232,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(245,240,232,0.028) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(196,153,58,0.2), transparent)' }} />

        <div className="relative mx-auto max-w-7xl px-6">
          <motion.div initial="hidden" whileInView="show" viewport={vp} variants={stagger()} className="mb-16 text-center">
            <motion.p
              variants={mv.fromBottom()}
              style={{ color: '#c4993a', letterSpacing: '0.45em', fontSize: '0.68rem' }}
              className="mb-3 uppercase"
            >
              {t.process?.label || 'How We Work'}
            </motion.p>
            <motion.h2
              variants={mv.fromBottom(0.06)}
              style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', color: '#f5f0e8' }}
            >
              {t.process?.heading || 'From Vision to Handover'}
            </motion.h2>
          </motion.div>

          {/* Steps */}
          <div className="relative">
            {/* Connecting line — desktop only */}
            <div
              className="absolute top-10 left-0 right-0 hidden lg:block h-px"
              style={{ background: 'linear-gradient(to right, transparent 5%, rgba(196,153,58,0.2) 15%, rgba(196,153,58,0.2) 85%, transparent 95%)' }}
            />

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
              {(t.process?.steps || [
                { num: '01', title: 'Consult', desc: 'We listen to your vision, brief and budget — then map a clear path forward.' },
                { num: '02', title: 'Design', desc: 'Our architects craft plans balancing beauty, function and long-term value.' },
                { num: '03', title: 'Build', desc: "Our construction teams deliver to Istanbul's highest quality and seismic standards." },
                { num: '04', title: 'Renovate & Finish', desc: 'Precision renovation and premium interior fit-out transform every space.' },
                { num: '05', title: 'Sell or Rent', desc: 'Our real estate team places your property with qualified buyers and tenants.' },
              ]).map((step, i) => (
                <motion.article
                  key={step.num}
                  initial="hidden"
                  whileInView="show"
                  viewport={vp}
                  variants={mv.fromBottom(i * 0.1)}
                  className="relative flex flex-col"
                >
                  {/* Step number — oversized editorial */}
                  <div
                    className="mb-5 relative"
                    style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(3rem,5vw,4rem)', fontWeight: 700, lineHeight: 1, color: 'rgba(196,153,58,0.18)', userSelect: 'none' }}
                  >
                    {step.num}
                    <div
                      className="absolute bottom-1 left-0 h-px w-8"
                      style={{ backgroundColor: '#c4993a', opacity: 0.5 }}
                    />
                  </div>
                  <h3
                    style={{ fontFamily: 'Cinzel, serif', fontSize: '0.9rem', color: '#f5f0e8' }}
                    className="mb-3"
                  >
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.desc}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 7 — FEATURED PROPERTIES
      ══════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Featured Properties"
        style={{ backgroundColor: '#080a0e' }}
        className="py-24 relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/4 right-1/4 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(245,240,232,0.15), transparent)' }} />

        <div className="mx-auto max-w-7xl px-6">
          <motion.div initial="hidden" whileInView="show" viewport={vp} variants={stagger()} className="mb-14 text-center">
            <motion.p
              variants={mv.fromBottom()}
              style={{ color: '#c4993a', letterSpacing: '0.45em', fontSize: '0.68rem' }}
              className="mb-3 uppercase"
            >
              {t.featured.label}
            </motion.p>
            <motion.h2
              variants={mv.fromBottom(0.06)}
              style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', color: '#f5f0e8' }}
            >
              {t.featured.heading}
            </motion.h2>
            <motion.p
              variants={mv.fromBottom(0.12)}
              className="mx-auto mt-4 max-w-xl text-slate-400 text-sm leading-relaxed"
            >
              {t.featured.subtitle}
            </motion.p>
          </motion.div>

          {loading ? (
            <Spinner />
          ) : featured.length > 0 ? (
            <>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {featured.slice(0, 3).map((p, i) => (
                  <motion.div
                    key={p._id}
                    initial="hidden"
                    whileInView="show"
                    viewport={vp}
                    variants={mv.fromBottom(i * 0.1)}
                  >
                    <PropertyCard property={p} />
                  </motion.div>
                ))}
              </div>
              <motion.div
                initial="hidden"
                whileInView="show"
                viewport={vp}
                variants={mv.fromBottom(0.1)}
                className="mt-12 text-center"
              >
                <button
                  onClick={() => navigate('/properties')}
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#4b6741] hover:text-[#4b6741] cursor-pointer"
                >
                  {t.featured.viewAll}
                  <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </motion.div>
            </>
          ) : null}
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 8 — FEATURED PROJECTS
      ══════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Selected Projects"
        style={{ backgroundColor: '#0e1520' }}
        className="py-24 relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(196,153,58,0.18), transparent)' }} />

        <div className="mx-auto max-w-7xl px-6">
          <motion.div initial="hidden" whileInView="show" viewport={vp} variants={stagger()} className="mb-14 text-center">
            <motion.p
              variants={mv.fromBottom()}
              style={{ color: '#c4993a', letterSpacing: '0.45em', fontSize: '0.68rem' }}
              className="mb-3 uppercase"
            >
              {t.projects?.label || 'Our Work'}
            </motion.p>
            <motion.h2
              variants={mv.fromBottom(0.06)}
              style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', color: '#f5f0e8' }}
            >
              {t.projects?.heading || 'Selected Projects'}
            </motion.h2>
            <motion.p
              variants={mv.fromBottom(0.12)}
              className="mx-auto mt-4 max-w-xl text-slate-400 text-sm leading-relaxed"
            >
              {t.projects?.subtitle || 'A glimpse into the spaces we have designed, built and transformed across Istanbul.'}
            </motion.p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                key: 'architecture',
                image: assets.project_img_1,
                href: '/architecture',
                variant: mv.fromLeft(),
              },
              {
                key: 'construction',
                image: assets.project_img_3,
                href: '/construction',
                variant: mv.fromBottom(),
              },
              {
                key: 'interior',
                image: assets.project_img_5,
                href: '/interior-design',
                variant: mv.fromRight(),
              },
            ].map(({ key, image, href, variant }) => {
              const item = t.projects?.items?.[key] || {}
              return (
                <motion.article
                  key={key}
                  initial="hidden"
                  whileInView="show"
                  viewport={vp}
                  variants={variant}
                  className="group relative overflow-hidden rounded-2xl"
                  style={{ minHeight: 460, border: '1px solid rgba(245,240,232,0.07)' }}
                >
                  <img
                    src={image}
                    alt={item.label || key}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0"
                    style={{ background: 'linear-gradient(to top, rgba(8,10,14,0.95) 0%, rgba(8,10,14,0.55) 45%, rgba(8,10,14,0.1) 100%)' }}
                  />
                  {/* Card content */}
                  <div className="absolute inset-0 flex flex-col justify-end p-8">
                    <span
                      className="mb-3 inline-block rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-widest"
                      style={{ backgroundColor: 'rgba(75,103,65,0.85)', color: '#f5f0e8', width: 'fit-content' }}
                    >
                      {item.tag || key}
                    </span>
                    <h3
                      style={{ fontFamily: 'Cinzel, serif', fontSize: '1.2rem', color: '#f5f0e8' }}
                      className="mb-3"
                    >
                      {item.label || key}
                    </h3>
                    <p className="mb-5 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                    <Link
                      to={href}
                      className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider transition-colors"
                      style={{ color: '#c4993a' }}
                    >
                      Explore
                      <svg className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </div>
                </motion.article>
              )
            })}
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={vp}
            variants={mv.fromBottom(0.1)}
            className="mt-12 text-center"
          >
            <Link
              to="/architecture"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-8 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#c4993a]/50 hover:text-[#c4993a]"
            >
              {t.projects?.viewAll || 'View All Projects'}
              <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 9 — STATS BAR
      ══════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Statistics"
        style={{ backgroundColor: '#080a0e' }}
        className="py-20 relative"
      >
        <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(245,240,232,0.1), rgba(196,153,58,0.2), rgba(245,240,232,0.1), transparent)' }} />
        <div className="absolute bottom-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(245,240,232,0.1), rgba(196,153,58,0.2), rgba(245,240,232,0.1), transparent)' }} />

        <div className="mx-auto max-w-5xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            {[
              { n: '500', s: '+', l: t.stats.properties },
              { n: '10', s: '+', l: t.stats.years },
              { n: '120', s: '+', l: t.stats.clients },
              { n: '40', s: '+', l: t.stats.districts },
            ].map(({ n, s, l }, i) => (
              <motion.div
                key={l}
                initial="hidden"
                whileInView="show"
                viewport={vp}
                variants={mv.fromBottom(i * 0.1)}
              >
                <div style={{ fontFamily: 'Cinzel, serif', fontSize: '2.6rem', color: '#f5f0e8', fontWeight: 700 }}>
                  <CountUp target={n} suffix={s} />
                </div>
                <div className="mt-1 text-[10px] tracking-widest text-slate-500 uppercase">{l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 10 — TESTIMONIALS
      ══════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Client Testimonials"
        style={{ backgroundColor: '#0e1520' }}
        className="py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <motion.div initial="hidden" whileInView="show" viewport={vp} variants={stagger()} className="mb-14 text-center">
            <motion.p
              variants={mv.fromBottom()}
              style={{ color: '#c4993a', letterSpacing: '0.45em', fontSize: '0.68rem' }}
              className="mb-3 uppercase"
            >
              {t.testimonials.label}
            </motion.p>
            <motion.h2
              variants={mv.fromBottom(0.06)}
              style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.8rem,4vw,2.5rem)', color: '#f5f0e8' }}
            >
              {t.testimonials.heading}
            </motion.h2>
            <motion.p
              variants={mv.fromBottom(0.12)}
              className="mt-3 text-xs text-slate-600 tracking-wider"
            >
              {t.testimonials.disclaimer}
            </motion.p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {(reviews.length > 0 ? reviews.slice(0, 3) : [
              { name: 'Elif Acar', role: 'Investment Executive', text: 'The team delivered exceptional service from search to closing. The property selection and support were outstanding.', rating: 5 },
              { name: 'Can Yıldırım', role: 'Executive Consultant', text: 'Working with them made buying our home effortless. Professional guidance and excellent communication throughout.', rating: 5 },
              { name: 'Aylin Şener', role: 'Architect', text: 'A refined, thoughtful approach to property marketing. They helped us close quickly at the right price.', rating: 5 },
            ]).map((item, i) => (
              <motion.article
                key={item._id || i}
                initial="hidden"
                whileInView="show"
                viewport={vp}
                variants={i === 0 ? mv.fromLeft() : i === 2 ? mv.fromRight() : mv.fromBottom()}
                className="flex flex-col p-8 rounded-2xl"
                style={{ backgroundColor: 'rgba(245,240,232,0.02)', border: '1px solid rgba(245,240,232,0.06)' }}
              >
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: item.rating || 5 }).map((_, j) => (
                    <svg key={j} className="h-3.5 w-3.5" style={{ color: '#c4993a' }} fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="mb-2 font-serif leading-none select-none text-4xl" style={{ color: 'rgba(245,240,232,0.25)' }}>"</p>
                <p className="flex-1 text-sm text-slate-300 leading-relaxed">{item.text}</p>
                <div className="mt-7 flex items-center gap-3 pt-5" style={{ borderTop: '1px solid rgba(245,240,232,0.06)' }}>
                  {item.avatar ? (
                    <img src={item.avatar} alt={item.name} className="h-11 w-11 rounded-full object-cover" loading="lazy" />
                  ) : (
                    <div className="h-11 w-11 rounded-full flex items-center justify-center text-sm font-bold text-white" style={{ backgroundColor: '#4b6741' }}>
                      {item.name?.[0]?.toUpperCase()}
                    </div>
                  )}
                  <div>
                    <p style={{ fontFamily: 'Cinzel, serif', fontSize: '0.8rem', color: '#f5f0e8' }}>{item.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.role || item.title}</p>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════════════════
          SECTION 11 — CTA
      ══════════════════════════════════════════════════════════════ */}
      <section
        aria-label="Call to Action"
        className="relative py-28 overflow-hidden"
        style={{ backgroundColor: '#080a0e' }}
      >
        <div className="absolute top-0 inset-x-0 h-px" style={{ background: 'linear-gradient(to right, transparent, rgba(245,240,232,0.12), rgba(196,153,58,0.25), rgba(245,240,232,0.12), transparent)' }} />
        <div
          className="absolute pointer-events-none"
          style={{ top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 800, height: 500, background: 'radial-gradient(ellipse, rgba(75,103,65,0.12) 0%, transparent 70%)', filter: 'blur(60px)' }}
        />

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <motion.div initial="hidden" whileInView="show" viewport={vp} variants={stagger(0.12)}>
            <motion.h2
              variants={mv.fromBottom(0.06)}
              style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(1.8rem,4vw,2.6rem)', color: '#f5f0e8' }}
            >
              {t.cta.heading}
            </motion.h2>
            <motion.p
              variants={mv.fromBottom(0.12)}
              className="mx-auto mt-5 max-w-lg text-slate-400 leading-relaxed text-sm"
            >
              {t.cta.body}
            </motion.p>
            <motion.div
              variants={mv.fromBottom(0.18)}
              className="mt-10 flex flex-wrap items-center justify-center gap-4"
            >
              <Link
                to="/#services"
                className="rounded-full px-9 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#3d5535]"
                style={{ backgroundColor: '#4b6741' }}
              >
                {t.cta.browse}
              </Link>
              <Link
                to="/contact"
                className="rounded-full border border-white/20 px-9 py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:border-[#f5f0e8]/40"
              >
                {t.cta.contact}
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

    </main>
  )
}
