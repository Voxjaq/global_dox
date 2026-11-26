# Lumina Journeys – Luxury Travel Agency

Minimalist travel agency website with a simple Admin Portal for managing testimonials.

## Stack
- React 19 + Vite + TypeScript
- Tailwind CSS v4
- Framer Motion
- React Router
- **Supabase** (Auth + Database + Storage)

## Features
- Public pages: Home, About, Testimonials, Plan Your Trip, Contact
- Circular Testimonials component (responsive)
- **Admin Portal** (`/admin`)
  - Login
  - Add / Edit / Delete testimonials
  - Image upload
  - Reorder testimonials

---

## 1. Install & Run Locally

```bash
cd travel-agency
npm install
cp .env.example .env
# → Fill in your Supabase values (see step 2)
npm run dev
```

---

## 2. Supabase Setup Instructions

### A. Create a Supabase Project
1. Go to https://supabase.com and sign in / create account
2. Click **New Project**
3. Give it a name (e.g. `lumina-journeys`)
4. Set a strong database password (save it)
5. Choose a region close to you
6. Wait for the project to finish provisioning

### B. Get your API keys
1. In the left sidebar go to **Project Settings** → **API**
2. Copy:
   - **Project URL** → paste into `.env` as `VITE_SUPABASE_URL`
   - **anon public** key → paste into `.env` as `VITE_SUPABASE_ANON_KEY`

### C. Create the `testimonials` table
1. Go to **Table Editor** → **New table**
2. Name: `testimonials`
3. Enable **Row Level Security (RLS)**
4. Add these columns:

| Column name    | Type        | Default / Notes                          |
|----------------|-------------|------------------------------------------|
| id             | uuid        | Primary key, default `gen_random_uuid()` |
| name           | text        | Required                                 |
| designation    | text        | Required                                 |
| quote          | text        | Required                                 |
| image_url      | text        | Required                                 |
| sort_order     | int4        | Default `1`                              |
| is_published   | bool        | Default `true`                           |
| created_at     | timestamptz | Default `now()`                          |
| updated_at     | timestamptz | Default `now()`                          |

5. Click **Save**

### D. Set up Row Level Security (RLS) Policies

Go to the table → **RLS** / Policies

**Policy 1 – Public can read published testimonials**
- Name: `Public read published`
- Operation: `SELECT`
- Roles: `anon`, `authenticated`
- USING: `is_published = true`

**Policy 2 – Authenticated users can insert**
- Name: `Authenticated insert`
- Operation: `INSERT`
- Roles: `authenticated`
- WITH CHECK: `true`

**Policy 3 – Authenticated users can update**
- Name: `Authenticated update`
- Operation: `UPDATE`
- Roles: `authenticated`
- USING: `true`

**Policy 4 – Authenticated users can delete**
- Name: `Authenticated delete`
- Operation: `DELETE`
- Roles: `authenticated`
- USING: `true`

### E. Create Storage Bucket for images
1. Go to **Storage** → **New bucket**
2. Name: `testimonials`
3. Make it **Public** bucket
4. Create the bucket

Then add Storage Policies:

1. **Public read**
   - Operation: SELECT
   - Roles: anon + authenticated
   - USING: true

2. **Authenticated upload**
   - Operation: INSERT
   - Roles: authenticated
   - WITH CHECK: true

### F. Create the Admin User
1. Go to **Authentication** → **Users**
2. Click **Add user** → **Create new user**
3. Enter the owner’s email + a strong password
4. (Optional) Disable email confirmation in Auth settings while developing

---

## 3. Using the Admin Portal

1. Start the app (`npm run dev`)
2. Go to: `http://localhost:5173/admin/login`
3. Log in with the user you created in Supabase
4. Add testimonials with photos
5. They appear live on `/testimonials`

---

## Project Structure (Admin related)

```
src/
├── context/AuthContext.tsx
├── lib/supabase.ts
├── types/testimonial.ts
├── components/admin/
│   ├── ProtectedRoute.tsx
│   └── TestimonialForm.tsx
└── pages/admin/
    ├── Login.tsx
    ├── AdminLayout.tsx
    └── TestimonialsAdmin.tsx
```

## Notes
- Never commit your real `.env` file
- Never put the `service_role` key in the frontend
- You can later extend the admin for other content
