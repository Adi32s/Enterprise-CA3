'use client'
import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, GraduationCap } from 'lucide-react'

const links = [
  { href: '/',          label: 'Home' },
  { href: '/timetable', label: 'Timetable' },
  { href: '/events',    label: 'Events' },
  { href: '/map',       label: 'Campus Map' },
  { href: '/lost-found',label: 'Lost & Found' },
  { href: '/reminders', label: 'Reminders' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const path = usePathname()

  return (
    <header className="bg-[#1B3A6B] text-white shadow-lg">
      <nav aria-label="Main navigation" className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold hover:opacity-90 transition-opacity">
          <GraduationCap size={28} aria-hidden="true" />
          <span>Campus Companion</span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-1" role="list">
          {links.map(({ href, label }) => {
            const active = path === href
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`px-3 py-2 rounded text-sm font-medium transition-colors ${
                    active
                      ? 'bg-white text-[#1B3A6B] font-bold'
                      : 'text-white hover:bg-[#2E75B6]'
                  }`}
                >
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Mobile hamburger */}
        <button
          className="md:hidden p-2 rounded hover:bg-[#2E75B6] transition-colors"
          onClick={() => setOpen(o => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul id="mobile-menu" className="md:hidden px-4 pb-4 flex flex-col gap-1" role="list">
          {links.map(({ href, label }) => {
            const active = path === href
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                  className={`block px-4 py-2 rounded text-sm font-medium transition-colors ${
                    active ? 'bg-white text-[#1B3A6B] font-bold' : 'text-white hover:bg-[#2E75B6]'
                  }`}
                >
                  {label}
                </Link>
              </li>
            )
          })}
        </ul>
      )}
    </header>
  )
}
