# Kmaal Moters — Dealership Website

Official business-presence website for **Kmaal Moters**, a new and used car dealership located at **Jinah Chowk, Circular Road, Daska, District Sialkot, Punjab, Pakistan**.

> *"We deal in all types of new & used cars. Truth Is Our Worth."*

## Tech Stack
- **Framework:** React 19 + TypeScript + Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Icons & Motion:** `lucide-react`, `motion`
- **Deployment:** Vercel (`vercel.json` configured for static Vite SPA output)

## Pages & Features
- **Home:** Hero with showroom exterior & KM Monogram, particulars ledger strip, Fresh on the Lot listings, Truth Is Our Worth statement, leadership ledger teaser, numbered services index, showroom gallery (images & walkthrough videos), and interactive location map.
- **Our Cars:** Showroom vehicle listings with detailed specification modal and direct WhatsApp/Call actions.
- **Gallery:** Showroom photography and walkthrough videos (`mp4`) with lightbox modal.
- **Services:** Buy, sell/consignment, car exchange, physical inspection, and documentation/biometric transfer guidance.
- **About Us:** Dealership story, Particulars of the Business ledger, downloadable profile, and work principles.
- **Contact Us:** Direct WhatsApp links to **Ali Hassan** (`0300-0401681`) and **Muhammad Safdar** (`0300-7747102`), facility schedule, and a WhatsApp-connected inquiry form.

## Local Development
```bash
npm install
npm run dev
```

## Production Build & Type Check
```bash
npm run lint
npm run build
```

## Updating Inventory & Media
- Vehicle listings, gallery items, videos, and showroom details live in `src/data/showroomData.ts`.
- Static images, logos, and videos are served from `public/assets/`.
- SEO metadata and Open Graph tags are configured in `index.html`, `public/robots.txt`, `public/sitemap.xml`, and `public/llms.txt`.
