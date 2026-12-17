# CONTEXT.md — Developer Profile & Content Source of Truth

## 1. Identity & Positioning

- **Name:** Hardhik Bhatia
- **GitHub Handle:** `Rossonerian` (`https://github.com/Rossonerian`)
- **Primary Positioning:** `Software Engineer · AI Systems · Developer Tools`
- **Location:** Bengaluru, India (Hometown: Delhi)
- **Education:** B.E. in Computer Science & Engineering (2nd Year), Sir M. Visvesvaraya Institute of Technology (Sir MVIT), Bengaluru
- **Introduction:** "I build AI systems, developer tools, and software products — from intelligent workflows and backend infrastructure to native desktop and mobile applications."
- **Verified Links:**
  - Email: `hardhikbhatia0@gmail.com`
  - GitHub: `https://github.com/Rossonerian`
  - LinkedIn: `https://www.linkedin.com/in/hardhik-bhatia-33594b395`

## 2. Target Audience & 30-Second Takeaway

- **Audience:** Recruiters, engineering managers, startup founders, and technical collaborators.
- **Takeaway:** Ships real AI systems, developer infrastructure, full-stack web backends, and native macOS/Android applications with disciplined engineering practices and clear storytelling.

## 3. Selected Work (Authoritative Order in `src/data/projects.ts`)

1. **Agent Office (`office_mode`)** (`slug: agent-office`, `visibility: public`, `status: active`)
   - Native Rust desktop app (`office-desktop` via egui/eframe) and terminal TUI for monitoring and steering AI coding agents (Claude Code, Antigravity, OpenCode, Codex, Ollama). Distributed via Homebrew (`brew install Rossonerian/tap/office_mode`).
   - Repo: `https://github.com/Rossonerian/agent-office`
2. **Pearl** (`slug: pearl`, `visibility: proprietary`, `status: active`)
   - Private, local-first native macOS personal AI assistant built in compiled Swift (AppKit, CoreAudio, EventKit, SQLite) with a floating notch pill HUD, push-to-talk voice, local memory, and MCP tool integration.
   - Repo is private (`github: null` withheld).
3. **Karmi** (`slug: karmi`, `visibility: proprietary`, `status: active`)
   - Daily AI assistant and multi-model orchestration platform (`https://ai.karmi.app`), combining a FastAPI/Python backend, PostgreSQL persistence, and cross-platform web/mobile delivery.
   - High-level public summary only (`github: null` withheld).
4. **PaisaProof** (`slug: paisaproof`, `visibility: public`, `status: shipped`)
   - Indian retail investor literacy and deterministic financial claim verification platform (`https://paisaproof.vercel.app`) separating verbatim LLM extraction from deterministic NSE/BSE scoring and EN/Hinglish guardrails.
   - Repo: `https://github.com/Rossonerian/AADHA_PS`
5. **GlassMail** (`slug: glassmail`, `visibility: public`, `status: active`)
   - Local-first Android Gmail client written in Kotlin with IMAP over TLS + IDLE push, Android Keystore credential isolation, Room caching, and a restricted HTML WebView stripping tracking pixels.
   - Repo: `https://github.com/Rossonerian/GlassMail`

## 4. Secondary & Excluded Entries

- **Secondary Public/Proprietary Builds:** `lclock` (`Rossonerian/Lclock`), `hydropulse` (`Rossonerian/hydropulse`), `verity` (`Rossonerian/BET_Catcher`), `axiom` (`https://axiom4.online`, `proprietary`).
- **Excluded Private Entry:** `rosso-stack` (`visibility: private`) — excluded from public listings, search, and sitemap.

## 5. Technical Focus (Grouped, No Percentages)

- **AI Systems & Orchestration:** Model Context Protocol (MCP), Multi-Agent Workflows, OpenRouter, Ollama, AWS Bedrock, Guardrail & Extraction Pipelines
- **Backend & Infrastructure:** Python, FastAPI, Rust, PostgreSQL, SQLite, Supabase, Git, Arch Linux, Vercel
- **Frontend & Web:** TypeScript, React, Next.js, Tailwind CSS, Vite, Radix UI
- **Native Desktop & Mobile:** Swift, AppKit, Kotlin, Jetpack Compose, egui / eframe, React Native (Expo)

## 6. Technical Writing

- `src/data/blogs.ts` publishes only entries with `draft: false`. Existing seed drafts remain excluded from public views until explicitly reviewed and published.
