# Changelog — Integration Health Check

All notable changes to this project are documented here.

## [1.0.0] — 2026-04-18

### Baseline — Current Production State

This is the first formally versioned release, capturing the live app at https://tools.summitforgelabs.com as-is before branding polish begins.

#### Features
- Single-page automation stack health analyzer
- Tag-based tool input with quick-add chips (Zapier, Make, HubSpot, Airtable, Salesforce, Prismatic, n8n, Google Sheets, Manual Processes)
- Optional context field for custom workflow description
- AI-powered analysis via Anthropic Claude returning:
  - Fragility score (0–100)
  - Label: Resilient / At Risk / House of Cards
  - 3–5 key risks specific to tools provided
  - 3–5 migration path recommendations
- Results section with smooth scroll
- Sticky header with SFL branding
- Minimal footer with attribution
- Dark theme (zinc-950 base)

#### Tech Stack
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Anthropic SDK (claude-opus-4-5)
- Deployed on Vercel (tools.summitforgelabs.com)

#### Known Gaps at v1.0.0
- No SFL Cog logo/icon
- Hero background image is generic (hero-bg.png)
- No house of cards brand imagery in header
- Footer has no legal disclaimer or company info
- No favicon (uses Next.js default)
- Brand colors not fully aligned with SFL black/silver/copper palette

---

## [1.1.0] — 2026-04-18

### Brand Polish — Applied
- Added SFL Cog (`sfl-cog.png`) as favicon in `layout.tsx`
- Added SFL Cog as fixed full-page watermark (4% opacity, behind all content)
- Added SFL Cog to header, replacing generic lightning bolt icon
- Added SFL House of Cards (`sfl-house-of-cards.png`) as full-width hero banner image
- Changed Analyze Stack button from zinc/white to copper/amber (`bg-amber-700`)
- Replaced generic footer with full branded footer:
  - SFL Cog icon
  - Company name + tagline
  - Calgary, Alberta, Canada · summitforgelabs.com · townclaw@summitforgelabs.com
  - Legal disclaimer (human-written, plain language, <80 words)
- Git: `fd49bd2`
