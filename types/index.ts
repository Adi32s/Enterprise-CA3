export type Event = {
  id: string
  title: string
  description: string
  category: string
  date: string
  time: string
  location: string
  organiser: string
  capacity: number
  image_url?: string
}

export type TimetableSlot = {
  id: string
  module_code: string
  module_name: string
  room: string
  building: string
  day: string
  start_time: string
  end_time: string
  lecturer: string
  type: 'Lecture' | 'Lab' | 'Tutorial'
}

export type LostItem = {
  id: string
  title: string
  description: string
  location_found: string
  date_found: string
  category: string
  status: 'open' | 'resolved'
  contact_email: string
  created_at: string
}

export type Reminder = {
  id: string
  title: string
  description: string
  due_date: string
  due_time: string
  priority: 'low' | 'medium' | 'high'
  completed: boolean
  created_at: string
}

export type MapLocation = {
  id: string
  name: string
  category: string
  description: string
  building_code: string
  floor: string
  open_hours: string
  lat: number
  lng: number
}
