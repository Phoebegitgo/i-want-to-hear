# HearingLossGPT — Pitch Deck

A polished, self-contained HTML pitch deck for **HearingLossGPT** (repo/brand
name: *i-want-to-hear*) — an educational (explicitly **not** diagnostic) AI
chatbot that gives trustworthy, multilingual information about hearing loss,
cochlear implants, hearing aids, treatments and rehabilitation.

## How to view

Open `pitch/index.html` in any modern browser — just double-click the file. It is
a single, fully self-contained file with no external dependencies (inline CSS,
vanilla JavaScript, inline SVG, system fonts), so it works completely offline.

Navigate the deck with:

- **← / →** arrow keys, or **Space** — previous / next slide
- **Home / End** — jump to the first / last slide
- The on-screen **‹ / ›** buttons in the bottom bar
- A live slide counter and progress bar track your position

## What's inside (~13 slides)

Title · The problem · **Chronic Otitis Media progression (animated)** · The
solution · Product demo · How it works (RAG) · Safe & compliant · Who it's for ·
Multilingual localization · Performance & traction · Business model & roadmap ·
Team · Closing / the ask.

### The COM animation slide

A dedicated slide animates an inline-SVG cross-section of the ear through the five
stages of Chronic Otitis Media — a leading, often preventable cause of hearing
loss — from a healthy ear through acute infection, effusion, chronic perforation,
and complications. The middle-ear cavity fills with fluid, the eardrum bulges then
perforates, the ossicles erode, a cholesteatoma appears, and a hearing-level meter
drops from Normal toward Severe. It loops automatically, has **Replay** and
**Pause/Play** controls, and a clickable stage timeline. It respects
`prefers-reduced-motion` (auto-play is disabled and the buttons step through
stages manually). The slide carries a disclaimer that it is an educational
illustration, not medical advice.

## Notes

- All traction figures (users, conversations, satisfaction, response times, etc.)
  are labelled as **projected / pilot targets**, not audited results.
- This deck was generated from the repo's `Brainstorming` concept doc.
