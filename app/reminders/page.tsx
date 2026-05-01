'use client'
import { useState } from 'react'
import { Bell, Plus, Trash2, CheckCircle, Circle, X } from 'lucide-react'
import type { Reminder } from '@/types'

const SEED: Reminder[] = [
  { id:'1', title:'Submit CA3 Design Report', description:'Upload DOCX to Moodle before 17:00.', due_date:'2025-10-01', due_time:'16:30', priority:'high',   completed:false, created_at:'2025-09-01T10:00:00Z' },
  { id:'2', title:'Maths Tutorial Prep',      description:'Complete exercises 3.1 to 3.4 before Thursday tutorial.', due_date:'2025-09-18', due_time:'09:00', priority:'medium', completed:false, created_at:'2025-09-15T08:00:00Z' },
  { id:'3', title:'Library Books Return',     description:'Return Rosen Discrete Maths and Patterson Computer Architecture.', due_date:'2025-09-20', due_time:'17:00', priority:'low', completed:true, created_at:'2025-09-10T12:00:00Z' },
  { id:'4', title:'Register for Study Abroad Info Evening', description:'Sign up on the International Office portal.', due_date:'2025-09-21', due_time:'12:00', priority:'medium', completed:false, created_at:'2025-09-14T09:00:00Z' },
]

const PRIORITY_STYLE: Record<string, string> = {
  high:   'border-l-red-500 bg-red-50',
  medium: 'border-l-amber-500 bg-amber-50',
  low:    'border-l-blue-400 bg-blue-50',
}
const PRIORITY_BADGE: Record<string, string> = {
  high:   'bg-red-100 text-red-700',
  medium: 'bg-amber-100 text-amber-700',
  low:    'bg-blue-100 text-blue-700',
}

type FormData = { title: string; description: string; due_date: string; due_time: string; priority: 'low'|'medium'|'high' }
const EMPTY: FormData = { title:'', description:'', due_date:'', due_time:'', priority:'medium' }

export default function RemindersPage() {
  const [reminders, setReminders] = useState<Reminder[]>(SEED)
  const [showForm, setShowForm]   = useState(false)
  const [form, setForm]           = useState<FormData>(EMPTY)
  const [errors, setErrors]       = useState<Partial<FormData>>({})
  const [filter, setFilter]       = useState<'all'|'active'|'done'>('active')
  const [success, setSuccess]     = useState('')

  const filtered = reminders
    .filter(r => filter === 'all' ? true : filter === 'active' ? !r.completed : r.completed)
    .sort((a, b) => a.due_date.localeCompare(b.due_date))

  function validate(): boolean {
    const e: Partial<FormData> = {}
    if (!form.title.trim())    e.title    = 'Please enter a reminder title.'
    if (!form.due_date)        e.due_date = 'Please set a due date.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!validate()) return
    const r: Reminder = { id: String(Date.now()), ...form, completed:false, created_at: new Date().toISOString() }
    setReminders(prev => [r, ...prev])
    setForm(EMPTY); setErrors({}); setShowForm(false)
    setSuccess('Reminder added!'); setTimeout(() => setSuccess(''), 4000)
  }

  function toggle(id: string) {
    setReminders(prev => prev.map(r => r.id === id ? {...r, completed: !r.completed} : r))
  }

  function remove(id: string) {
    setReminders(prev => prev.filter(r => r.id !== id))
    setSuccess('Reminder deleted.'); setTimeout(() => setSuccess(''), 3000)
  }

  const active = reminders.filter(r => !r.completed).length

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold text-[#1B3A6B] flex items-center gap-2">
            <Bell size={28} aria-hidden="true" /> Reminders
          </h1>
          <p className="text-gray-600 mt-1">
            {active} active reminder{active !== 1 ? 's' : ''}
          </p>
        </div>
        <button
          onClick={() => setShowForm(f => !f)}
          aria-expanded={showForm}
          className="flex items-center gap-2 bg-[#1B3A6B] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#2E75B6] transition-colors"
        >
          {showForm ? <X size={16} aria-hidden="true" /> : <Plus size={16} aria-hidden="true" />}
          {showForm ? 'Cancel' : 'Add Reminder'}
        </button>
      </div>

      {/* Status message */}
      {success && (
        <div role="status" aria-live="polite" className="bg-green-50 border border-green-400 text-green-800 rounded-lg p-3 mb-4 text-sm flex items-center gap-2">
          <span aria-hidden="true">✓</span> {success}
        </div>
      )}

      {/* Add form */}
      {showForm && (
        <section aria-label="Add new reminder" className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 mb-6">
          <h2 className="text-lg font-bold text-[#1B3A6B] mb-4">New Reminder</h2>
          <form onSubmit={handleAdd} noValidate className="space-y-4">
            <div>
              <label htmlFor="rem-title" className="block text-sm font-medium text-gray-700 mb-1">
                Title <span aria-hidden="true" className="text-red-500">*</span>
              </label>
              <input id="rem-title" type="text" value={form.title}
                onChange={e => setForm(f => ({...f, title: e.target.value}))}
                aria-describedby={errors.title ? 'rem-title-error' : undefined}
                aria-invalid={!!errors.title}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm"
                placeholder="e.g. Submit assignment" />
              {errors.title && <p id="rem-title-error" role="alert" className="text-red-600 text-xs mt-1">⚠ {errors.title}</p>}
            </div>
            <div>
              <label htmlFor="rem-desc" className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
              <textarea id="rem-desc" value={form.description} onChange={e => setForm(f => ({...f, description: e.target.value}))}
                rows={2} className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" placeholder="Add any extra details..." />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label htmlFor="rem-date" className="block text-sm font-medium text-gray-700 mb-1">
                  Due Date <span aria-hidden="true" className="text-red-500">*</span>
                </label>
                <input id="rem-date" type="date" value={form.due_date}
                  onChange={e => setForm(f => ({...f, due_date: e.target.value}))}
                  aria-describedby={errors.due_date ? 'rem-date-error' : undefined}
                  aria-invalid={!!errors.due_date}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
                {errors.due_date && <p id="rem-date-error" role="alert" className="text-red-600 text-xs mt-1">⚠ {errors.due_date}</p>}
              </div>
              <div>
                <label htmlFor="rem-time" className="block text-sm font-medium text-gray-700 mb-1">Time (optional)</label>
                <input id="rem-time" type="time" value={form.due_time}
                  onChange={e => setForm(f => ({...f, due_time: e.target.value}))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm" />
              </div>
            </div>
            <div>
              <fieldset>
                <legend className="text-sm font-medium text-gray-700 mb-1">Priority</legend>
                <div className="flex gap-3">
                  {(['low','medium','high'] as const).map(p => (
                    <label key={p} className="flex items-center gap-1.5 cursor-pointer">
                      <input type="radio" name="priority" value={p} checked={form.priority === p}
                        onChange={() => setForm(f => ({...f, priority: p}))} className="accent-[#1B3A6B]" />
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${PRIORITY_BADGE[p]}`}>
                        {p.charAt(0).toUpperCase() + p.slice(1)}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>
            </div>
            <div className="flex justify-end">
              <button type="submit" className="bg-[#F0A500] text-[#1B3A6B] font-bold px-6 py-2 rounded-lg hover:bg-amber-400 transition-colors">
                Add Reminder
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Filter tabs */}
      <div className="flex gap-2 mb-4" role="tablist" aria-label="Filter reminders">
        {(['active','all','done'] as const).map(f => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${filter === f ? 'bg-[#1B3A6B] text-white' : 'bg-gray-100 text-gray-700 hover:bg-[#D6E4F0]'}`}>
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {/* Reminder list */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-500">
          <Bell size={32} className="mx-auto mb-2 opacity-30" aria-hidden="true" />
          <p className="font-medium">No reminders here</p>
          <p className="text-sm mt-1">Add one using the button above.</p>
        </div>
      ) : (
        <ul className="space-y-3" role="list">
          {filtered.map(r => (
            <li key={r.id}
              className={`rounded-xl border-l-4 shadow-sm p-4 flex items-start gap-3 transition-opacity ${PRIORITY_STYLE[r.priority]} ${r.completed ? 'opacity-60' : ''}`}>
              <button onClick={() => toggle(r.id)}
                aria-label={r.completed ? `Mark "${r.title}" as incomplete` : `Mark "${r.title}" as complete`}
                className="mt-0.5 flex-shrink-0">
                {r.completed
                  ? <CheckCircle size={20} className="text-green-500" aria-hidden="true" />
                  : <Circle size={20} className="text-gray-400" aria-hidden="true" />}
              </button>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className={`font-semibold text-[#1B3A6B] text-sm ${r.completed ? 'line-through' : ''}`}>{r.title}</p>
                  <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${PRIORITY_BADGE[r.priority]}`}>
                    {r.priority.charAt(0).toUpperCase() + r.priority.slice(1)}
                  </span>
                </div>
                {r.description && <p className="text-xs text-gray-600 mt-0.5">{r.description}</p>}
                <p className="text-xs text-gray-500 mt-1">
                  Due: {new Date(r.due_date).toLocaleDateString('en-IE', {day:'numeric',month:'short',year:'numeric'})}
                  {r.due_time && ` at ${r.due_time}`}
                </p>
              </div>
              <button onClick={() => remove(r.id)} aria-label={`Delete reminder "${r.title}"`}
                className="flex-shrink-0 text-gray-400 hover:text-red-500 transition-colors">
                <Trash2 size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
