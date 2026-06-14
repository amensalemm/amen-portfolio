# Amen Salem — Copywriter Portfolio

A single-page, animated portfolio built with **React (Vite) + Framer Motion**. The copy on the page is itself the writing sample. Built for the Limitless Acquisition Holdings copywriter application.

## Run locally
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs /dist
```

## 🚀 Deploy to Vercel (free)

**Option A — GitHub → Vercel (easiest, recommended)**
1. Put this `portfolio` folder in a new GitHub repo (GitHub Desktop, or `git init` → push).
2. Go to **vercel.com** → **Add New… → Project** → import the repo.
3. Vercel auto-detects **Vite** — leave defaults:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. **Deploy.** You get a live `your-name.vercel.app` URL in ~1 minute.
5. Paste that URL into the Tally form's **"LinkedIn / portfolio / personal site"** field.

**Option B — Vercel CLI**
```bash
npm i -g vercel
vercel          # follow prompts, accept defaults
vercel --prod   # promote to production
```

## What's inside
- **Hero** — "I write words that make people buy."
- **Marquee** of formats · **Stats** (3,500 TND first week, 100% solo build, EN+AR, 0→1)
- **What I write** — Ads · Landing Pages · Scripts · Emails (mirrors the job exactly)
- **Selected work** — Conversion Event (links to conversion-event.com) + the e-commerce 3,500 TND case
- **Spec work** — unsolicited ad/email/hooks written for Enemy Labs, Asses Clothing & Diabex (the shortlist-maker)
- **Approach · About · Contact**

## Easy things to upgrade later
- **Real screenshots:** replace the "CE" / "AD" placeholder tiles in `src/App.jsx` (look for `work-visual` / `ghost`) with `<img>` screenshots of conversion-event.com and your store/ads for stronger proof.
- **Headshot:** add a photo in the About section.
- **CV download:** drop a `cv.pdf` in `/public` and add a download button.
- **Background video:** the animated gradient is asset-free; a real looping video can replace `.bg-fx` if you want.

## Stack
React 18 · Vite 5 · Framer Motion 11 · hand-written CSS design system (tokens, 8pt spacing, single motion rhythm). No Tailwind, no UI kit.
