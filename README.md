# Digital Forensics & Incident Response (DFIR) e-Portfolio

Individual e-Portfolio for **Muhammad Adam Haris bin Jusoh** (UniSZA — CSA30203 Special Topics in Computer Network Security), built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

## Quick Editing Guide

All editable content lives under `src/data/`:

- `src/data/profile.ts` — Name, UniSZA academic details, links (GitHub, LinkedIn, Email), skills, awards, and CV path.
- `src/data/projects.ts` — Featured projects, achievements, tech stacks, and screenshot paths (`public/projects/`).
- `src/data/portfolio.ts` — CSA30203 Sections A–H content, career pathways, competency gap matrix, development plan, reflection, evidence, and references.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Automatic GitHub Pages Deployment

This repo includes `.github/workflows/deploy.yml`, which automatically builds the static Next.js export (`out/`) and deploys to **GitHub Pages** on every push to `main` (works automatically for both `Adamjusoh.github.io` and subpath project repositories).
