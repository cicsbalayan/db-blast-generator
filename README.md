# DP Blast Generator

A campus display-picture maker for student organizations. Students pick their
department, add a photo, choose a frame, fill in their name, year level and
program, then download a framed DP and copy a ready-to-post caption.

Photos never leave the student's device: framing happens in the browser with
the canvas API.

Everything students see is managed from **`/admin`**: departments, their
programs per year level, frames, captions and site settings. The public site
does not link to the admin, so go to `/admin` directly.

## For students

- Each department has its own tab. Share a link that opens straight to one,
  like `https://your-site/?d=ssc` (the admin's **Copy student link** button
  gives you this).
- Drag the photo to move it, pinch or use the buttons to zoom, and rotate.
- On phones, the bottom bar has **Download DP**, **Share** (where the phone
  supports it) and **Copy caption**.

## For admins

Sign in at `/admin` with the admin password.

- **Departments**: add, reorder, hide or delete departments. Hidden ones keep
  everything but get no tab on the site. Each one has:
  - a short name, full name, headline, description, three colors and a logo
  - which questions students answer (name, year level, program) and which
    year levels it offers; turn off what isn't needed
  - programs, each open to the year levels you pick, and each can be hidden
  - frames, chosen from the frame library in the order students see them
  - a caption for every year, plus optional separate captions per year level
- **Frames**: upload square PNG or WebP frames with a see-through hole. The
  photo area is found automatically; drag the dashed box or use the sliders
  to adjust it, with a sample student shown behind the frame. Four built-in
  frames (rounded card, circle, hexagon, seal) are drawn in each department's
  colors and need no upload.
- **Site**: site name, tagline, logo, campus, current event and footer note.

Captions can use these placeholders, which the admin can insert with a tap:
`{name}`, `{year}`, `{program}`, `{abbr}`, `{department}`, `{campus}` and
`{event}`. Filled-in values are pasted in bold.

Saving updates the public site right away.

## Setup

Requires Node.js 22.12 or newer. With nvm, run `nvm use` first (the
version is in `.nvmrc`).

```bash
npm install
cp .env.example .env.local   # then set ADMIN_PASSWORD
npm run dev
```

| Variable         | Purpose                                                                        |
| ---------------- | ------------------------------------------------------------------------------ |
| `ADMIN_PASSWORD` | Password for `/admin`, at least 8 characters. Changing it signs everyone out.  |
| `DATABASE_URL`   | Postgres connection string (Neon works well). Tables are created on first use. |
| `SESSION_SECRET` | Optional. Signs admin sessions instead of the password.                        |

Without `DATABASE_URL`, local development saves to a `.data/` folder. On
Vercel, a deployment without `DATABASE_URL` shows the built-in content and
the admin explains that saving is off.

### Deploying on Vercel

1. Create a Postgres database (for example on Neon) and copy its pooled
   connection string.
2. In the Vercel project, add `DATABASE_URL` and `ADMIN_PASSWORD` as
   environment variables, then redeploy.
3. Open `/admin` and sign in.

The site starts with the built-in content (the SSC's Mental Health Awareness
Month blast). The first save copies it into the database; after that,
everything is edited from the admin.

## Scripts

- `npm run dev`: development server
- `npm run build` / `npm run start`: production build and server
- `npm run lint`, `npm run typecheck`, `npm run format`

## How it is built

- Next.js 16 (App Router, Cache Components) with React 19 and Tailwind CSS 4
- `lib/config/`: the validated content schema (zod), the built-in defaults
  and the cached read used by the public page
- `lib/storage/`: Postgres storage for content and uploaded images, with a
  local folder fallback
- `lib/dp/`: canvas rendering of frames, the built-in shapes and photo-area
  detection
- `app/admin/`: admin pages and Server Actions; every action checks the
  session, and `proxy.ts` sends signed-out visitors to the sign-in page
- `components/generator/`: the student-facing generator
