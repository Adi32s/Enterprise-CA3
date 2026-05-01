'use client'
import { useState } from 'react'
import { Calendar, MapPin, Users, Tag } from 'lucide-react'
import type { Event } from '@/types'

const EVENTS: Event[] = [
  { id:'1',  title:'Freshers Week Quiz Night',       description:'Test your general knowledge with friends at our annual freshers quiz. Prizes for the top 3 teams!',          category:'Social',   date:'2025-09-15', time:'19:00', location:'Student Union Bar',   organiser:'Student Union',       capacity:120 },
  { id:'2',  title:'Python for Beginners Workshop',  description:'A hands-on intro to Python programming. Laptops provided. No experience needed.',                           category:'Academic', date:'2025-09-18', time:'14:00', location:'Tech Hub, Lab 2',     organiser:'CS Society',          capacity:30  },
  { id:'3',  title:'Campus 5K Fun Run',              description:'Join us for a scenic run around campus. All fitness levels welcome. Free t-shirt for finishers!',           category:'Sport',    date:'2025-09-20', time:'09:00', location:'Sports Ground',        organiser:'Athletics Club',      capacity:200 },
  { id:'4',  title:'Study Abroad Information Evening', description:'Find out about semester abroad opportunities in Europe and North America. Meet past participants.',        category:'Academic', date:'2025-09-22', time:'17:00', location:'Burke Hall, Room 110', organiser:'International Office', capacity:80  },
  { id:'5',  title:'Traditional Irish Music Session', description:'An informal trad session open to all musicians and listeners. Instruments welcome.',                        category:'Culture',  date:'2025-09-24', time:'20:00', location:'Ó Briain Common Room', organiser:'Trad Society',        capacity:60  },
  { id:'6',  title:'Startup Ideas Pitch Competition', description:'Got a business idea? Pitch it in 3 minutes. Judges from local industry. €500 prize fund.',                 category:'Career',   date:'2025-09-26', time:'13:00', location:'Commerce Block, D201', organiser:'Entrepreneurship Soc', capacity:50  },
  { id:'7',  title:'Mental Health Awareness Talk',   description:'Guest speaker from Student Counselling on managing stress and anxiety during college. Open to all.',         category:'Wellness', date:'2025-09-28', time:'12:00', location:'Aston Block, A101',   organiser:'Student Wellbeing',   capacity:100 },
  { id:'8',  title:'Halloween Costume Ball',         description:'The biggest social event of the semester. Fancy dress required. DJ from 21:00.',                            category:'Social',   date:'2025-10-31', time:'20:00', location:'Student Union Hall',   organiser:'Student Union',       capacity:300 },
  { id:'9',  title:'Machine Learning Seminar',       description:'Introduction to supervised learning concepts. Open to all year groups. No prior ML knowledge required.',  category:'Academic', date:'2025-10-05', time:'15:00', location:'Tech Hub, Lab 1',     organiser:'Data Science Soc',    capacity:40  },
  { id:'10', title:'Charity Bake Sale',              description:'Cakes, cookies, and brownies in aid of local food banks. Donations welcome.',                               category:'Social',   date:'2025-10-10', time:'11:00', location:'Main Atrium',          organiser:'Volunteer Society',   capacity:999 },
]

const CATEGORIES = ['All', ...Array.from(new Set(EVENTS.map(e => e.category))).sort()]

const CATEGORY_COLOURS: Record<string, string> = {
  Academic: 'bg-blue-100 text-blue-800',
  Social:   'bg-pink-100 text-pink-800',
  Sport:    'bg-green-100 text-green-800',
  Culture:  'bg-purple-100 text-purple-800',
  Career:   'bg-amber-100 text-amber-800',
  Wellness: 'bg-teal-100 text-teal-800',
}

export default function EventsPage() {
  const [category, setCategory] = useState('All')
  const [search, setSearch]     = useState('')

  const filtered = EVENTS.filter(e => {
    const matchCat  = category === 'All' || e.category === category
    const matchText = e.title.toLowerCase().includes(search.toLowerCase()) ||
                      e.description.toLowerCase().includes(search.toLowerCase())
    return matchCat && matchText
  })

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1B3A6B] flex items-center gap-2">
          <Calendar size={28} aria-hidden="true" /> Events
        </h1>
        <p className="text-gray-600 mt-1">Discover what's happening on campus.</p>
      </div>

      {/* Filters */}
      <section aria-label="Filter events" className="bg-white rounded-xl border border-gray-200 p-4 mb-6 flex flex-wrap gap-4 items-end">
        <div className="flex-1 min-w-[200px]">
          <label htmlFor="event-search" className="block text-sm font-medium text-gray-700 mb-1">Search events</label>
          <input
            id="event-search"
            type="search"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by title or description..."
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:border-[#2E75B6] focus:ring-1 focus:ring-[#2E75B6]"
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
                  category === cat
                    ? 'bg-[#1B3A6B] text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-[#D6E4F0] hover:text-[#1B3A6B]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </fieldset>
      </section>

      {/* Results count */}
      <p className="text-sm text-gray-500 mb-4" aria-live="polite">
        {filtered.length} event{filtered.length !== 1 ? 's' : ''} found
      </p>

      {/* Event cards */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-500">
          <p className="text-lg font-medium">No events match your search</p>
          <p className="text-sm mt-1">Try adjusting the filters above.</p>
        </div>
      ) : (
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-5" role="list">
          {filtered.map(event => (
            <li key={event.id} className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow flex flex-col">
              <div className="p-5 flex-1">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${CATEGORY_COLOURS[event.category] ?? 'bg-gray-100 text-gray-700'}`}>
                    <Tag size={10} aria-hidden="true" /> {event.category}
                  </span>
                  <span className="text-xs text-gray-500 whitespace-nowrap">
                    {new Date(event.date).toLocaleDateString('en-IE', { day:'numeric', month:'short', year:'numeric' })}
                  </span>
                </div>
                <h2 className="text-base font-bold text-[#1B3A6B] mb-1">{event.title}</h2>
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">{event.description}</p>
                <dl className="grid grid-cols-2 gap-1 text-xs text-gray-500">
                  <div className="flex items-center gap-1">
                    <Calendar size={12} aria-hidden="true" />
                    <dt className="sr-only">Time</dt>
                    <dd>{event.time}</dd>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users size={12} aria-hidden="true" />
                    <dt className="sr-only">Capacity</dt>
                    <dd>Capacity: {event.capacity === 999 ? 'Open' : event.capacity}</dd>
                  </div>
                  <div className="flex items-center gap-1 col-span-2">
                    <MapPin size={12} aria-hidden="true" />
                    <dt className="sr-only">Location</dt>
                    <dd>{event.location}</dd>
                  </div>
                </dl>
              </div>
              <div className="border-t border-gray-100 px-5 py-3 flex items-center justify-between">
                <span className="text-xs text-gray-500">By {event.organiser}</span>
                <button className="text-xs font-semibold text-[#2E75B6] hover:underline">
                  View details
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
