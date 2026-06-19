import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

const MATERIALS = [
  { name: 'Calacatta Marble', color: '#f2ede8' },
  { name: 'Raw Concrete', color: '#8a8a8a' },
  { name: 'Dark Walnut', color: '#3d2b1f' },
  { name: 'Aged Brass', color: '#c4993a' },
  { name: 'Nero Stone', color: '#1a1a1a' },
  { name: 'Linen White', color: '#f8f5f0' },
  { name: 'Forest Green', color: '#4b6741' },
  { name: 'Midnight Navy', color: '#202a36' },
]

const WALL_FINISHES = [
  { label: 'Ivory', color: '#f5f0e8' },
  { label: 'Warm Sand', color: '#e8ddd0' },
  { label: 'Slate Blue', color: '#8fa3b1' },
  { label: 'Sage', color: '#8fa88a' },
  { label: 'Charcoal', color: '#3d4655' },
  { label: 'Navy', color: '#202a36' },
]

const FLOOR_FINISHES = [
  { label: 'Dark Oak', color: '#4a3728' },
  { label: 'Light Ash', color: '#c4a882' },
  { label: 'Concrete', color: '#8a8a8a' },
  { label: 'Marble', color: '#efe9e1' },
]

const LIGHTING_MOOD_CONFIGS = [
  { id: 'day', filter: 'brightness(1.08) saturate(1.05)', tint: 'rgba(245,240,232,0.06)' },
  { id: 'warm', filter: 'brightness(0.96) saturate(1.15) sepia(0.12)', tint: 'rgba(196,153,58,0.10)' },
  { id: 'cool', filter: 'brightness(0.95) saturate(0.9)', tint: 'rgba(143,163,177,0.10)' },
  { id: 'night', filter: 'brightness(0.7) saturate(1.1)', tint: 'rgba(32,42,54,0.35)' },
]

const RenovationStudio = ({ p }) => {
  const [reveal, setReveal] = useState(50)
  const [material, setMaterial] = useState(MATERIALS[0])
  const [wall, setWall] = useState(WALL_FINISHES[1].color)
  const [floor, setFloor] = useState(FLOOR_FINISHES[0].color)
  const [moodIdx, setMoodIdx] = useState(0)
  const mood = LIGHTING_MOOD_CONFIGS[moodIdx]
  const moodLabels = p.lightingMoods

  return (
    <div className="flex flex-col gap-10">
      <div>
        <p className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-4 text-center">{p.dragLabel}</p>
        <div className="relative w-full overflow-hidden rounded-xl select-none" style={{ height: 380, border: '1px solid rgba(255,255,255,0.08)' }}>
          <div className="absolute inset-0" style={{
            background: 'repeating-linear-gradient(0deg, #2a2a2a 0px, #2a2a2a 27px, #232323 28px)',
            filter: 'grayscale(0.4) brightness(0.7)',
          }}>
            <div className="absolute left-4 top-4 text-xs tracking-widest text-white/30 uppercase">{p.before}</div>
          </div>
          <div className="absolute inset-0 transition-[clip-path] duration-150"
            style={{
              clipPath: `inset(0 ${100 - reveal}% 0 0)`,
              background: `linear-gradient(135deg, ${material.color} 0%, ${wall} 55%, ${floor} 100%)`,
              filter: mood.filter,
            }}>
            <div className="absolute inset-0" style={{ backgroundColor: mood.tint }} />
            <div className="absolute right-4 top-4 text-xs tracking-widest uppercase" style={{ color: '#c4993a' }}>{p.after}</div>
          </div>
          <div className="absolute top-0 bottom-0 pointer-events-none" style={{ left: `${reveal}%`, width: 2, backgroundColor: '#c4993a' }} />
          <input type="range" min={0} max={100} value={reveal} onChange={(e) => setReveal(Number(e.target.value))}
            className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize" aria-label="Before and after reveal slider" />
          <div className="absolute pointer-events-none flex items-center justify-center rounded-full h-9 w-9"
            style={{ left: `${reveal}%`, top: '50%', transform: 'translate(-50%, -50%)', backgroundColor: '#c4993a', border: '2px solid #080a0e' }}>
            <svg className="h-4 w-4 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l-4 3 4 3m8-6l4 3-4 3" />
            </svg>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-4">{p.materialLabel}</p>
          <div className="flex flex-wrap gap-2">
            {MATERIALS.map(m => (
              <button key={m.name} onClick={() => setMaterial(m)} title={m.name}
                className="h-9 w-9 rounded-full cursor-pointer transition-transform hover:scale-110"
                style={{ backgroundColor: m.color, outline: material.name === m.name ? '2px solid #c4993a' : '1px solid rgba(255,255,255,0.15)', outlineOffset: 2 }} />
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-4">{p.wallLabel}</p>
          <div className="flex flex-wrap gap-2">
            {WALL_FINISHES.map(f => (
              <button key={f.color} onClick={() => setWall(f.color)} title={f.label}
                className="h-9 w-9 rounded-full cursor-pointer transition-transform hover:scale-110"
                style={{ backgroundColor: f.color, outline: wall === f.color ? '2px solid #c4993a' : '1px solid rgba(255,255,255,0.15)', outlineOffset: 2 }} />
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-4">{p.floorLabel}</p>
          <div className="flex flex-wrap gap-2">
            {FLOOR_FINISHES.map(f => (
              <button key={f.color} onClick={() => setFloor(f.color)} title={f.label}
                className="h-9 w-9 rounded-full cursor-pointer transition-transform hover:scale-110"
                style={{ backgroundColor: f.color, outline: floor === f.color ? '2px solid #c4993a' : '1px solid rgba(255,255,255,0.15)', outlineOffset: 2 }} />
            ))}
          </div>
        </div>
      </div>

      <div>
        <p className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-4 text-center">{p.lightingLabel}</p>
        <div className="flex flex-wrap justify-center gap-2">
          {moodLabels.map((label, i) => (
            <button key={i} onClick={() => setMoodIdx(i)}
              className={`px-4 py-2 text-xs tracking-wider uppercase cursor-pointer transition-colors ${
                moodIdx === i ? 'text-[#c4993a] border border-[#c4993a]' : 'text-slate-500 border border-white/10 hover:text-white hover:border-white/30'
              }`}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }

export default function RenovationPage() {
  const { t } = useLanguage()
  const p = t.renovationPage

  return (
    <div style={{ backgroundColor: '#080a0e', minHeight: '100vh', color: '#f5f0e8' }}>

      {/* Hero */}
      <section className="relative min-h-[70vh] flex flex-col items-center justify-center px-6 text-center overflow-hidden pt-24">
        <div className="absolute inset-0 blueprint-grid opacity-10 pointer-events-none" />
        <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="relative z-10 flex flex-col items-center gap-6 max-w-4xl">
          <motion.p variants={fadeUp} style={{ letterSpacing: '0.5em', color: '#c4993a', fontSize: '0.75rem', textTransform: 'uppercase' }}>
            {p.label}
          </motion.p>
          <motion.h1 variants={fadeUp} style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(3rem, 10vw, 6rem)', lineHeight: 1.05, color: '#ffffff' }}>
            {p.h1}
          </motion.h1>
          <motion.p variants={fadeUp} className="text-slate-400 max-w-lg text-lg leading-relaxed">{p.subtitle}</motion.p>
          <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center mt-4">
            <Link to="/contact" style={{ backgroundColor: '#c4993a', color: '#000' }}
              className="px-8 py-3 font-semibold tracking-wider uppercase text-sm hover:opacity-90 transition-opacity">
              {p.ctaPrimary}
            </Link>
            <a href="#renovation-studio" className="px-8 py-3 border border-white/20 text-white tracking-wider uppercase text-sm hover:border-white/50 transition-colors">
              {p.ctaSecondary}
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Before / After */}
      <section style={{ backgroundColor: '#0e1520' }} className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3 text-center">
            {p.transformLabel}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: '2.2rem', color: '#ffffff', marginBottom: '3rem' }} className="text-center">
            {p.transformHeading}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="p-8 rounded-xl" style={{ border: '1px solid rgba(255,255,255,0.08)', backgroundColor: 'rgba(255,255,255,0.02)' }}>
              <p className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-5">{p.before}</p>
              <ul className="space-y-3">
                {p.beforeItems.map(item => (
                  <li key={item} className="flex items-center gap-3 text-slate-400">
                    <span className="w-px h-4 bg-white/20 block" />{item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
              className="p-8 rounded-xl" style={{ border: '1px solid rgba(196,153,58,0.3)', backgroundColor: 'rgba(196,153,58,0.04)' }}>
              <p className="text-xs tracking-[0.3em] uppercase mb-5" style={{ color: '#c4993a' }}>{p.after}</p>
              <ul className="space-y-3">
                {p.afterItems.map(item => (
                  <li key={item} className="flex items-center gap-3 text-slate-200">
                    <span className="w-px h-4 block" style={{ backgroundColor: '#c4993a' }} />{item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Renovation Studio */}
      <section id="renovation-studio" style={{ backgroundColor: '#080a0e' }} className="py-28 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3 text-center">
            {p.studioLabel}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', color: '#ffffff', marginBottom: '0.75rem' }} className="text-center">
            {p.studioHeading}
          </motion.h2>
          <p className="text-center text-slate-500 text-sm mb-10">{p.studioDesc}</p>
          <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
            <RenovationStudio p={p} />
          </motion.div>
        </div>
      </section>

      {/* Material Palette */}
      <section style={{ backgroundColor: '#0e1520' }} className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3 text-center">
            {p.paletteLabel}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', color: '#ffffff', marginBottom: '3rem' }} className="text-center">
            {p.paletteHeading}
          </motion.h2>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {MATERIALS.map((m, i) => (
              <motion.div key={m.name} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.05 }} className="flex flex-col items-center gap-2">
                <div className="w-full aspect-square rounded-lg border border-white/10" style={{ backgroundColor: m.color }} />
                <span className="text-xs tracking-wider text-slate-500 text-center uppercase leading-tight">{m.name}</span>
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
            {p.services.map((svc, i) => (
              <motion.div key={svc.num} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ duration: 0.6, delay: i * 0.1 }}
                className="p-8 rounded-xl hover:border-[#c4993a]/30 transition-colors"
                style={{ border: '1px solid rgba(255,255,255,0.08)', backgroundColor: 'rgba(255,255,255,0.02)' }}>
                <div style={{ fontFamily: 'Cinzel, serif', fontSize: '3.5rem', color: 'rgba(255,255,255,0.07)', lineHeight: 1 }} className="mb-4">{svc.num}</div>
                <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1.1rem', color: '#ffffff' }} className="mb-3">{svc.title}</h3>
                <p className="text-slate-400 leading-relaxed">{svc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#0e1520' }} className="py-24 text-center px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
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
