import { useState, useEffect } from 'react'
import { assets } from '../assets/assets'
import api from '../lib/api'

const DEFAULT = {
  heroLabel: 'Our Story',
  heroHeading: 'About Varlikent',
  heroSubtext: "Istanbul's premier luxury real estate agency, connecting discerning buyers and renters with exceptional properties.",
  missionLabel: 'Our Mission',
  missionHeading: 'A refined approach to luxury real estate.',
  missionParagraph1: "We bring together market insight, local expertise, and exceptional service to help buyers and sellers make confident, premium decisions across Istanbul's most desirable neighborhoods.",
  missionParagraph2: "Founded with a passion for Istanbul's unique architectural heritage and its exciting modern developments, Varlikent has been a trusted partner for international investors, expatriates, and local families seeking their ideal property.",
  missionImage: '',
  teamLabel: 'Our Team',
  teamHeading: 'Meet Our Experts',
  stats: [
    { value: '10+', label: 'Years Experience' },
    { value: '500+', label: 'Properties Listed' },
    { value: '120+', label: 'Happy Clients' },
    { value: '50+', label: 'Districts Covered' },
  ],
  team: [
    { name: 'Selin Kaya', role: 'Senior Agent', avatar: '' },
    { name: 'Mert Demir', role: 'Investment Advisor', avatar: '' },
    { name: 'Lina Öztürk', role: 'Rental Specialist', avatar: '' },
  ],
}

const FALLBACK_AVATARS = [assets.profile_img_1, assets.profile_img_2, assets.profile_img_3]

const AboutPage = () => {
  const [data, setData] = useState(DEFAULT)

  useEffect(() => {
    api.get('/about').then(res => {
      if (res.data?.about) setData(res.data.about)
    }).catch(() => {})
  }, [])

  const sortedStats = [...data.stats].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
  const sortedTeam = [...data.team].sort((a, b) => (a.order ?? 0) - (b.order ?? 0))

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-[#202a36] pt-32 pb-20">
        <div className="container mx-auto px-6 text-center text-white">
          <p className="text-sm uppercase tracking-[0.5em] text-[#4b6741]">{data.heroLabel}</p>
          <h1 style={{ fontFamily: 'Cinzel, serif' }} className="mt-4 text-5xl font-bold">{data.heroHeading}</h1>
          <p className="mx-auto mt-6 max-w-2xl text-slate-400">{data.heroSubtext}</p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid gap-12 lg:grid-cols-2 items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-slate-500">{data.missionLabel}</p>
              <h2 style={{ fontFamily: 'Cinzel, serif' }} className="mt-4 text-4xl font-semibold text-[#202a36]">{data.missionHeading}</h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">{data.missionParagraph1}</p>
              <p className="mt-4 leading-7 text-slate-600">{data.missionParagraph2}</p>
            </div>
            <div className="overflow-hidden rounded-2xl shadow-2xl">
              <img
                src={data.missionImage || assets.brand_img}
                alt="Varlikent team"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {sortedStats.map((s, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <p style={{ fontFamily: 'Cinzel, serif' }} className="text-4xl font-bold text-[#202a36]">{s.value}</p>
                <p className="mt-2 text-sm text-slate-600">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="mb-12 text-center">
            <p className="text-sm uppercase tracking-[0.4em] text-slate-500">{data.teamLabel}</p>
            <h2 style={{ fontFamily: 'Cinzel, serif' }} className="mt-4 text-4xl font-semibold text-[#202a36]">{data.teamHeading}</h2>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {sortedTeam.map((m, i) => (
              <div key={i} className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                {m.avatar ? (
                  <img src={m.avatar} alt={m.name} className="mx-auto h-24 w-24 rounded-full object-cover" />
                ) : (
                  <img
                    src={FALLBACK_AVATARS[i % FALLBACK_AVATARS.length]}
                    alt={m.name}
                    className="mx-auto h-24 w-24 rounded-full object-cover"
                  />
                )}
                <h3 style={{ fontFamily: 'Cinzel, serif' }} className="mt-4 text-xl font-semibold text-[#202a36]">{m.name}</h3>
                <p className="mt-1 text-sm text-[#4b6741]">{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default AboutPage
