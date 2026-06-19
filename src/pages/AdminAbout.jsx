import { useState, useEffect } from 'react'
import api from '../lib/api'
import AdminLayout from '../components/AdminLayout'

const inputCls = 'w-full rounded-lg border border-slate-200 px-3 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#4b6741] bg-white'
const labelCls = 'block text-xs font-semibold uppercase tracking-widest text-slate-500 mb-1'
const Section = ({ title, children }) => (
  <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
    <h2 style={{ fontFamily: 'Cinzel, serif' }} className="text-base font-bold text-[#202a36] border-b border-slate-100 pb-3">{title}</h2>
    {children}
  </div>
)

const emptyMember = { name: '', role: '', avatar: '', order: 0 }
const emptyStat = { value: '', label: '', order: 0 }

const AdminAbout = () => {
  const [form, setForm] = useState(null)
  const [saving, setSaving] = useState(false)
  const [saved, setSaved] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/about').then(res => {
      const a = res.data.about
      setForm({
        heroLabel: a.heroLabel || '',
        heroHeading: a.heroHeading || '',
        heroSubtext: a.heroSubtext || '',
        missionLabel: a.missionLabel || '',
        missionHeading: a.missionHeading || '',
        missionParagraph1: a.missionParagraph1 || '',
        missionParagraph2: a.missionParagraph2 || '',
        missionImage: a.missionImage || '',
        teamLabel: a.teamLabel || '',
        teamHeading: a.teamHeading || '',
        stats: a.stats?.length ? a.stats : [{ value: '10+', label: 'Years Experience', order: 0 }],
        team: a.team?.length ? a.team : [{ name: '', role: '', avatar: '', order: 0 }],
      })
    }).catch(() => setError('Failed to load about content'))
  }, [])

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }))

  const setList = (listKey, idx, field, val) => setForm(f => {
    const arr = [...f[listKey]]
    arr[idx] = { ...arr[idx], [field]: val }
    return { ...f, [listKey]: arr }
  })

  const addItem = (listKey, empty) => setForm(f => ({
    ...f,
    [listKey]: [...f[listKey], { ...empty, order: f[listKey].length }],
  }))

  const removeItem = (listKey, idx) => setForm(f => ({
    ...f,
    [listKey]: f[listKey].filter((_, i) => i !== idx),
  }))

  const handleSave = async (e) => {
    e.preventDefault()
    setSaving(true); setError(''); setSaved(false)
    try {
      await api.put('/about', form)
      setSaved(true)
      setTimeout(() => setSaved(false), 3000)
    } catch (err) {
      setError(err.response?.data?.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  if (!form) return (
    <AdminLayout>
      <div className="text-sm text-slate-400 py-12 text-center">Loading content...</div>
    </AdminLayout>
  )

  return (
    <AdminLayout>
      <form onSubmit={handleSave} className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 style={{ fontFamily: 'Cinzel, serif' }} className="text-2xl font-bold text-[#202a36]">About Page</h1>
            <p className="mt-1 text-sm text-slate-500">Edit the content shown on the public About page</p>
          </div>
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-[#4b6741] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#3d5535] transition disabled:opacity-60 cursor-pointer"
          >
            {saving ? 'Saving...' : saved ? 'Saved!' : 'Save Changes'}
          </button>
        </div>

        {error && <div className="rounded-lg bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">{error}</div>}
        {saved && <div className="rounded-lg bg-green-50 border border-green-200 px-4 py-3 text-sm text-green-700">Changes saved successfully.</div>}

        {/* Hero */}
        <Section title="Hero Section">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Label (above heading)</label>
              <input className={inputCls} value={form.heroLabel} onChange={e => set('heroLabel', e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>Heading</label>
              <input className={inputCls} value={form.heroHeading} onChange={e => set('heroHeading', e.target.value)} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Subtext</label>
            <textarea className={inputCls} rows={2} value={form.heroSubtext} onChange={e => set('heroSubtext', e.target.value)} />
          </div>
        </Section>

        {/* Mission */}
        <Section title="Mission Section">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className={labelCls}>Label</label>
              <input className={inputCls} value={form.missionLabel} onChange={e => set('missionLabel', e.target.value)} />
            </div>
            <div>
              <label className={labelCls}>Heading</label>
              <input className={inputCls} value={form.missionHeading} onChange={e => set('missionHeading', e.target.value)} />
            </div>
          </div>
          <div>
            <label className={labelCls}>Paragraph 1</label>
            <textarea className={inputCls} rows={3} value={form.missionParagraph1} onChange={e => set('missionParagraph1', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Paragraph 2</label>
            <textarea className={inputCls} rows={3} value={form.missionParagraph2} onChange={e => set('missionParagraph2', e.target.value)} />
          </div>
          <div>
            <label className={labelCls}>Section Image URL (optional)</label>
            <input className={inputCls} value={form.missionImage} onChange={e => set('missionImage', e.target.value)} placeholder="https://..." />
          </div>
        </Section>

        {/* Stats */}
        <Section title="Stats">
          <div className="space-y-3">
            {form.stats.map((s, i) => (
              <div key={i} className="flex gap-3 items-center">
                <input className={inputCls} placeholder="Value (e.g. 10+)" value={s.value} onChange={e => setList('stats', i, 'value', e.target.value)} />
                <input className={inputCls} placeholder="Label (e.g. Years Experience)" value={s.label} onChange={e => setList('stats', i, 'label', e.target.value)} />
                <input type="number" className="w-20 rounded-lg border border-slate-200 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4b6741] bg-white" placeholder="Order" value={s.order} onChange={e => setList('stats', i, 'order', Number(e.target.value))} min={0} />
                <button type="button" onClick={() => removeItem('stats', i)} className="shrink-0 text-red-400 hover:text-red-600 transition cursor-pointer">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                </button>
              </div>
            ))}
          </div>
          <button type="button" onClick={() => addItem('stats', emptyStat)} className="text-sm text-[#4b6741] hover:underline font-medium cursor-pointer">
            + Add Stat
          </button>
        </Section>

        {/* Team */}
        <Section title="Team Members">
          <div>
            <div className="grid gap-4 sm:grid-cols-2 mb-4">
              <div>
                <label className={labelCls}>Section Label</label>
                <input className={inputCls} value={form.teamLabel} onChange={e => set('teamLabel', e.target.value)} />
              </div>
              <div>
                <label className={labelCls}>Section Heading</label>
                <input className={inputCls} value={form.teamHeading} onChange={e => set('teamHeading', e.target.value)} />
              </div>
            </div>
            <div className="space-y-4">
              {form.team.map((m, i) => (
                <div key={i} className="rounded-xl border border-slate-100 p-4 bg-slate-50 space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Member {i + 1}</span>
                    <button type="button" onClick={() => removeItem('team', i)} className="text-red-400 hover:text-red-600 transition cursor-pointer">
                      <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                  </div>
                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className={labelCls}>Name</label>
                      <input className={inputCls} value={m.name} onChange={e => setList('team', i, 'name', e.target.value)} placeholder="Full name" />
                    </div>
                    <div>
                      <label className={labelCls}>Role / Title</label>
                      <input className={inputCls} value={m.role} onChange={e => setList('team', i, 'role', e.target.value)} placeholder="e.g. Senior Agent" />
                    </div>
                    <div>
                      <label className={labelCls}>Order</label>
                      <input type="number" className={inputCls} value={m.order} onChange={e => setList('team', i, 'order', Number(e.target.value))} min={0} />
                    </div>
                  </div>
                  <div>
                    <label className={labelCls}>Avatar URL (optional)</label>
                    <input className={inputCls} value={m.avatar} onChange={e => setList('team', i, 'avatar', e.target.value)} placeholder="https://..." />
                  </div>
                </div>
              ))}
            </div>
            <button type="button" onClick={() => addItem('team', emptyMember)} className="mt-3 text-sm text-[#4b6741] hover:underline font-medium cursor-pointer">
              + Add Team Member
            </button>
          </div>
        </Section>

        <div className="flex justify-end pb-6">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 rounded-xl bg-[#4b6741] px-6 py-3 text-sm font-semibold text-white hover:bg-[#3d5535] transition disabled:opacity-60 cursor-pointer"
          >
            {saving ? 'Saving...' : 'Save All Changes'}
          </button>
        </div>
      </form>
    </AdminLayout>
  )
}

export default AdminAbout
