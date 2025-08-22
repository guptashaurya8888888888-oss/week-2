
# Finance Management App (React + Recharts + Optional Supabase)

A lightweight finance tracker with budgeting and analytics dashboards. Deploys cleanly on Netlify.

## Features
- Add income/expense transactions with category, date, and notes
- Monthly dashboard: totals, balance, and charts (Recharts)
- Budget per category with progress bars
- Filter by month; CSV export
- **Data modes**
  - **Local (default)**: uses browser localStorage (no backend needed)
  - **Supabase (optional)**: set env vars to sync to your database

## One‑click Local Setup
```bash
npm install
npm run dev    # open http://localhost:5173
npm run build  # for Netlify
```

## Netlify Deploy
1. Push to GitHub or drag-and-drop the project folder into Netlify as a new site.
2. Build command: `npm run build`
3. Publish directory: `dist`
4. For Local mode you are done. For Supabase mode add these environment variables on Netlify:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`

## Supabase (Optional)
Create two tables:

**transactions**
- id: uuid (PK) default uuid_generate_v4()
- date: date
- type: text (check in ('income','expense'))
- category: text
- amount: numeric
- note: text
- created_at: timestamp default now()

**budgets**
- id: uuid (PK) default uuid_generate_v4()
- category: text unique
- limit: numeric

Update Row Level Security as you prefer (for demo projects, you may disable RLS or allow anon read/write).

## Switching Modes
- If both `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` exist, the app uses Supabase.
- Otherwise, it falls back to localStorage seamlessly.

## Tech Stack
- React + Vite
- Recharts
- supabase-js (optional)

## License
MIT
