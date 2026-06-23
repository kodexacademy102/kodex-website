# Kodex Academy Platform

Production-oriented academy management scaffold for Kodex Academy in Benha, Egypt.

## Included

- Next.js 15 App Router, TypeScript, Tailwind CSS, Framer Motion
- Arabic RTL public website with dark/light mode
- Course search, category filters, age filters, project gallery, FAQ, testimonials, blog preview, contact, WhatsApp CTA
- Role portals at `/admin`, `/instructor`, `/student`, and `/parent`
- Supabase SSR auth helpers, RBAC middleware, typed browser/server clients
- Admin-only `supabase.auth.admin.createUser()` server action
- Full Supabase schema with RLS, indexes, audit logs, realtime tables, storage buckets, CMS, payments, assignments, performance, attendance and chat tables
- Netlify-ready SSR deployment through `@netlify/plugin-nextjs`

## Run Locally

```powershell
cd "C:\Users\lap-tech\Documents\Kodex Site"
$env:Path="C:\Program Files\nodejs;$env:Path"
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment

Create `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your_supabase_publishable_or_anon_key
SUPABASE_SERVICE_ROLE_KEY=server_only_service_role_key_for_admin_actions
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

Never expose `SUPABASE_SERVICE_ROLE_KEY` to the browser.

## Supabase Setup

1. Create a Supabase project.
2. Open SQL Editor.
3. Run `lib/supabase/schema.sql`.
4. Enable Auth email/password in Supabase.
5. Add the same environment variables in Netlify.

All new Auth users are inserted into `profiles` as `student`. Admins create or promote admins, instructors, parents and students from server-side admin actions only.

## Netlify Deployment

Use:

```text
Build command: npm run build
Publish directory: .next
```

The project uses the Netlify Next.js plugin and does not use `output: "export"` because SSR auth, middleware, route guards and server actions require the Next runtime.

## Routes

```text
/             Public academy website
/login        Supabase login
/admin        Admin CRM/LMS dashboard
/instructor   Instructor portal
/student      Student portal
/parent       Parent portal
```

Legacy routes `/dashboard/student` and `/dashboard/instructor` redirect to the new portal routes.

## Verification

```powershell
npm run typecheck
npm run build
```
