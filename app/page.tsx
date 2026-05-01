import Link from 'next/link'
import { Calendar, Map, Search, Bell, BookOpen } from 'lucide-react'

const features = [
  {
    href: '/timetable',
    icon: BookOpen,
    title: 'Timetable',
    desc: 'View your weekly lecture and lab schedule at a glance.',
    colour: 'bg-blue-50 text-[#2E75B6]',
    border: 'border-[#2E75B6]',
  },
  {
    href: '/events',
    icon: Calendar,
    title: 'Events',
    desc: 'Discover society events, talks, and campus activities.',
    colour: 'bg-amber-50 text-[#F0A500]',
    border: 'border-[#F0A500]',
  },
  {
    href: '/map',
    icon: Map,
    title: 'Campus Map',
    desc: 'Find buildings, rooms, and facilities across campus.',
    colour: 'bg-green-50 text-green-600',
    border: 'border-green-500',
  },
  {
    href: '/lost-found',
    icon: Search,
    title: 'Lost & Found',
    desc: 'Report a lost item or browse items waiting to be claimed.',
    colour: 'bg-purple-50 text-purple-600',
    border: 'border-purple-500',
  },
  {
    href: '/reminders',
    icon: Bell,
    title: 'Reminders',
    desc: 'Set personal reminders for deadlines and tasks.',
    colour: 'bg-red-50 text-red-600',
    border: 'border-red-500',
  },
]

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section
        className="bg-[#1B3A6B] text-white py-20 px-4"
        aria-labelledby="hero-heading"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h1 id="hero-heading" className="text-4xl md:text-5xl font-bold mb-4">
            Welcome to Campus Companion
          </h1>
          <p className="text-lg text-[#D6E4F0] mb-8">
            Everything you need for campus life — timetables, events, maps, lost &amp; found,
            and personal reminders — all in one accessible place.
          </p>
          <Link
            href="/timetable"
            className="inline-block bg-[#F0A500] text-[#1B3A6B] font-bold px-8 py-3 rounded-lg hover:bg-amber-400 transition-colors text-lg"
          >
            View My Timetable
          </Link>
        </div>
      </section>

      {/* Feature cards */}
      <section className="max-w-6xl mx-auto px-4 py-12" aria-labelledby="features-heading">
        <h2 id="features-heading" className="text-2xl font-bold text-[#1B3A6B] mb-8 text-center">
          What can I do here?
        </h2>
        <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" role="list">
          {features.map(({ href, icon: Icon, title, desc, colour, border }) => (
            <li key={href}>
              <Link
                href={href}
                className={`block h-full rounded-xl border-l-4 ${border} bg-white shadow-sm hover:shadow-md transition-shadow p-6`}
              >
                <div className={`inline-flex p-3 rounded-lg ${colour} mb-4`} aria-hidden="true">
                  <Icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#1B3A6B] mb-2">{title}</h3>
                <p className="text-gray-600 text-sm">{desc}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Notice */}
      <section className="max-w-6xl mx-auto px-4 pb-8">
        <div className="bg-[#D6E4F0] border border-[#2E75B6] rounded-lg p-4 text-sm text-[#1B3A6B]">
          <strong>Note:</strong> All data shown in this application is entirely fictional and generated for
          demonstration purposes only. No real student, staff, or institutional data is used.
        </div>
      </section>
    </div>
  )
}
