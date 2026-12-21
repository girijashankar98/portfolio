# Girija Shankar Dwivedi: portfolio

Live: https://girija-portfolio-coral.vercel.app

Personal portfolio for a GenAI & LLM solution architect and engineering manager: nine case studies, an interactive architecture lab, an experience timeline and a downloadable resume.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS v4, Framer Motion. Fonts through `next/font`. Deployed on Vercel.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure

- `app/`: pages, metadata, OG image, sitemap, robots, printable `/resume`
- `components/`: sections, the architecture lab, counters, navigation
- `lib/data.ts`: all content (metrics, case studies, timeline)
- `lib/lab.ts`: the architecture diagrams as data
- `DESIGN.md`: colour, type and motion rules

## Content rules

Case studies are written from source code, not marketing copy. Each is labelled professional or personal, and each diagram says whether it is drawn from real code or is an illustrative pattern. Metrics are only the ones that can be backed up.
