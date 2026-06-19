import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import GLBViewer from '../components/three/GLBViewer'
import { useLanguage } from '../contexts/LanguageContext'

const fadeUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7 } } }

const DESIGN_STYLES = [
  { id: 'contemporary', label: 'Contemporary', bg: '#1a1a1a', materials: 'Marble · Glass · Steel' },
  { id: 'warm', label: 'Warm Modern', bg: '#2a1f16', materials: 'Oak · Linen · Terracotta' },
  { id: 'coastal', label: 'Coastal', bg: '#12202a', materials: 'Driftwood · Sea Blue · Rattan' },
  { id: 'classic', label: 'Classic', bg: '#1a1512', materials: 'Velvet · Brass · Dark Wood' },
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

export default function InteriorDesignPage() {
  const { t } = useLanguage()
  const p = t.interiorPage

  const [selectedStyle, setSelectedStyle] = useState('contemporary')
  const [selectedWall, setSelectedWall] = useState('#e8ddd0')
  const [selectedFloor, setSelectedFloor] = useState('#4a3728')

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
            <a href="#room-preview" className="px-8 py-3 border border-white/20 text-white tracking-wider uppercase text-sm hover:border-white/50 transition-colors">
              {p.ctaSecondary}
            </a>
          </motion.div>
        </motion.div>
      </section>

      {/* Interior Model Showcase */}
      <section id="room-preview" style={{ backgroundColor: '#0e1520' }} className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center mb-10">
          <p style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3">
            {p.modelLabel}
          </p>
          <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '2.2rem', color: '#ffffff' }}>{p.modelHeading}</h2>
          <p className="text-slate-400 max-w-xl mx-auto mt-4 leading-relaxed">{p.modelDesc}</p>
        </div>
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.8 }} viewport={{ once: true }}
          className="max-w-5xl mx-auto rounded-xl overflow-hidden border border-white/8">
          <GLBViewer
            url="/models/interior/interior.glb"
            height="600px"
            bgColor="#0e1520"
            cameraPosition={[6, 4, 6]}
            scale={1}
            position={[0, -1, 0]}
            loadLabel={p.modelBtn}
          />
        </motion.div>
      </section>

      {/* Design Style Selector */}
      <section style={{ backgroundColor: '#0e1520' }} className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3 text-center">
            {p.stylesLabel}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', color: '#ffffff', marginBottom: '3rem' }} className="text-center">
            {p.stylesHeading}
          </motion.h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {DESIGN_STYLES.map((style, i) => (
              <motion.button key={style.id}
                initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                onClick={() => setSelectedStyle(style.id)}
                className="flex flex-col items-start p-6 rounded-xl text-left transition-all cursor-pointer"
                style={{
                  backgroundColor: style.bg,
                  border: selectedStyle === style.id ? '1px solid #c4993a' : '1px solid rgba(255,255,255,0.08)',
                  outline: 'none',
                }}>
                <h3 style={{ fontFamily: 'Cinzel, serif', fontSize: '1rem', color: '#ffffff' }} className="mb-2">{style.label}</h3>
                <p className="text-xs text-white/40 leading-relaxed">{style.materials}</p>
                {selectedStyle === style.id && (
                  <span className="mt-3 text-xs tracking-widest uppercase" style={{ color: '#c4993a' }}>{p.selectedLabel}</span>
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Wall & Floor Selector */}
      <section style={{ backgroundColor: '#080a0e' }} className="py-28 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3 text-center">
            {p.finishesLabel}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: '2rem', color: '#ffffff', marginBottom: '3rem' }} className="text-center">
            {p.finishesHeading}
          </motion.h2>

          <div className="space-y-8">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-4">{p.wallLabel}</p>
              <div className="flex flex-wrap gap-3">
                {WALL_FINISHES.map(f => (
                  <button key={f.color} onClick={() => setSelectedWall(f.color)} title={f.label}
                    className="flex flex-col items-center gap-1.5 cursor-pointer group">
                    <div className="h-10 w-10 rounded-full transition-transform group-hover:scale-110"
                      style={{
                        backgroundColor: f.color,
                        outline: selectedWall === f.color ? '2px solid #c4993a' : '1px solid rgba(255,255,255,0.15)',
                        outlineOffset: 3,
                        transform: selectedWall === f.color ? 'scale(1.1)' : '',
                      }} />
                    <span className="text-xs text-white/30">{f.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-slate-500 mb-4">{p.floorLabel}</p>
              <div className="flex flex-wrap gap-3">
                {FLOOR_FINISHES.map(f => (
                  <button key={f.color} onClick={() => setSelectedFloor(f.color)} title={f.label}
                    className="flex flex-col items-center gap-1.5 cursor-pointer group">
                    <div className="h-10 w-10 rounded-full transition-transform group-hover:scale-110"
                      style={{
                        backgroundColor: f.color,
                        outline: selectedFloor === f.color ? '2px solid #c4993a' : '1px solid rgba(255,255,255,0.15)',
                        outlineOffset: 3,
                        transform: selectedFloor === f.color ? 'scale(1.1)' : '',
                      }} />
                    <span className="text-xs text-white/30">{f.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
              className="mt-6 overflow-hidden rounded-xl" style={{ height: 80 }}>
              <div className="h-1/2 transition-colors duration-500" style={{ backgroundColor: selectedWall }} />
              <div className="h-1/2 transition-colors duration-500" style={{ backgroundColor: selectedFloor }} />
            </motion.div>
            <p className="text-xs text-center text-slate-600 tracking-wider">{p.previewLabel}</p>
          </div>
        </div>
      </section>

      {/* Material Palette */}
      <section style={{ backgroundColor: '#0e1520' }} className="py-28 px-6">
        <div className="max-w-5xl mx-auto">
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
