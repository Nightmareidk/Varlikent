import { useState, useEffect } from 'react'
import { toast } from 'react-toastify'
import api from '../lib/api'
import AdminLayout from '../components/AdminLayout'
import { useAuth } from '../contexts/AuthContext'
import { formatPrice } from '../lib/formatPrice'

const emptyForm = { title:'', listingType:'Sale', price:'', priceLabel:'', district:'', address:'', propertyType:'Apartment', beds:'', baths:'', sqm:'', description:'', agentName:'', agentPhone:'', agentEmail:'', whatsappNumber:'', featured:false, status:'Available' }

const AdminProperties = () => {
  const { hasPermission } = useAuth()
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [formOpen, setFormOpen] = useState(false)
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(emptyForm)
  const [images, setImages] = useState([])
  const [uploading, setUploading] = useState(false)
  const [saving, setSaving] = useState(false)

  const fetchProperties = () => {
    setLoading(true)
    api.get('/properties').then(r => setProperties(r.data.properties || [])).finally(() => setLoading(false))
  }
  useEffect(() => { fetchProperties() }, [])

  const openAdd = () => { setEditingId(null); setForm(emptyForm); setImages([]); setFormOpen(true) }
  const openEdit = (p) => {
    setEditingId(p._id)
    setForm({ title: p.title, listingType: p.listingType, price: p.price, priceLabel: p.priceLabel || '', district: p.district, address: p.address, propertyType: p.propertyType, beds: p.beds, baths: p.baths, sqm: p.sqm, description: p.description || '', agentName: p.agentName || '', agentPhone: p.agentPhone || '', agentEmail: p.agentEmail || '', whatsappNumber: p.whatsappNumber || '', featured: p.featured, status: p.status })
    setImages(p.images || [])
    setFormOpen(true)
  }

  const handleImage = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const fd = new FormData()
    fd.append('image', file)
    setUploading(true)
    try {
      const r = await api.post('/upload', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
      setImages(prev => [...prev, r.data.url])
      toast.success('Image uploaded')
    } catch {
      toast.error('Upload failed')
    } finally {
      setUploading(false)
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    const payload = { ...form, price: Number(form.price), beds: Number(form.beds), baths: Number(form.baths), sqm: Number(form.sqm), images, mainImage: images[0] || '' }
    try {
      if (editingId) {
        await api.put(`/properties/${editingId}`, payload)
        toast.success('Property updated')
      } else {
        await api.post('/properties', payload)
        toast.success('Property added')
      }
      setFormOpen(false)
      fetchProperties()
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this property?')) return
    try {
      await api.delete(`/properties/${id}`)
      toast.success('Deleted')
      fetchProperties()
    } catch {
      toast.error('Delete failed')
    }
  }

  const inputCls = 'w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4b6741]'

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 style={{ fontFamily: 'Cinzel, serif' }} className="text-2xl font-bold text-[#202a36]">Property Management</h1>
            <p className="mt-1 text-sm text-slate-500">{properties.length} total listings</p>
          </div>
          {hasPermission('add_listing') && (
            <button onClick={openAdd} className="rounded-full bg-[#202a36] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4b6741] transition cursor-pointer">+ Add Property</button>
          )}
        </div>

        {formOpen && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h2 style={{ fontFamily: 'Cinzel, serif' }} className="text-lg font-semibold text-[#202a36]">{editingId ? 'Edit Property' : 'Add Property'}</h2>
              <button onClick={() => setFormOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Title</label>
                  <input value={form.title} onChange={e => setForm(p => ({...p, title: e.target.value}))} className={inputCls} placeholder="e.g. Levent Sky Residences" required />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Listing Type</label>
                  <select value={form.listingType} onChange={e => setForm(p => ({...p, listingType: e.target.value}))} className={inputCls}>
                    <option value="Sale">Sale</option>
                    <option value="Rent">Rent</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Price (number)</label>
                  <input type="number" value={form.price} onChange={e => setForm(p => ({...p, price: e.target.value}))} className={inputCls} placeholder="1850000" required min="0" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Price Label (display)</label>
                  <input value={form.priceLabel} onChange={e => setForm(p => ({...p, priceLabel: e.target.value}))} className={inputCls} placeholder="$1,850,000" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Istanbul District</label>
                  <input value={form.district} onChange={e => setForm(p => ({...p, district: e.target.value}))} className={inputCls} placeholder="e.g. Levent" required />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Full Address</label>
                  <input value={form.address} onChange={e => setForm(p => ({...p, address: e.target.value}))} className={inputCls} placeholder="Street / Building" required />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Property Type</label>
                  <select value={form.propertyType} onChange={e => setForm(p => ({...p, propertyType: e.target.value}))} className={inputCls}>
                    {['Apartment','Villa','Penthouse','Duplex','Studio','Office','Commercial','Land'].map(t => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Bedrooms</label>
                  <input type="number" value={form.beds} onChange={e => setForm(p => ({...p, beds: e.target.value}))} className={inputCls} placeholder="3" required min="0" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Bathrooms</label>
                  <input type="number" value={form.baths} onChange={e => setForm(p => ({...p, baths: e.target.value}))} className={inputCls} placeholder="2" required min="0" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Area (m²)</label>
                  <input type="number" value={form.sqm} onChange={e => setForm(p => ({...p, sqm: e.target.value}))} className={inputCls} placeholder="150" required min="0" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Status</label>
                  <select value={form.status} onChange={e => setForm(p => ({...p, status: e.target.value}))} className={inputCls}>
                    {['Available','Sold','Rented','Pending'].map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Description</label>
                  <textarea value={form.description} onChange={e => setForm(p => ({...p, description: e.target.value}))} rows={4} className={inputCls} placeholder="Property description..." />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Agent Name</label>
                  <input value={form.agentName} onChange={e => setForm(p => ({...p, agentName: e.target.value}))} className={inputCls} placeholder="Selin Kaya" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Agent Phone</label>
                  <input value={form.agentPhone} onChange={e => setForm(p => ({...p, agentPhone: e.target.value}))} className={inputCls} placeholder="+90 530 123 4567" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">Agent Email</label>
                  <input value={form.agentEmail} onChange={e => setForm(p => ({...p, agentEmail: e.target.value}))} className={inputCls} placeholder="agent@varlikent.com" />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">WhatsApp Number</label>
                  <input value={form.whatsappNumber} onChange={e => setForm(p => ({...p, whatsappNumber: e.target.value}))} className={inputCls} placeholder="+905301234567" />
                </div>
                <div className="flex items-center gap-3">
                  <input type="checkbox" id="featured" checked={form.featured} onChange={e => setForm(p => ({...p, featured: e.target.checked}))} className="h-4 w-4 accent-[#4b6741]" />
                  <label htmlFor="featured" className="text-sm font-medium text-slate-700 cursor-pointer">Mark as Featured</label>
                </div>
              </div>

              {/* Image upload */}
              <div>
                <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">Property Images</label>
                <div className="flex flex-wrap gap-3 mb-3">
                  {images.map((img, i) => (
                    <div key={i} className="relative group">
                      <img src={img} alt="" className="h-20 w-28 rounded-xl object-cover border border-slate-200" />
                      <button type="button" onClick={() => setImages(prev => prev.filter((_, j) => j !== i))}
                        className="absolute -top-2 -right-2 hidden group-hover:flex h-6 w-6 items-center justify-center rounded-full bg-red-500 text-white cursor-pointer">
                        <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
                      </button>
                    </div>
                  ))}
                  <label className="flex h-20 w-28 cursor-pointer items-center justify-center rounded-xl border-2 border-dashed border-slate-300 text-slate-400 hover:border-[#4b6741] hover:text-[#4b6741] transition">
                    {uploading ? <span className="text-xs">Uploading...</span> : <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" /></svg>}
                    <input type="file" accept="image/*" onChange={handleImage} className="hidden" disabled={uploading} />
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="submit" disabled={saving} className="rounded-full bg-[#202a36] px-8 py-3 text-sm font-semibold text-white hover:bg-[#4b6741] transition disabled:opacity-60 cursor-pointer">
                  {saving ? 'Saving...' : editingId ? 'Update Property' : 'Save Property'}
                </button>
                <button type="button" onClick={() => setFormOpen(false)} className="rounded-full border border-slate-200 px-8 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 cursor-pointer">Cancel</button>
              </div>
            </form>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-10"><div className="h-10 w-10 animate-spin rounded-full border-4 border-[#4b6741] border-t-transparent" /></div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {properties.map(p => (
              <div key={p._id} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm flex gap-4">
                <img src={p.mainImage || p.images?.[0] || 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=200&q=60'} alt={p.title} className="h-28 w-40 shrink-0 rounded-xl object-cover" loading="lazy" />
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <h3 className="font-semibold text-[#202a36] truncate">{p.title}</h3>
                    <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${p.listingType === 'Rent' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>{p.listingType}</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5">{p.district} · {p.propertyType}</p>
                  <p className="text-sm font-semibold text-[#d97706] mt-1">{p.priceLabel || formatPrice(p.price, p.listingType)}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{p.beds}bd · {p.baths}ba · {p.sqm}m²</p>
                  <div className="mt-3 flex gap-2">
                    {hasPermission('edit_listing') && (
                      <button onClick={() => openEdit(p)} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer">Edit</button>
                    )}
                    {hasPermission('delete_listing') && (
                      <button onClick={() => handleDelete(p._id)} className="rounded-full border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-100 cursor-pointer">Delete</button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </AdminLayout>
  )
}

export default AdminProperties
