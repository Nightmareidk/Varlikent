import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ConstructionProgressionViewer from '../components/three/ConstructionProgressionViewer'
import api from '../lib/api'
import { useLanguage } from '../contexts/LanguageContext'

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } }
const stagger = { visible: { transition: { staggerChildren: 0.12 } } }

const SERVICES = [
  { num: '01', title: 'General Contracting', desc: 'Turn-key construction for residential, commercial and mixed-use developments.' },
  { num: '02', title: 'Structural Works', desc: 'Reinforced concrete and steel frame solutions built to seismic zone standards.' },
  { num: '03', title: 'MEP Engineering', desc: 'Mechanical, electrical and plumbing systems fully integrated into the build.' },
  { num: '04', title: 'Envelope & Façade', desc: 'Glass curtain walls, cladding systems and high-performance insulation.' },
]

const PROCESS_STEPS = [
  { step: '01', label: 'Site Survey' },
  { step: '02', label: 'Foundation' },
  { step: '03', label: 'Structural Frame' },
  { step: '04', label: 'Fit-Out' },
  { step: '05', label: 'Handover' },
]

const SEISMIC_ITEMS = [
  { title: 'Reinforced Concrete Frames', desc: 'Ductile reinforced concrete systems designed to absorb and dissipate seismic energy without structural failure.' },
  { title: 'Steel Structural Reinforcement', desc: 'Structural steel bracing and moment-resisting frames integrated where required for additional lateral stability.' },
  { title: 'Seismic Zone Compliance', desc: "All designs follow current Turkish Building Earthquake Code (TBDY) standards for Istanbul's seismic zone classification." },
  { title: 'Foundation Safety Analysis', desc: 'Soil studies and foundation engineering calibrated to local ground conditions before any excavation begins.' },
  { title: 'Independent Engineering Supervision', desc: 'Licensed structural engineers inspect and sign off on every load-bearing milestone during construction.' },
  { title: 'Material Quality Verification', desc: 'Concrete strength testing, rebar certification, and batch quality checks at every pour.' },
]

const DEFAULT_PHASES = [
  { label: 'Foundation & Groundwork', pct: 100 },
  { label: 'Structural Frame', pct: 100 },
  { label: 'Envelope & Façade', pct: 78 },
  { label: 'MEP Systems', pct: 55 },
  { label: 'Interior Fit-Out', pct: 30 },
  { label: 'Landscaping & Handover', pct: 0 },
]

export default function ConstructionPage() {
  const { t } = useLanguage()
  const p = t.constructionPage

  const [project, setProject] = useState(null)

  useEffect(() => {
    api.get('/projects/featured').then(res => {
      if (res.data.project) setProject(res.data.project)
    }).catch(() => {})
  }, [])

  const activePhases = project?.phases?.length
    ? [...project.phases].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
    : DEFAULT_PHASES
  const projectName = project?.name || 'Bosphorus Residences — Phase II'
  const projectCompletion = project?.completion || 'Q3 2026'

  return (
    <div style={{ backgroundColor: '#080a0e', minHeight: '100vh', color: '#f5f0e8' }}>

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />
        <motion.div initial="hidden" animate="visible" variants={stagger}
          className="relative z-10 flex flex-col items-center gap-6 max-w-4xl">
          <motion.p variants={fadeUp} style={{ letterSpacing: '0.5em', color: '#c4993a', fontSize: '0.75rem', textTransform: 'uppercase' }}>
            {p.label}
          </motion.p>
          <motion.h1 variants={fadeUp}
            style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(3rem, 10vw, 6rem)', lineHeight: 1.05, color: '#ffffff' }}>
            {p.h1}
          </motion.h1>
          <motion.p variants={fadeUp} className="text-slate-400 max-w-lg text-lg leading-relaxed">{p.subtitle}</motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center mt-4">
            <Link to="/contact" style={{ backgroundColor: '#c4993a', color: '#000000' }}
              className="px-8 py-3 font-semibold tracking-wider uppercase text-sm transition-opacity hover:opacity-90">
              {p.ctaPrimary}
            </Link>
            <a href="#progress" className="px-8 py-3 border border-white/20 text-white tracking-wider uppercase text-sm hover:border-white/50 transition-colors">
              {p.ctaSecondary}
            </a>
          </motion.div>
        </motion.div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <span className="text-xs tracking-[0.3em] uppercase text-slate-600">{p.scroll}</span>
          <motion.div
            animate={{ scaleY: [0, 1], opacity: [0, 1, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            style={{ width: 1, height: 48, backgroundColor: '#c4993a', transformOrigin: 'top' }}
          />
        </div>
      </section>

      {/* Construction Progression Viewer */}
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}>
        <div className="text-center px-6 py-14" style={{ backgroundColor: '#0e1520' }}>
          <p style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3">
            {p.viewerLabel}
          </p>
          <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '2.2rem', color: '#ffffff' }}>{p.viewerHeading}</h2>
          <p className="text-slate-400 max-w-xl mx-auto mt-4 leading-relaxed">{p.viewerDesc}</p>
        </div>
        <ConstructionProgressionViewer height="600px" />
      </motion.div>

      {/* Project Progress */}
      <section id="progress" style={{ backgroundColor: '#0e1520' }} className="py-28 px-6">
        <div className="max-w-2xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3">
            {p.progressLabel}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: '1.8rem', color: '#ffffff', marginBottom: '0.5rem' }}>
            {projectName}
          </motion.h2>
          <p className="text-slate-500 text-sm mb-12 tracking-wide">{p.completionLabel} {projectCompletion}</p>

          <div className="space-y-6">
            {activePhases.map((phase, i) => (
              <motion.div key={phase.label} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}>
                <div className="flex justify-between items-center mb-2">
                  <span className={`text-sm ${phase.pct === 100 ? 'text-white/80' : 'text-white/50'}`}>{phase.label}</span>
                  <span style={{ color: phase.pct > 0 ? '#c4993a' : 'rgba(255,255,255,0.2)' }} className="text-sm font-mono">{phase.pct}%</span>
                </div>
                <div className="h-px w-full bg-white/8 overflow-hidden">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: phase.pct / 100 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.2, delay: i * 0.1, ease: 'easeOut' }}
                    style={{ transformOrigin: 'left', backgroundColor: phase.pct === 100 ? '#4b6741' : '#c4993a', height: '1px' }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section style={{ backgroundColor: '#080a0e' }} className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3">
            {p.servicesLabel}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: '2.5rem', color: '#ffffff', marginBottom: '3rem' }}>
            {p.servicesHeading}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SERVICES.map((svc, i) => (
              <motion.div key={svc.num} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-8 rounded-xl hover:border-[#c4993a]/30 transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.08)', backgroundColor: 'rgba(255,255,255,0.02)' }}>
                <div style={{ fontFamily: 'Cinzel, serif', fontSize: '3.5rem', color: 'rgba(255,255,255,0.07)', lineHeight: 1 }} className="mb-4">
                  {svc.num}
                </div>
                <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.1rem', color: '#ffffff' }} className="mb-3">{svc.title}</h3>
                <p className="text-slate-400 leading-relaxed">{svc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Timeline */}
      <section style={{ backgroundColor: '#0e1520' }} className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3 text-center">
            {p.processLabel}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', color: '#ffffff', marginBottom: '4rem' }} className="text-center">
            {p.processHeading}
          </motion.h2>
          <div className="relative flex justify-between items-start">
            <div className="absolute top-4 left-0 right-0 h-px bg-white/10" />
            {PROCESS_STEPS.map((s, i) => (
              <motion.div key={s.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.12 }}
                className="flex flex-col items-center gap-3 relative z-10 flex-1">
                <div className="h-8 w-8 rounded-full flex items-center justify-center text-xs font-mono"
                  style={{ backgroundColor: '#c4993a', color: '#000' }}>{s.step}</div>
                <span className="text-xs tracking-wider text-slate-400 text-center uppercase">{s.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Earthquake-Resistant Construction */}
      <section style={{ backgroundColor: '#080a0e' }} className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3">
            {p.seismicLabel}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: '2.5rem', color: '#ffffff', marginBottom: '1.5rem' }}>
            {p.seismicHeading}
          </motion.h2>
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            className="text-slate-400 max-w-2xl leading-relaxed mb-12">
            {p.seismicBody}
          </motion.p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SEISMIC_ITEMS.map((item, i) => (
              <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}
                className="p-7 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)', backgroundColor: 'rgba(255,255,255,0.02)' }}>
                <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', color: '#ffffff' }} className="mb-3">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#0e1520' }} className="py-24 text-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
          <span className="section-rule mx-auto block mb-8" />
          <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', color: '#ffffff' }} className="mb-4">{p.ctaHeading}</h2>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">{p.ctaBody}</p>
          <Link to="/contact" style={{ backgroundColor: '#c4993a', color: '#000' }}
            className="inline-block px-10 py-4 text-sm font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity">
            {p.ctaBtn}
          </Link>
        </motion.div>
      </section>

    </div>
  )
}
