-- ============================================================
-- Campus Companion – Supabase SQL Schema
-- All data is fictional. Run this in the Supabase SQL Editor.
-- ============================================================

-- Events
create table if not exists events (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text,
  category    text,
  date        date not null,
  time        text,
  location    text,
  organiser   text,
  capacity    integer default 0,
  created_at  timestamptz default now()
);

-- Timetable slots
create table if not exists timetable_slots (
  id           uuid primary key default gen_random_uuid(),
  module_code  text not null,
  module_name  text not null,
  room         text,
  building     text,
  day          text not null,
  start_time   text not null,
  end_time     text not null,
  lecturer     text,
  type         text check (type in ('Lecture','Lab','Tutorial'))
);

-- Lost & Found items
create table if not exists lost_items (
  id              uuid primary key default gen_random_uuid(),
  title           text not null,
  description     text,
  location_found  text,
  date_found      date,
  category        text,
  status          text default 'open' check (status in ('open','resolved')),
  contact_email   text,
  created_at      timestamptz default now()
);

-- Reminders
create table if not exists reminders (
  id          uuid primary key default gen_random_uuid(),
  title       text not null,
  description text,
  due_date    date not null,
  due_time    text,
  priority    text default 'medium' check (priority in ('low','medium','high')),
  completed   boolean default false,
  created_at  timestamptz default now()
);

-- Map locations
create table if not exists map_locations (
  id             uuid primary key default gen_random_uuid(),
  name           text not null,
  category       text,
  description    text,
  building_code  text,
  floor          text,
  open_hours     text,
  lat            numeric(9,6),
  lng            numeric(9,6)
);

-- ============================================================
-- SEED DATA (fictional)
-- ============================================================

insert into events (title, description, category, date, time, location, organiser, capacity) values
('Freshers Week Quiz Night',       'Test your general knowledge at our annual freshers quiz.',           'Social',   '2025-09-15', '19:00', 'Student Union Bar',    'Student Union',        120),
('Python for Beginners Workshop',  'Hands-on intro to Python. Laptops provided. No experience needed.', 'Academic', '2025-09-18', '14:00', 'Tech Hub, Lab 2',      'CS Society',           30),
('Campus 5K Fun Run',              'Scenic run around campus. All fitness levels welcome.',              'Sport',    '2025-09-20', '09:00', 'Sports Ground',        'Athletics Club',       200),
('Study Abroad Information Evening','Find out about semester abroad opportunities.',                    'Academic', '2025-09-22', '17:00', 'Burke Hall, Room 110', 'International Office', 80),
('Traditional Irish Music Session','Informal trad session open to all musicians and listeners.',        'Culture',  '2025-09-24', '20:00', 'Ó Briain Common Room', 'Trad Society',         60),
('Startup Ideas Pitch Competition','3-minute pitches. €500 prize fund. Industry judges.',               'Career',   '2025-09-26', '13:00', 'Commerce Block, D201', 'Entrepreneurship Soc', 50),
('Mental Health Awareness Talk',   'Guest speaker on managing stress and anxiety in college.',           'Wellness', '2025-09-28', '12:00', 'Aston Block, A101',    'Student Wellbeing',    100),
('Halloween Costume Ball',         'Biggest social event of semester. Fancy dress required.',           'Social',   '2025-10-31', '20:00', 'Student Union Hall',   'Student Union',        300);

insert into timetable_slots (module_code, module_name, room, building, day, start_time, end_time, lecturer, type) values
('CS101', 'Introduction to Programming', 'A204',  'Aston Block',    'Monday',    '09:00', '10:00', 'Dr. Fiona Byrne',  'Lecture'),
('CS101', 'Introduction to Programming', 'Lab3',  'Tech Hub',       'Wednesday', '14:00', '16:00', 'Dr. Fiona Byrne',  'Lab'),
('MA201', 'Discrete Mathematics',        'B110',  'Burke Hall',     'Monday',    '11:00', '12:00', 'Prof. Sean Doyle', 'Lecture'),
('MA201', 'Discrete Mathematics',        'B112',  'Burke Hall',     'Thursday',  '10:00', '11:00', 'Prof. Sean Doyle', 'Tutorial'),
('DB301', 'Database Systems',            'C305',  'Commerce Block', 'Tuesday',   '09:00', '10:00', 'Dr. Aoife Kelly',  'Lecture'),
('DB301', 'Database Systems',            'Lab1',  'Tech Hub',       'Friday',    '13:00', '15:00', 'Dr. Aoife Kelly',  'Lab'),
('EC501', 'Enterprise Computing',        'D201',  'Dean Block',     'Wednesday', '10:00', '11:00', 'Dr. Roisin Moran', 'Lecture'),
('EC501', 'Enterprise Computing',        'D201',  'Dean Block',     'Friday',    '10:00', '11:00', 'Dr. Roisin Moran', 'Lecture');

insert into lost_items (title, description, location_found, date_found, category, status, contact_email) values
('Blue Hydroflask Water Bottle',  '500ml blue Hydroflask with stickers. Last seen near library.', 'Main Library, Ground Floor',   '2025-09-10', 'Bottles & Containers', 'open',     'finder001@campus.ie'),
('AirPods Pro (White Case)',      'White AirPods Pro case with initials MK on back.',             'Student Union Café',           '2025-09-11', 'Electronics',          'open',     'finder002@campus.ie'),
('Maths Textbook',                'Discrete Mathematics by Rosen, 8th ed. Name inside cover.',   'Burke Hall, Room 112',         '2025-09-12', 'Books & Notes',        'resolved', 'finder003@campus.ie'),
('Red Umbrella',                  'Compact red umbrella with wooden handle.',                     'Aston Block, A204',            '2025-09-13', 'Clothing & Accessories','open',    'finder004@campus.ie'),
('Student ID Card',               'Student ID from School of Business. Photo visible.',           'Commerce Block, Main Entrance','2025-09-14', 'ID & Cards',           'open',     'finder005@campus.ie');

insert into map_locations (name, category, description, building_code, floor, open_hours, lat, lng) values
('Main Library',          'Study',     'Four-storey library with 600 study seats and 24/7 card access.', 'LIB', 'G-3', 'Mon-Fri 08:00-22:00', 53.3498, -6.2603),
('Tech Hub',              'Academic',  'Computing building with 8 labs and 3D printing suite.',           'TH',  'G-2', 'Mon-Fri 08:30-21:00', 53.3501, -6.2598),
('Student Union',         'Social',    'SU bar, café, shop, and main event hall.',                        'SU',  'G-1', 'Mon-Fri 09:00-23:00', 53.3495, -6.2610),
('Sports Centre',         'Sport',     '25m pool, gym, fitness suite, and squash courts.',                'SC',  'G-2', 'Mon-Fri 07:00-22:00', 53.3490, -6.2620),
('Main Canteen',          'Food',      'Hot meals, deli, soup bar, salad bar, and barista coffee.',       'MC',  'G',   'Mon-Fri 08:00-15:30', 53.3493, -6.2607),
('Campus Medical Centre', 'Wellbeing', 'GP and nursing services. Walk-in slots available daily.',         'MED', 'G',   'Mon-Fri 09:00-17:00', 53.3488, -6.2600);
