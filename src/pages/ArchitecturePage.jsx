import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import GLBViewer from '../components/three/GLBViewer'
import { useLanguage } from '../contexts/LanguageContext'

export default function ArchitecturePage() {
  const { t } = useLanguage()
  const p = t.architecturePage

  return (
    <div style={{ backgroundColor: '#080a0e', minHeight: '100vh', color: '#f5f0e8' }}>

      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 text-center overflow-hidden">
        <div className="absolute inset-0 blueprint-grid opacity-20 pointer-events-none" />
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
          className="relative z-10 flex flex-col items-center gap-6 max-w-4xl"
        >
          <motion.p
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } }}
            style={{ letterSpacing: '0.5em', color: '#c4993a', fontSize: '0.75rem', textTransform: 'uppercase' }}
          >
            {p.label}
          </motion.p>
          <motion.h1
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: 'clamp(3rem, 10vw, 6rem)', lineHeight: 1.05, color: '#ffffff' }}
          >
            {p.h1}
          </motion.h1>
          <motion.p
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } }}
            className="text-slate-400 max-w-lg text-lg leading-relaxed"
          >
            {p.subtitle}
          </motion.p>
          <motion.div
            variants={{ hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } } }}
            className="flex flex-wrap gap-4 justify-center mt-4"
          >
            <Link to="/contact" style={{ backgroundColor: '#c4993a', color: '#000000' }}
              className="px-8 py-3 font-semibold tracking-wider uppercase text-sm transition-opacity hover:opacity-90">
              {p.ctaPrimary}
            </Link>
            <Link to="/portfolio" className="px-8 py-3 border border-white/20 text-white tracking-wider uppercase text-sm hover:border-white/50 transition-colors">
              {p.ctaSecondary}
            </Link>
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

      {/* Architectural Model Showcase */}
      <section style={{ backgroundColor: '#0e1520' }} className="py-20 px-6">
        <div className="max-w-5xl mx-auto text-center mb-10">
          <p style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3">
            {p.modelLabel}
          </p>
          <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '2.2rem', color: '#ffffff' }}>
            {p.modelHeading}
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto mt-4 leading-relaxed">{p.modelDesc}</p>
        </div>
        <div className="max-w-5xl mx-auto rounded-xl overflow-hidden border border-white/8">
          <GLBViewer
            url="/models/architecture/villa.glb"
            height="600px"
            bgColor="#0e1520"
            cameraPosition={[7, 4.5, 7]}
            scale={1}
            position={[0, -1, 0]}
            loadLabel={p.modelBtn}
          />
        </div>
      </section>

      {/* Stats Bar */}
      <section style={{ backgroundColor: '#0e1520' }} className="py-16">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
          {[
            { number: '120+', label: 'Projects' },
            { number: '15+', label: 'Years' },
            { number: '40', label: 'Awards' },
            { number: '98%', label: 'Satisfaction' },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <div style={{ fontFamily: 'Cinzel, serif', color: '#ffffff', fontSize: '2.5rem', fontWeight: 700 }}>
                {stat.number}
              </div>
              <div className="text-xs tracking-widest text-slate-500 uppercase mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section style={{ backgroundColor: '#080a0e' }} className="py-28 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
            style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }} className="mb-3">
            {p.servicesLabel}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: '2.5rem', color: '#ffffff', marginBottom: '3rem' }}>
            {p.servicesHeading}
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {p.services.map((svc, i) => (
              <motion.div key={svc.num} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }} viewport={{ once: true }}
                className="relative p-8 rounded-xl transition-colors hover:border-[#c4993a]/30"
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
            style={{ color: '#c4993a', letterSpacing: '0.4em', fontSize: '0.7rem', textTransform: 'uppercase' }}
            className="mb-3 text-center">
            {p.processLabel}
          </motion.p>
          <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            style={{ fontFamily: 'Cinzel, serif', fontSize: '2.5rem', color: '#ffffff', marginBottom: '4rem', textAlign: 'center' }}>
            {p.processHeading}
          </motion.h2>
          <div className="relative">
            <div className="absolute top-4 left-0 right-0 hidden md:block" style={{ height: 1, backgroundColor: 'rgba(255,255,255,0.1)' }} />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {p.processSteps.map((label, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.12 }} viewport={{ once: true }}
                  className="flex flex-col items-center text-center">
                  <div style={{
                    width: 32, height: 32, borderRadius: '50%', border: '1px solid #c4993a',
                    backgroundColor: '#080a0e', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Cinzel, serif', color: '#c4993a', fontSize: '0.8rem',
                    marginBottom: '1.5rem', position: 'relative', zIndex: 1,
                  }}>
                    {i + 1}
                  </div>
                  <p className="text-slate-300 text-sm leading-snug">{label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ backgroundColor: '#080a0e' }} className="py-24 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }} viewport={{ once: true }} className="max-w-xl mx-auto">
          <h2 style={{ fontFamily: 'Cinzel, serif', fontSize: '2.5rem', color: '#ffffff', marginBottom: '1rem' }}>
            {p.ctaHeading}
          </h2>
          <p className="text-slate-400 mb-8 text-lg">{p.ctaBody}</p>
          <Link to="/contact" style={{ backgroundColor: '#c4993a', color: '#000000' }}
            className="inline-block px-10 py-4 font-semibold tracking-wider uppercase text-sm hover:opacity-90 transition-opacity">
            {p.ctaBtn}
          </Link>
        </motion.div>
      </section>

    </div>
  )
}
