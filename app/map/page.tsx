'use client'
import { useState } from 'react'
import { Map, MapPin, Clock, Building } from 'lucide-react'
import type { MapLocation } from '@/types'

const LOCATIONS: MapLocation[] = [
  { id:'1',  name:'Main Library',            category:'Study',      description:'Four-storey library with 600 study seats, silent zones, group rooms, and 24/7 card access during exam periods.',       building_code:'LIB', floor:'G–3',    open_hours:'Mon–Fri 08:00–22:00 | Sat–Sun 10:00–18:00', lat:53.3498, lng:-6.2603 },
  { id:'2',  name:'Tech Hub',               category:'Academic',   description:'Modern computing building with 8 labs, 3D printing suite, and the CS department offices.',                             building_code:'TH',  floor:'G–2',    open_hours:'Mon–Fri 08:30–21:00 | Sat 09:00–17:00',     lat:53.3501, lng:-6.2598 },
  { id:'3',  name:'Student Union',          category:'Social',     description:'Hub of student life. Contains SU bar, café, shop, society office spaces, and the main event hall.',                   building_code:'SU',  floor:'G–1',    open_hours:'Mon–Fri 09:00–23:00 | Sat 10:00–22:00',     lat:53.3495, lng:-6.2610 },
  { id:'4',  name:'Sports Centre',          category:'Sport',      description:'25m swimming pool, gymnasium, fitness suite, squash courts, and changing facilities.',                                building_code:'SC',  floor:'G–2',    open_hours:'Mon–Fri 07:00–22:00 | Sat–Sun 08:00–20:00', lat:53.3490, lng:-6.2620 },
  { id:'5',  name:'Aston Block',            category:'Academic',   description:'Main lecture theatre block with 12 rooms ranging from 40 to 250 seats. Home to the School of Science.',               building_code:'AB',  floor:'G–3',    open_hours:'Mon–Fri 08:00–20:00',                        lat:53.3502, lng:-6.2605 },
  { id:'6',  name:'Burke Hall',             category:'Academic',   description:'Mathematics and Business faculty. Seminar rooms, postgraduate offices, and the innovation lab.',                      building_code:'BH',  floor:'G–2',    open_hours:'Mon–Fri 08:30–19:00',                        lat:53.3497, lng:-6.2595 },
  { id:'7',  name:'Main Canteen',           category:'Food',       description:'Largest catering facility on campus. Hot meals, deli, soup bar, salad bar, and barista coffee.',                     building_code:'MC',  floor:'G',      open_hours:'Mon–Fri 08:00–15:30',                        lat:53.3493, lng:-6.2607 },
  { id:'8',  name:'Campus Medical Centre',  category:'Wellbeing',  description:'GP and nursing services for registered students. Walk-in slots available daily. Appointments recommended.',           building_code:'MED', floor:'G',      open_hours:'Mon–Fri 09:00–17:00',                        lat:53.3488, lng:-6.2600 },
  { id:'9',  name:'International Office',   category:'Admin',      description:'Support for international students: visa queries, accommodation guidance, and orientation programmes.',               building_code:'IO',  floor:'1',      open_hours:'Mon–Fri 09:30–16:30',                        lat:53.3499, lng:-6.2615 },
  { id:'10', name:'Career Services',        category:'Admin',      description:'CV workshops, mock interviews, employer events, and one-to-one career coaching sessions.',                           building_code:'CS',  floor:'1',      open_hours:'Mon–Fri 09:00–17:00',                        lat:53.3503, lng:-6.2590 },
  { id:'11', name:'Student Counselling',    category:'Wellbeing',  description:'Confidential counselling and mental health support. Self-referral or via GP. Crisis support available.',             building_code:'SW',  floor:'G',      open_hours:'Mon–Fri 09:00–17:00 | Emergencies 24/7',     lat:53.3491, lng:-6.2618 },
  { id:'12', name:'Print & Copy Centre',   category:'Service',    description:'Printing, scanning, binding, and laminating services. Card payment accepted. Self-service stations available.',      building_code:'PC',  floor:'G',      open_hours:'Mon–Fri 08:30–18:00',                        lat:53.3500, lng:-6.2602 },
]

const CATEGORIES = ['All', ...Array.from(new Set(LOCATIONS.map(l => l.category))).sort()]

const CAT_COLOUR: Record<string, string> = {
  Study:    'bg-blue-100 text-blue-800',
  Academic: 'bg-indigo-100 text-indigo-800',
  Social:   'bg-pink-100 text-pink-800',
  Sport:    'bg-green-100 text-green-800',
  Food:     'bg-orange-100 text-orange-800',
  Wellbeing:'bg-teal-100 text-teal-800',
  Admin:    'bg-gray-100 text-gray-700',
  Service:  'bg-amber-100 text-amber-800',
}

export default function MapPage() {
  const [category, setCategory] = useState('All')
  const [search, setSearch]     = useState('')
  const [selected, setSelected] = useState<MapLocation | null>(null)

  const filtered = LOCATIONS.filter(l => {
    const matchCat  = category === 'All' || l.category === category
    const matchText = l.name.toLowerCase().includes(search.toLowerCase()) ||
                      l.description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchText
  })

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1B3A6B] flex items-center gap-2">
          <Map size={28} aria-hidden="true" /> Campus Map &amp; Directory
        </h1>
        <p className="text-gray-600 mt-1">Find buildings, facilities, and services across campus.</p>
      </div>

      {/* Fictional map placeholder */}
      <div
        className="bg-[#D6E4F0] rounded-xl border-2 border-[#2E75B6] mb-6 p-8 text-center relative overflow-hidden"
        role="img"
        aria-label="Fictional campus map diagram"
      >
        <div className="grid grid-cols-4 gap-3 max-w-2xl mx-auto">
          {LOCATIONS.slice(0,12).map(loc => (
            <button
              key={loc.id}
              onClick={() => setSelected(loc)}
              aria-pressed={selected?.id === loc.id}
              title={loc.name}
              className={`rounded-lg p-2 text-xs font-bold border-2 transition-all ${
                selected?.id === loc.id
                  ? 'bg-[#1B3A6B] text-white border-[#1B3A6B] scale-105'
                  : 'bg-white text-[#1B3A6B] border-[#2E75B6] hover:bg-[#1B3A6B] hover:text-white'
              }`}
            >
              <MapPin size={12} className="mx-auto mb-0.5" aria-hidden="true" />
              {loc.building_code}
            </button>
          ))}
        </div>
        <p className="text-xs text-[#2E75B6] mt-4 font-medium">
          Click a building code to view details &mdash; fictional campus layout for demonstration only
        </p>
      </div>

      {/* Selected location detail */}
      {selected && (
        <div className="bg-white rounded-xl border-l-4 border-[#2E75B6] shadow-md p-5 mb-6" role="region" aria-label="Selected location details">
          <div className="flex items-start justify-between">
            <div>
              <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-2 ${CAT_COLOUR[selected.category]}`}>{selected.category}</span>
              <h2 className="text-xl font-bold text-[#1B3A6B]">{selected.name}</h2>
              <p className="text-sm text-gray-600 mt-1">{selected.description}</p>
            </div>
            <button onClick={() => setSelected(null)} aria-label="Close location detail" className="text-gray-400 hover:text-gray-600 text-xl font-bold ml-4">&times;</button>
          </div>
          <dl className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-gray-600">
            <div className="flex items-center gap-1.5">
              <Building size={14} aria-hidden="true" />
              <dt className="sr-only">Building code</dt>
              <dd>Code: <strong>{selected.building_code}</strong></dd>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin size={14} aria-hidden="true" />
              <dt className="sr-only">Floor</dt>
              <dd>Floor: <strong>{selected.floor}</strong></dd>
            </div>
            <div className="flex items-center gap-1.5">
              <Clock size={14} aria-hidden="true" />
              <dt className="sr-only">Opening hours</dt>
              <dd>{selected.open_hours}</dd>
            </div>
          </dl>
        </div>
      )}

      {/* Directory filters */}
      <section aria-label="Filter locations" className="bg-white rounded-xl border border-gray-200 p-4 mb-4 flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label htmlFor="location-search" className="block text-sm font-medium text-gray-700 mb-1">Search locations</label>
          <input
            id="location-search"
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search buildings or services..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>
        <fieldset>
          <legend className="text-sm font-medium text-gray-700 mb-1">Category</legend>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                aria-pressed={category === cat}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  category === cat ? 'bg-[#1B3A6B] text-white' : 'bg-gray-100 text-gray-700 hover:bg-[#D6E4F0]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </fieldset>
      </section>

      {/* Directory list */}
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" role="list">
        {filtered.map(loc => (
          <li key={loc.id}>
            <button
              onClick={() => setSelected(loc)}
              className="w-full text-left bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow p-4"
            >
              <div className="flex items-start justify-between mb-2">
                <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${CAT_COLOUR[loc.category]}`}>{loc.category}</span>
                <span className="text-xs font-bold text-[#2E75B6]">{loc.building_code}</span>
              </div>
              <h2 className="text-sm font-bold text-[#1B3A6B] mb-1">{loc.name}</h2>
              <p className="text-xs text-gray-500 line-clamp-2">{loc.description}</p>
              <p className="text-xs text-gray-400 mt-2 flex items-center gap-1">
                <Clock size={10} aria-hidden="true" /> {loc.open_hours.split('|')[0].trim()}
              </p>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}
