# Mahammad Hajili: Personal Portfolio

My personal portfolio website for **SITE 1101: Principles of Information Systems** (Project 4, Fall 2026) at ADA University. It's a static site written in plain HTML and CSS and hosted on GitHub Pages.

**Live site:** https://bymaqa.github.io/portfolio-mahammad/about.html

## Pages

| Page | File | Contents |
|------|------|----------|
| Home | `index.html` | Profile photo and short introduction |
| About | `about.html` | Interactive skill map, background, research on gaps between consecutive primes, Team 49 role, activities |
| Projects | `projects.html` | SITE 1101 Team 49 projects 1–3, with the team's work and my own part listed separately |

Every page shares the same navigation bar, and the footer links to this repository.

The About page has a rhythm-game-style skill map with three checkpoints. Visitors can open each one by mouse or keyboard, and a progress bar tracks how many they've explored. Without JavaScript, all three checkpoints are still shown as plain text.

## Structure

```
.
├── index.html        Home page
├── about.html        About page
├── projects.html     Projects page
├── css/
│   └── site.css      Shared styles for all pages
├── js/
│   └── about.js      Skill map behaviour on the About page
├── images/           Profile and project photos
└── README.md
```

## Running it locally

There's no build step. Either:

- open `index.html` in a browser, or
- in VS Code, right-click `index.html` and choose **Open with Live Server** (requires the Live Server extension).

## Projects shown

All three are Team 49 projects (Mahammad Hajili, Selin Rahimli, Retaj Said, Ali Alizada). The Projects page credits each member's work.

1. **Logic gates on a breadboard:** NOT, AND and OR gates, tested against their truth tables.
2. **Hour of Code:** an introductory cybersecurity lesson with a Microsoft MakeCode activity for 10 students of an olympiad mathematics tutoring group in Baku.
3. **Robotics:** a line-following robot that uses PD control.

## AI assistance

I built this site with help from Claude (claude.ai). The full chat is submitted separately as a markdown file, as the assignment requires.