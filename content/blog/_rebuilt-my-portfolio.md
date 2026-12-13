---
title: "I rebuilt my portfolio and cut its home page JavaScript by 73%"
date: 2026-12-14
summary: "My old site hid my projects behind a spinning carousel and a WebGL background. The new one is plain black and white, built around five projects and a blog, and its home page ships 73% less JavaScript of its own."
tags: [Build log]
cover: /blog/rebuilt-my-portfolio.webp
video: https://youtu.be/VIDEO_ID
videoLength: "0:45"
---

My old portfolio had a spinning project carousel, a WebGL background and colors I had stopped liking months ago. This week I replaced it with a plain black and white site built around five projects and a blog, and the home page now ships 73% less of its own JavaScript.

## Why I rebuilt it

I'm looking for my next role, and I share what I build on X. The old site made people work to find the projects: you had to spin a carousel, read icons that didn't say much, and get past a hero that talked about me instead of my work. I wanted something a recruiter can scan in ten seconds and a developer can click into.

I built it with Claude Code doing most of the typing. My job was deciding what goes on the page, in what order, and saying no a lot.

## What didn't work

The first direction was an aurora gradient with glass cards. It looked good as a mockup and wrong for the content, so it never got built.

Next came black and white with isometric illustrations. I wrote an image prompt for each project and generated them in Nano Banana. The first batch all came out as the same scene with a different label. I rewrote every prompt around one real object from that project, like a balance scale for SuperSave, my grocery price app, and a tool pegboard for Seiton, my project manager. They came out great. Then, on review, I cut the project images anyway. Five clear cards under one hero image read faster than five pictures competing for attention.

One small, embarrassing one: a duplicate import slipped into a commit and broke the preview build. My check searched the build log for errors and matched the wrong line, so it said everything was fine. Now I check the build's exit code, not its output.

## What worked

- One hero image, then a single row of the tools I actually build with. The logos sit at half opacity and light up on hover.
- Five projects in a 3 + 2 layout: wraithd, SuperSave, Bagheera, Agent Fleet and Seiton.
- A Markdown blog with RSS and room for demo videos. You're reading it.
- No carousel and no WebGL library.

Dropping the carousel and the WebGL library took the home page's own JavaScript from 31.7 kB to 8.4 kB. The whole change removed 337 more lines of code than it added.

## What I'd do differently

Start from the content, not the look. Once I knew which five projects to show and in what order, the design almost picked itself.

## What's next

Two posts a week from here: a build log on Mondays and one deeper lesson on Thursdays.

Repo: https://github.com/shaharishay14/ShaharIshay · Live: https://shahar-ishay.vercel.app
