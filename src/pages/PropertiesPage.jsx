import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'
import api from '../lib/api'
import PropertyCard from '../components/PropertyCard'

const Spinner = () => (
  <div className="flex justify-center py-20">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#4b6741] border-t-transparent" />
  </div>
)

const SkeletonCard = () => (
  <div className="animate-pulse rounded-2xl border border-slate-200 bg-white overflow-hidden">
    <div className="h-60 bg-slate-200" />
    <div className="p-5 space-y-3">
      <div className="h-5 bg-slate-200 rounded w-2/3" />
      <div className="h-4 bg-slate-200 rounded w-full" />
      <div className="h-4 bg-slate-200 rounded w-1/2" />
      <div className="h-10 bg-slate-200 rounded-full mt-4" />
    </div>
  </div>
)

const PropertiesPage = ({ fixedListingType }) => {
  const [searchParams, setSearchParams] = useSearchParams()
  const [properties, setProperties] = useState([])
  const [areas, setAreas] = useState([])
  const [loading, setLoading] = useState(true)
  const [total, setTotal] = useState(0)
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  const [listingType, setListingType] = useState(fixedListingType || searchParams.get('listingType') || '')
  const [district, setDistrict] = useState(searchParams.get('district') || '')
  const [propertyType, setPropertyType] = useState(searchParams.get('propertyType') || '')
  const [minPrice, setMinPrice] = useState(searchParams.get('minPrice') || '')
  const [maxPrice, setMaxPrice] = useState(searchParams.get('maxPrice') || '')
  const [beds, setBeds] = useState(searchParams.get('beds') || '')

  useEffect(() => {
    api.get('/properties/areas').then(r => setAreas(r.data.areas || [])).catch(() => {})
  }, [])

  const fetchProperties = useCallback(() => {
    setLoading(true)
    const params = {}
    if (fixedListingType) params.listingType = fixedListingType
    else if (listingType) params.listingType = listingType
    if (district) params.district = district
    if (propertyType) params.propertyType = propertyType
    if (minPrice) params.minPrice = minPrice
    if (maxPrice) params.maxPrice = maxPrice
    if (beds) params.beds = beds

    api.get('/properties', { params })
      .then(r => { setProperties(r.data.properties || []); setTotal(r.data.count || 0) })
      .catch(() => { setProperties([]); setTotal(0) })
      .finally(() => setLoading(false))
  }, [listingType, district, propertyType, minPrice, maxPrice, beds, fixedListingType])

  useEffect(() => { fetchProperties() }, [fetchProperties])

  const applyFilters = (e) => {
    e.preventDefault()
    fetchProperties()
    setMobileFilterOpen(false)
  }

  const clearFilters = () => {
    if (!fixedListingType) setListingType('')
    setDistrict(''); setPropertyType(''); setMinPrice(''); setMaxPrice(''); setBeds('')
    setSearchParams({})
    setMobileFilterOpen(false)
  }

  const inputCls = 'w-full rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#4b6741]'

  const FilterPanel = () => (
    <form onSubmit={applyFilters} className="space-y-5">
      {!fixedListingType && (
        <div>
          <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">Listing Type</label>
          <div className="flex rounded-lg border border-slate-200 overflow-hidden">
            {['', 'Sale', 'Rent'].map((t) => (
              <button key={t} type="button" onClick={() => setListingType(t)}
                className={`flex-1 py-2 text-sm font-medium transition cursor-pointer ${listingType === t ? 'bg-[#202a36] text-white' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
              >{t === '' ? 'All' : t === 'Sale' ? 'Buy' : 'Rent'}</button>
            ))}
          </div>
        </div>
      )}
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">District</label>
        <select value={district} onChange={e => setDistrict(e.target.value)} className={inputCls}>
          <option value="">All Districts</option>
          {areas.map(a => <option key={a.district} value={a.district}>{a.district} ({a.count})</option>)}
        </select>
      </div>
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">Property Type</label>
        <select value={propertyType} onChange={e => setPropertyType(e.target.value)} className={inputCls}>
          <option value="">All Types</option>
          {['Apartment','Villa','Penthouse','Duplex','Studio','Office','Commercial','Land'].map(t => <option key={t} value={t}>{t}</option>)}
        </select>
      </div>
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">Bedrooms</label>
        <select value={beds} onChange={e => setBeds(e.target.value)} className={inputCls}>
          <option value="">Any</option>
          {['1','2','3','4','5'].map(n => <option key={n} value={n}>{n}+</option>)}
        </select>
      </div>
      <div>
        <label className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">Price Range</label>
        <div className="flex gap-2">
          <input type="number" placeholder="Min $" value={minPrice} onChange={e => setMinPrice(e.target.value)} className={inputCls} min="0" />
          <input type="number" placeholder="Max $" value={maxPrice} onChange={e => setMaxPrice(e.target.value)} className={inputCls} min="0" />
        </div>
      </div>
      <button type="submit" className="w-full rounded-full bg-[#202a36] py-3 text-sm font-semibold text-white transition hover:bg-[#4b6741] cursor-pointer">Apply Filters</button>
      <button type="button" onClick={clearFilters} className="w-full text-center text-sm text-slate-500 hover:text-slate-800 cursor-pointer">Clear All</button>
    </form>
  )

  const pageTitle = fixedListingType === 'Sale' ? 'Properties for Sale in Istanbul' : fixedListingType === 'Rent' ? 'Properties for Rent in Istanbul' : 'Properties in Istanbul'

  return (
    <div className="min-h-screen bg-slate-50">
      <section className="bg-[#202a36] pt-28 pb-12">
        <div className="container mx-auto px-6">
          <p className="text-sm uppercase tracking-[0.4em] text-[#4b6741]">Istanbul</p>
          <h1 style={{ fontFamily: 'Cinzel, serif' }} className="mt-4 text-4xl font-bold text-white">{pageTitle}</h1>
          <p className="mt-3 text-slate-400">{total} {total === 1 ? 'property' : 'properties'} found</p>
        </div>
      </section>

      <div className="container mx-auto px-6 py-8">
        <div className="lg:hidden mb-4">
          <button onClick={() => setMobileFilterOpen(true)} className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm cursor-pointer">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2a1 1 0 01-.293.707L13 13.414V19a1 1 0 01-.553.894l-4 2A1 1 0 017 21v-7.586L3.293 6.707A1 1 0 013 6V4z" /></svg>
            Filters
          </button>
        </div>

        <div className="flex gap-8">
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 style={{ fontFamily: 'Cinzel, serif' }} className="mb-5 text-base font-semibold text-[#202a36]">Filters</h3>
              <FilterPanel />
            </div>
          </aside>

          <main className="flex-1 min-w-0">
            {loading ? (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => <SkeletonCard key={i} />)}
              </div>
            ) : properties.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <svg className="h-16 w-16 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                <h3 className="mt-4 text-xl font-semibold text-slate-700">No properties found</h3>
                <p className="mt-2 text-slate-500">Try adjusting your filters.</p>
                <button onClick={clearFilters} className="mt-4 rounded-full bg-[#4b6741] px-6 py-2.5 text-sm font-semibold text-white cursor-pointer">Clear Filters</button>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                {properties.map(p => <PropertyCard key={p._id} property={p} />)}
              </div>
            )}
          </main>
        </div>
      </div>

      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileFilterOpen(false)} />
          <div className="relative ml-auto h-full w-80 overflow-y-auto bg-white p-6 shadow-xl">
            <div className="mb-6 flex items-center justify-between">
              <h3 style={{ fontFamily: 'Cinzel, serif' }} className="text-lg font-semibold text-[#202a36]">Filters</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="text-slate-400 hover:text-slate-700 cursor-pointer">
                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <FilterPanel />
          </div>
        </div>
      )}
    </div>
  )
}

export default PropertiesPage
