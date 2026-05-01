# Campus Companion

A Next.js web application built for the Nature of Enterprise Computing CA3 assessment.

> **All data in this application is entirely fictional and generated for demonstration purposes only.**

## Features

- **Timetable** – Weekly lecture/lab schedule with day-by-day navigation
- **Events** – Searchable, filterable campus event listing
- **Campus Map** – Interactive location directory with building details
- **Lost & Found** – Report found items and search for lost belongings
- **Reminders** – Personal reminder manager with priorities and completion tracking

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Backend | Supabase (PostgreSQL) |
| Deployment | Netlify (free tier, Git-connected) |
| Icons | Lucide React |

## Getting Started (Local Development)

### 1. Clone the repository

```bash
git clone https://github.com/your-username/campus-companion.git
cd campus-companion
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the project root:

```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

You can get these from your Supabase project dashboard under **Settings > API**.

### 4. Set up the database

In your Supabase project, open the **SQL Editor** and run the contents of `supabase_schema.sql`. This will create all tables and insert the fictional seed data.

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Netlify Deployment

1. Push this repository to GitHub.
2. Log in to [Netlify](https://netlify.com) and click **Add new site > Import an existing project**.
3. Connect your GitHub repository.
4. Set the build command to `npm run build` and publish directory to `.next`.
5. Add environment variables in **Site settings > Environment variables**:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
6. Deploy. Every push to `main` will trigger an automatic redeploy.

## Project Structure

```
campus-companion/
├── app/
│   ├── layout.tsx          # Root layout with Navbar and Footer
│   ├── page.tsx            # Home page
│   ├── timetable/          # Timetable page
│   ├── events/             # Events listing page
│   ├── map/                # Campus map & directory page
│   ├── lost-found/         # Lost & Found page
│   └── reminders/          # Reminders page
├── components/
│   └── Navbar.tsx          # Responsive navigation bar
├── lib/
│   └── supabase.ts         # Supabase client
├── types/
│   └── index.ts            # TypeScript type definitions
├── supabase_schema.sql     # Database schema + fictional seed data
├── netlify.toml            # Netlify build config
└── .env.example            # Environment variable template
```

## Accessibility

This application targets **WCAG 2.2 Level AA** conformance:
- Skip-to-main-content link on every page
- Semantic HTML (`<nav>`, `<main>`, `<header>`, `<footer>`, `<section>`, `<ul>`)
- Visible focus indicators (amber outline on all interactive elements)
- `aria-label`, `aria-current`, `aria-expanded`, `aria-pressed` used throughout
- Colour contrast ratios meet 4.5:1 minimum for normal text
- Keyboard-navigable throughout — no mouse-only interactions
- Form fields have explicit `<label>` elements and inline error messages

## Notes

- This app uses fictional data only. The `supabase_schema.sql` seed inserts are for demonstration.
- Authentication is intentionally not included to keep the app open for assessment review.
- The campus map is a schematic directory — it does not use a real map API.
