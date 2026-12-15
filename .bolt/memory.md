# Project memory

## Product intent & audience

- Website for «سرای آهنگ البرز» (Saraye Ahang Alborz), a professional, luxury addiction treatment & rehab camp in Alborz, Iran.
- Goals: trust, confidentiality, high conversion (consultation requests); audience is patients and families in crisis seeking a safe, hopeful, private facility.
- Persian-only content with a caring, medical/wellness tone; rebuilt from a former dark tech/software theme.

## Brand personality & voice

- Calming, healing, warm, trustworthy, hopeful (rebirth/new-beginning messaging).
- Confidentiality and dignity emphasized: «مشاوره محرمانه رایگان» CTA, anonymous testimonials with privacy notes, write-only form submissions.
- Persian numerals throughout.

## Visual design & UX direction

- Full RTL, Vazirmatn font, `dir="rtl"` at document level (now via Next.js root layout `<html>`).
- Palette: warm cream/white backgrounds, soft nature-inspired greens, deep teal accents; subtle glassmorphism cards; gentle "breathing" glow animations. Avoid dark/depressing colors and neon green.
- `motion` for gentle scroll-reveal/entrance animations; smooth-scroll nav. In Next.js, page is statically pre-rendered — content visible immediately, animations enhance on top; interactive sections are client components.
- Sections (all preserved): sticky glass navbar (logo + links + CTA, mobile menu), hero (Alborz mountainscape, trust badges: پذیرش ۲۴ ساعته / کادر پزشکی و روانشناسی / محیط امن و خصوصی, dual CTAs), about with layered photos + animated stats, 6 treatment programs, 6 facility cards, anonymous testimonials, FAQ accordion, confidential consultation form + Alborz contact/location, footer with quick links + emergency number.
- Components under `src/components/` (moved into App Router structure), icons via lucide-react with typed icon map.
- Persian SEO: title/description targeting «کمپ ترک اعتیاد سرای آهنگ البرز» plus related phrases (مرکز درمان اعتیاد کرج، سم‌زدایی پزشکی، کلینیک ترک اعتیاد البرز), OpenGraph/Twitter cards, Persian locale, RTL document structure.

## Decisions, constraints & rationale

- Migrated from Vite/React to **Next.js App Router**; all components/sections preserved unchanged in design.
- Supabase client made lazy/optional: must not throw when env vars are missing (a startup throw previously crashed the app to a blank screen). Form shows a friendly fallback error if the connection isn't configured.
- Supabase env via `NEXT_PUBLIC_SUPABASE_URL` / `NEXT_PUBLIC_SUPABASE_ANON_KEY` (platform-provided); keep references to secure storage and write-only client access so submissions can't be read back — confidentiality requirement.
- Tailwind v3 retained; Tailwind `content` globs updated for `app/` directory. Stack kept minimal per `.bolt/prompt` (React + Tailwind + lucide-react, `@/` alias; `motion` is the only added package).
- ESLint config package skipped (conflicts with ESLint 9; not needed to build). TypeScript and production build pass.
- Form input validated; warm success state after submission.

## Open questions & assumptions

- Phone numbers and exact Alborz address remain placeholders awaiting real client values.
- Hero/section imagery may need replacement with authentic facility photos.
- Testimonials assumed anonymous; real client stories not yet supplied.
- No admin/dashboard for reading submissions yet — retrieval method TBD.
- OG preview image is currently generic; may want a dedicated branded image later.