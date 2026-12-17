# Usability Test Plan — Portfolio Redesign V2

## 1. Objectives & Research Questions

Evaluate whether a recruiter, engineering manager, founder, or technical collaborator understands Hardhik Bhatia's engineering identity, flagship systems, and proof of work within the first 30 seconds.

1. **First-30-Second Comprehension:** Can a first-time visitor accurately state Hardhik's focus areas (AI systems, developer tools, full-stack backends, native macOS/Android) and location without scrolling past the hero + top of Selected Work?
2. **Evidence & Case Study Discovery:** Can visitors quickly distinguish open-source work (`Agent Office`, `PaisaProof`, `GlassMail`) from proprietary work (`Pearl`, `Karmi`) and locate architecture/decision details?
3. **Navigation & Filtering Efficiency:** Do visitors move smoothly between Home, `/projects` technology filters, `/projects/:slug`, and `/contact` without confusion?
4. **Accessibility & Device Parity:** Can keyboard-only and mobile (`375px`) users navigate menus, copy email addresses, toggle themes, and open the command palette (`⌘K`/`Ctrl+K`) without friction?

## 2. Methodology & Participants

- **Format:** Moderated remote or in-person 15-minute sessions using think-aloud protocol on both desktop (`1440px`) and mobile (`375px`), plus unmoderated keyboard/accessibility pass.
- **Participants (5–8 total):**
  - 2–3 technical recruiters or engineering managers (evaluating candidate signal in < 60s).
  - 2–3 software engineers / startup founders (inspecting architecture, decisions, and GitHub links).
- **Screening:** No prior familiarity with Hardhik's portfolio.

## 3. Task Scenarios

| # | Scenario | Success Criteria | Target Time |
|---|---|---|---|
| T1 | **30-Second Impression:** Open `/` and stop after 30 seconds. Describe who Hardhik is, what he builds, and which project looks strongest to inspect first. | Accurately names AI systems/dev tools/full-stack/native focus + selects one of the 5 Selected Work projects. | <= 30s |
| T2 | **Inspect Open-Source Architecture:** Open the `Agent Office` case study and find its system flow, key engineering decisions, and install command. | Locates Architecture steps, Decisions accordion, and Quickstart command without back-tracking. | <= 45s |
| T3 | **Proprietary Boundary Clarity:** Open `Pearl` or `Karmi` and explain why no source repository link is shown. | Reads `Proprietary` indicator and `RedactedNotice` clearly without assuming a broken link. | <= 25s |
| T4 | **Technology Filter & Recovery:** Go to `/projects`, filter by `Rust` or `Kotlin`, then clear the filter to view all projects again. | Filters cleanly, observes live project count update, and resets to full list. | <= 30s |
| T5 | **Contact & Keyboard Access:** Copy Hardhik's email address using keyboard navigation (`Tab` / `Enter` or `⌘K` -> `Copy email`) and toggle Dark/Light mode (`T` or header toggle). | Copies email with visible/screen-reader confirmation and toggles theme smoothly. | <= 30s |

## 4. Metrics

- **Task Completion Rate:** Target `>= 90%` unassisted across T1–T5.
- **Time on Task:** Meets target times above (especially T1 `<= 30s`).
- **Error / Misclick Rate:** Zero broken links, zero confusion between proprietary redaction and missing content.
- **SEQ (Single Ease Question, 1–7)** after each task + **SUS** overall score (`>= 80`).

## 5. Facilitation Guide

- **Intro:** *"We're testing the site, not you. Think aloud as you browse, and let me know whenever anything feels unclear or unexpected."*
- **Probes:** *"What did you expect to happen when you clicked that?"* / *"Based on what you've seen so far, what kind of engineering roles does he fit best?"*
- **Debrief:** Ask what single detail increased trust most and what felt missing or redundant.

## 6. Pilot Test Checklist

- [ ] Verify production build (`bun run build && bun run preview`) serves cleanly with zero console errors.
- [ ] Run `bun run audit` prior to participant sessions to confirm WCAG 2.2 AA and responsive layouts (`375px`, `768px`, `1440px`).
- [ ] Test screen recording + audio capture and reset browser `localStorage` (`theme`) before each session.
