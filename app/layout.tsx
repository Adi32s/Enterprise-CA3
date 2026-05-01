import type { Metadata } from 'next'
import './globals.css'
import Navbar from '@/components/Navbar'

export const metadata: Metadata = {
  title: 'Campus Companion',
  description: 'Your all-in-one campus hub for timetables, events, lost & found, and more.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <Navbar />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <footer className="bg-[#1B3A6B] text-white text-center py-4 text-sm mt-8">
          <p>Campus Companion &mdash; Nature of Enterprise Computing CA3 &mdash; Fictional data only</p>
        </footer>
      </body>
    </html>
  )
}
