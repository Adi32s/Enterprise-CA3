'use client'
import { useState } from 'react'
import { Search, Plus, X, Package, MapPin, Calendar } from 'lucide-react'
import type { LostItem } from '@/types'

const SEED: LostItem[] = [
  { id:'1', title:'Blue Hydroflask Water Bottle',  description:'500ml blue Hydroflask with stickers on the side. Last seen near the library entrance.',              location_found:'Main Library, Ground Floor',  date_found:'2025-09-10', category:'Bottles & Containers', status:'open',     contact_email:'finder001@campus.ie', created_at:'2025-09-10T10:30:00Z' },
  { id:'2', title:'Airpods Pro (White Case)',       description:'White AirPods Pro case with initials "MK" written in marker on the back.',                        location_found:'Student Union Café',          date_found:'2025-09-11', category:'Electronics',          status:'open',     contact_email:'finder002@campus.ie', created_at:'2025-09-11T14:00:00Z' },
  { id:'3', title:'Maths Textbook',                description:'Discrete Mathematics by Rosen, 8th edition. Name "Jamie Brennan" written inside front cover.',     location_found:'Burke Hall, Room 112',        date_found:'2025-09-12', category:'Books & Notes',        status:'resolved', contact_email:'finder003@campus.ie', created_at:'2025-09-12T09:15:00Z' },
  { id:'4', title:'Red Umbrella',                  description:'Compact red umbrella with a wooden handle. Found in lecture theatre.',                             location_found:'Aston Block, A204',           date_found:'2025-09-13', category:'Clothing & Accessories', status:'open',   contact_email:'finder004@campus.ie', created_at:'2025-09-13T11:00:00Z' },
  { id:'5', title:'Student ID Card',               description:'Student ID card for a student from the School of Business. Photo visible. Name partially visible.', location_found:'Commerce Block, Main Entrance', date_found:'2025-09-14', category:'ID & Cards',           status:'open',     contact_email:'finder005@campus.ie', created_at:'2025-09-14T16:30:00Z' },
  { id:'6', title:'Green Canvas Backpack',         description:'Medium-sized green canvas backpack with laptop inside (MacBook, silver). Found in sports centre.',  location_found:'Sports Centre, Changing Room', date_found:'2025-09-15', category:'Bags',                 status:'open',     contact_email:'finder006@campus.ie', created_at:'2025-09-15T18:45:00Z' },
]

const CATEGORIES = ['All', 'Electronics', 'Books & Notes', 'Clothing & Accessories', 'Bags', 'Bottles & Containers', 'ID & Cards', 'Other']

type FormData = { title: string; description: string; location_found: string; date_found: string; category: string; contact_email: string }
const EMPTY: FormData = { title:'', description:'', location_found:'', date_found:'', category:'Other', contact_email:'' }

export default function LostFoundPage() {
  const [items, setItems]         = useState<LostItem[]>(SEED)
  const [category, setCategory]   = useState('All')
  const [search, setSearch]       = useState('')
  const [showForm, setShowForm]   = useState(false)
  const [form, setForm]           = useState<FormData>(EMPTY)
  const [errors, setErrors]       = useState<Partial<FormData>>({})
  const [success, setSuccess]     = useState(false)

  const filtered = items.filter(i => {
    const matchCat  = category === 'All' || i.category === category
    const matchText = i.title.toLowerCase().includes(search.toLowerCase()) ||
                      i.description.toLowerCase().includes(search.toLowerCase()) ||
                      i.location_found.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchText
  })

  function validate(): boolean {
    const e: Partial<FormData> = {}
    if (!form.title.trim())          e.title          = 'Please enter a title for the item.'
    if (!form.description.trim())    e.description    = 'Please describe the item.'
    if (!form.location_found.trim()) e.location_found = 'Please enter where it was found.'
    if (!form.date_found)            e.date_found     = 'Please enter the date it was found.'
    if (!form.contact_email.trim() || !/\S+@\S+\.\S+/.test(form.contact_email))
                                     e.contact_email  = 'Please enter a valid email address.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    const newItem: LostItem = {
      id: String(items.length + 1),
      ...form,
      status: 'open',
      created_at: new Date().toISOString(),
    }
    setItems(prev => [newItem, ...prev])
    setForm(EMPTY)
    setErrors({})
    setShowForm(false)
    setSuccess(true)
    setTimeout(() => setSuccess(false), 5000)
  }

  const field = (id: keyof FormData, label: string, el: React.ReactNode) => (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">{label} <span aria-hidden="true" className="text-red-500">*</span></label>
      {el}
      {errors[id] && <p id={`${id}-error`} role="alert" className="text-red-600 text-xs mt-1 flex items-center gap-1"><span aria-hidden="true">⚠</span>{errors[id]}</p>}
    </div>
  )

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[#1B3A6B] flex items-center gap-2">
            <Search size={28} aria-hidden="true" /> Lost &amp; Found
          </h1>
          <p className="text-gray-600 mt-1">Report a found item or search for something you've lost.</p>
        </div>
        <button
          onClick={() => setShowForm(f => !f)}
          aria-expanded={showForm}
          className="flex items-center gap-2 bg-[#1B3A6B] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#2E75B6] transition-colors"
        >
          {showForm ? <X size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
          {showForm ? 'Cancel' : 'Report Found Item'}
        </button>
      </div>

      {/* Success banner */}
      {success && (
        <div role="status" aria-live="polite" className="bg-green-50 border border-green-400 text-green-800 rounded-lg p-3 mb-4 flex items-center gap-2">
          <span aria-hidden="true">✓</span> Your item has been reported successfully. Thank you!
        </div>
      )}

      {/* Report form */}
      {showForm && (
        <section aria-label="Report a found item" className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-6">
          <h2 className="text-lg font-bold text-[#1B3A6B] mb-4">Report a Found Item</h2>
          <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {field('title', 'Item Name',
              <input id="title" type="text" value={form.title} onChange={e => setForm(f => ({...f, title: e.target.value}))}
                aria-describedby={errors.title ? 'title-error' : undefined}
                aria-invalid={!!errors.title}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" placeholder="e.g. Blue water bottle" />
            )}
            {field('category', 'Category',
              <select id="category" value={form.category} onChange={e => setForm(f => ({...f, category: e.target.value}))}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white">
                {CATEGORIES.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
              </select>
            )}
            <div className="sm:col-span-2">
              {field('description', 'Description',
                <textarea id="description" value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))}
                  aria-describedby={errors.description ? 'description-error' : undefined}
                  aria-invalid={!!errors.description}
                  rows={3} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" placeholder="Describe the item in detail — colour, markings, brand, etc." />
              )}
            </div>
            {field('location_found', 'Where was it found?',
              <input id="location_found" type="text" value={form.location_found} onChange={e => setForm(f => ({...f, location_found: e.target.value}))}
                aria-describedby={errors.location_found ? 'location_found-error' : undefined}
                aria-invalid={!!errors.location_found}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" placeholder="e.g. Library, Ground Floor" />
            )}
            {field('date_found', 'Date Found',
              <input id="date_found" type="date" value={form.date_found} onChange={e => setForm(f => ({...f, date_found: e.target.value}))}
                aria-describedby={errors.date_found ? 'date_found-error' : undefined}
                aria-invalid={!!errors.date_found}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
            )}
            <div className="sm:col-span-2">
              {field('contact_email', 'Your Contact Email',
                <input id="contact_email" type="email" value={form.contact_email} onChange={e => setForm(f => ({...f, contact_email: e.target.value}))}
                  aria-describedby={errors.contact_email ? 'contact_email-error' : undefined}
                  aria-invalid={!!errors.contact_email}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" placeholder="yourname@campus.ie" />
              )}
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <button type="submit" className="bg-[#F0A500] text-[#1B3A6B] font-bold px-6 py-2 rounded-lg hover:bg-amber-400 transition-colors">
                Submit Report
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Filters */}
      <section aria-label="Filter lost items" className="bg-white rounded-xl border border-gray-200 p-4 mb-4 flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label htmlFor="lf-search" className="block text-sm font-medium text-gray-700 mb-1">Search items</label>
          <input id="lf-search" type="search" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by title, description, or location..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
        </div>
        <fieldset>
          <legend className="text-sm font-medium text-gray-700 mb-1">Category</legend>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)} aria-pressed={category === cat}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${category === cat ? 'bg-[#1B3A6B] text-white' : 'bg-gray-100 text-gray-700 hover:bg-[#D6E4F0]'}`}>
                {cat}
              </button>
            ))}
          </div>
        </fieldset>
      </section>

      <p className="text-sm text-gray-500 mb-4" aria-live="polite">{filtered.length} item{filtered.length !== 1 ? 's' : ''} found</p>

      {/* Item list */}
      <ul className="space-y-3" role="list">
        {filtered.map(item => (
          <li key={item.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 flex flex-wrap gap-4 items-start">
            <div className="bg-[#D6E4F0] rounded-lg p-3">
              <Package size={24} className="text-[#2E75B6]" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-2 mb-1">
                <h2 className="text-base font-bold text-[#1B3A6B]">{item.title}</h2>
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${item.status === 'open' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'}`}>
                  {item.status === 'open' ? 'Unclaimed' : 'Resolved'}
                </span>
                <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{item.category}</span>
              </div>
              <p className="text-sm text-gray-600 mb-2">{item.description}</p>
              <dl className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
                <div className="flex items-center gap-1"><MapPin size={11} aria-hidden="true" /><dt className="sr-only">Location found</dt><dd>{item.location_found}</dd></div>
                <div className="flex items-center gap-1"><Calendar size={11} aria-hidden="true" /><dt className="sr-only">Date found</dt><dd>{new Date(item.date_found).toLocaleDateString('en-IE')}</dd></div>
              </dl>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
