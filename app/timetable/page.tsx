'use client'
import { useState } from 'react'
import { Clock, MapPin, User, BookOpen } from 'lucide-react'
import type { TimetableSlot } from '@/types'

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

const TYPE_COLOURS: Record<string, string> = {
  Lecture:  'bg-blue-100 text-[#1B3A6B] border-[#2E75B6]',
  Lab:      'bg-green-100 text-green-800 border-green-500',
  Tutorial: 'bg-amber-100 text-amber-800 border-[#F0A500]',
}

// Fictional seed data
const SLOTS: TimetableSlot[] = [
  { id:'1',  module_code:'CS101', module_name:'Introduction to Programming',  room:'A204', building:'Aston Block',   day:'Monday',    start_time:'09:00', end_time:'10:00', lecturer:'Dr. Fiona Byrne',    type:'Lecture'  },
  { id:'2',  module_code:'CS101', module_name:'Introduction to Programming',  room:'Lab3', building:'Tech Hub',     day:'Wednesday', start_time:'14:00', end_time:'16:00', lecturer:'Dr. Fiona Byrne',    type:'Lab'      },
  { id:'3',  module_code:'MA201', module_name:'Discrete Mathematics',          room:'B110', building:'Burke Hall',   day:'Monday',    start_time:'11:00', end_time:'12:00', lecturer:'Prof. Sean Doyle',   type:'Lecture'  },
  { id:'4',  module_code:'MA201', module_name:'Discrete Mathematics',          room:'B112', building:'Burke Hall',   day:'Thursday',  start_time:'10:00', end_time:'11:00', lecturer:'Prof. Sean Doyle',   type:'Tutorial' },
  { id:'5',  module_code:'DB301', module_name:'Database Systems',              room:'C305', building:'Commerce Blk', day:'Tuesday',   start_time:'09:00', end_time:'10:00', lecturer:'Dr. Aoife Kelly',    type:'Lecture'  },
  { id:'6',  module_code:'DB301', module_name:'Database Systems',              room:'Lab1', building:'Tech Hub',     day:'Friday',    start_time:'13:00', end_time:'15:00', lecturer:'Dr. Aoife Kelly',    type:'Lab'      },
  { id:'7',  module_code:'NW401', module_name:'Networks & Security',           room:'A101', building:'Aston Block',  day:'Tuesday',   start_time:'13:00', end_time:'14:00', lecturer:'Mr. Ciarán Walsh',   type:'Lecture'  },
  { id:'8',  module_code:'NW401', module_name:'Networks & Security',           room:'A101', building:'Aston Block',  day:'Thursday',  start_time:'13:00', end_time:'14:00', lecturer:'Mr. Ciarán Walsh',   type:'Tutorial' },
  { id:'9',  module_code:'EC501', module_name:'Enterprise Computing',          room:'D201', building:'Dean Block',   day:'Wednesday', start_time:'10:00', end_time:'11:00', lecturer:'Dr. Roisin Moran',   type:'Lecture'  },
  { id:'10', module_code:'EC501', module_name:'Enterprise Computing',          room:'D201', building:'Dean Block',   day:'Friday',    start_time:'10:00', end_time:'11:00', lecturer:'Dr. Roisin Moran',   type:'Lecture'  },
]

export default function TimetablePage() {
  const [activeDay, setActiveDay] = useState<string>('Monday')

  const slots = SLOTS
    .filter(s => s.day === activeDay)
    .sort((a, b) => a.start_time.localeCompare(b.start_time))

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-[#1B3A6B] flex items-center gap-2">
          <BookOpen size={28} aria-hidden="true" /> Timetable
        </h1>
        <p className="text-gray-600 mt-1">Your weekly schedule — select a day to view your classes.</p>
      </div>

      {/* Day selector */}
      <nav aria-label="Day selector" className="mb-6">
        <ul className="flex flex-wrap gap-2" role="list">
          {DAYS.map(day => (
            <li key={day}>
              <button
                onClick={() => setActiveDay(day)}
                aria-pressed={activeDay === day}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                  activeDay === day
                    ? 'bg-[#1B3A6B] text-white'
                    : 'bg-white border border-gray-300 text-gray-700 hover:border-[#2E75B6] hover:text-[#2E75B6]'
                }`}
              >
                {day}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* Slots */}
      {slots.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-500">
          <p className="text-lg font-medium">No classes on {activeDay}</p>
          <p className="text-sm mt-1">Enjoy your free day!</p>
        </div>
      ) : (
        <ol className="space-y-4" aria-label={`Classes on ${activeDay}`}>
          {slots.map(slot => (
            <li
              key={slot.id}
              className={`bg-white rounded-xl border-l-4 ${TYPE_COLOURS[slot.type]} shadow-sm p-5`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wide text-gray-500">
                    {slot.module_code} &mdash; {slot.type}
                  </span>
                  <h2 className="text-lg font-bold text-[#1B3A6B] mt-0.5">{slot.module_name}</h2>
                </div>
                <span className={`text-xs font-semibold px-2 py-1 rounded border ${TYPE_COLOURS[slot.type]}`}>
                  {slot.type}
                </span>
              </div>
              <dl className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-2 text-sm text-gray-600">
                <div className="flex items-center gap-1.5">
                  <Clock size={14} aria-hidden="true" />
                  <dt className="sr-only">Time</dt>
                  <dd>{slot.start_time} – {slot.end_time}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin size={14} aria-hidden="true" />
                  <dt className="sr-only">Location</dt>
                  <dd>{slot.room}, {slot.building}</dd>
                </div>
                <div className="flex items-center gap-1.5">
                  <User size={14} aria-hidden="true" />
                  <dt className="sr-only">Lecturer</dt>
                  <dd>{slot.lecturer}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
