# YojanaSetu AI — Govt Scheme Assistant

> A WhatsApp-style AI assistant prototype that helps Indian citizens discover and apply for government schemes — using vernacular voice input, AI eligibility matching, and DigiLocker auto-fill.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-build2036.vercel.app-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://build2036.vercel.app/)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)

---

## Live Demo

**👉 [https://build2036.vercel.app/](https://build2036.vercel.app/)**

The prototype renders a realistic 390×844 smartphone frame on a desktop stage. Use the **step switcher** above the phone to jump between states, or press **▶ Run full demo** to watch the entire flow play automatically with simulated delays — perfect for screenshots and presentations.

---

## The 4-Step User Flow

Everything runs **100% client-side** with simulated delays — no APIs, databases, or env vars.

| Step | Screen | What happens |
|------|--------|--------------|
| **1 — Voice Input** | Vernacular voice note | User sends a Hindi voice note ("*Mere khet ke liye koi sarkari yojana hai kya?*") rendered as a green bubble with an animated waveform. The AI replies with a typing indicator: *"Translating Hindi via Bhashini AI & scanning 450+ Central/State scheme rulebooks…"* |
| **2 — Eligibility Match** | AI match card | Structured card for **PM-KISAN Samman Nidhi (₹6,000/year)** with a green **98% Eligible** badge, 3 verified criteria (small/marginal farmer, citizenship, linked bank account), and the CTA **"Verify & Auto-Fill via DigiLocker"**. |
| **3 — DigiLocker Consent** | Bottom-sheet modal | DigiLocker-style sheet (Govt. of India branding) showing 3 verified documents — Aadhaar (`XXXX-XXXX-4829`), 7/12 Land Record (Satbara), Income Certificate — each with a green checkmark. **"Allow & Auto-Fill Application"** triggers a simulated fetch. |
| **4 — Receipt** | Auto-filled form + confirmation | Summary of auto-filled fields (Ramesh Patil, Maharashtra, 1.4 Ha, SBI ••••4829) plus a green confirmation card: **"Application Submitted Successfully! Ref ID: #YS-2036-8941"** with SMS/WhatsApp alert badges. |

### How the state machine works

The entire flow lives in a single client component — [`src/components/Prototype.tsx`](src/components/Prototype.tsx):

- `step: 1 | 2 | 3 | 4` drives which chat messages render (messages accumulate like a real chat thread).
- `sheetOpen` controls the DigiLocker bottom-sheet overlay (auto-opens on step 3, closes into step 4 after the simulated fetch).
- `processing` shows the "Fetching documents…" spinner during the ~1.5s simulated DigiLocker fetch.
- `runDemo()` schedules timed transitions so the whole flow plays hands-free.
- A `scrollRef` auto-scrolls the chat to the newest message on every step change.

---

## Tech Stack

- **Next.js 16** (App Router, Turbopack) + React 19 + TypeScript
- **Tailwind CSS 4** — all styling via utility classes; custom `@keyframes` for waveform, typing dots, and sheet animations live in `src/app/globals.css`
- **Lucide React** — all icons (verified badges, document icons, status bar, etc.)

## Project Structure

```
src/
├── app/
│   ├── page.tsx          # renders <Prototype />
│   ├── layout.tsx        # metadata + fonts
│   └── globals.css       # Tailwind + custom animations
└── components/
    └── Prototype.tsx     # phone frame, chat UI, 4-step flow, DigiLocker sheet
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Production build (fully static — deploys to Vercel with zero config) |
| `npm run lint` | ESLint |

## Deploy

Auto-deploys via the [Vercel Git integration](https://vercel.com) on every push to `main`. No environment variables required.

> **Note:** `.npmrc` sets `force=true` because `@tailwindcss/oxide-wasm32-wasi` (a WASM fallback for environments where native binaries are blocked) is a wasm32-only package. On Vercel the native Oxide binding is used normally.

---

*Hackathon prototype — all scheme data, documents, and confirmations are simulated.*
