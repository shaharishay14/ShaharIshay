# Shahar Ishay - Portfolio

Personal portfolio website showcasing projects and contact information.

## Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Motion for the contact dialog
- Resend (for contact form emails)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file with:
```
NEXT_PUBLIC_MODE_URL=your_admin_secret
RESEND_API_KEY=your_resend_api_key
```

   Optional: `NEXT_PUBLIC_SITE_URL=https://your-domain` so RSS and social cards use the real address.

3. Run development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000)

## Admin Mode

Access admin features to add/edit projects:
- Visit: `/?mode=YOUR_SECRET_HERE`

## Deploy to Vercel

1. Push code to GitHub
2. Import repository in Vercel
3. Add environment variables
4. Deploy

## Features

- Black and white portfolio: hero with an isometric line drawing (`public/hero.webp`), "Selected work" cards, a "More projects" list, the latest posts and an "Open to roles" block
- Projects come from `data/projects.ts`. Set `featured` (1, 2, 3…) to show a project as a card in that order; the rest go in "More projects". Cards use `kind`, `summary` and `tags`
- Card illustrations: put an image (PNG, JPG or WebP) in `public/illustrations/` and set `illustration: "illustrations/<name>.webp"` on the project. Until then the card shows the project name on a grey panel. Prompts for the set are in the project notes (Nano Banana)
- CV: put your PDF at `public/cv.pdf` and the "Download CV" buttons appear in the header and the "Open to roles" block
- Contact form (dialog) with email notifications
- Blog at `/blog` with demo videos, plus an RSS feed at `/rss.xml`
- Admin mode for project management

## Writing a blog post

Add `content/blog/<slug>.md`; the file name becomes the URL (`/blog/<slug>`). Start the file name with `_` to keep it as a hidden draft.

```md
---
title: My post title
date: 2026-10-18
summary: One line shown on the cards and under the title.
tags: [Deep dive, agent-kit]
cover: /blog/my-post.png        # optional, image under public/
video: https://youtu.be/VIDEO_ID # optional: YouTube, Loom share link, or a file like /videos/demo.mp4
videoLength: "2:14"             # optional, shown on the card
---

Post body in Markdown. Tables, code blocks and images are styled.
```

Posts are listed newest first and built at deploy time.

## Components

- `components/SiteHeader.tsx`, `components/SiteFooter.tsx`: shared header and footer
- `components/ProjectCard.tsx`, `components/PostCard.tsx`: home page cards
- `components/AdminBar.tsx`: admin controls (add, edit, delete projects)
