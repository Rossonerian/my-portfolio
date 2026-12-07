As a second-year Computer Science & Engineering student in Bengaluru, my machine has to switch gears constantly—between coursework, late-night hackathon prototypes, Python and FastAPI backends, React and TypeScript frontends, and Android builds in Kotlin. Over time, I settled on **Arch Linux** paired with **Zed** and **Ghostty** as my daily driver.

The appeal isn't aesthetics or tweaking dotfiles for its own sake. It's predictability: knowing exactly what is installed, why it is running, and how to fix it when something breaks ten minutes before a demo.

## Why Arch Works for Daily Building

There is a persistent myth that Arch Linux requires constant babysitting. In practice, if you keep your package list intentional and read update notes before running `pacman -Syu`, it stays remarkably stable.

What you gain in return is immediate access to current toolchains:

- **Up-to-date runtimes:** Python, Node.js, Bun, Rust, and container tools are current without juggling third-party PPAs or stale distribution packages.
- **Minimal background overhead:** No mystery daemons eating RAM while you're running local inference with Ollama or compiling a project.
- **Documentation that actually teaches you:** The Arch Wiki remains one of the best technical references available—even when debugging networking or systemd services on other Linux distributions.

## The Core Loop: Ghostty + Zed

My day-to-day workflow lives almost entirely inside two tools: **Ghostty** and **Zed**.

### Ghostty

Ghostty is fast, GPU-accelerated, and gets out of the way. When you spend hours running dev servers, tailing FastAPI logs, managing Git branches, and running coding agent sessions in the terminal, input latency and clean font rendering matter more than flashy chrome. A minimal config with crisp monospace typography and sensible keybindings is all I need.

### Zed

Zed hits the sweet spot between speed and modern IDE ergonomics. Opening a TypeScript or Python workspace feels instantaneous, LSP diagnostics show up without bogging down the UI, and the interface stays calm—no cluttered sidebars fighting for screen space on a laptop display.

## Keeping Student & Hackathon Projects Clean

Hackathons and college projects are where environments usually rot—global packages everywhere, conflicting Python versions, and mystery scripts that only run on one machine. A few habits keep things clean:

1. **Isolate every Python project:** Never install project dependencies into the system Python. Virtual environments (`venv` or `uv`) per project prevent Arch system updates from colliding with FastAPI or scraping dependencies.
2. **Use Bun for JS/TS tooling:** Fast installs and script execution make spinning up Vite, React, and Tailwind projects painless, especially on tight hackathon clocks.
3. **Keep dotfiles simple:** Version-control only the configs you actually maintain. Complexity you don't understand becomes friction when you need to set up a fresh environment.

## Trade-offs Worth Acknowledging

Running Arch Linux isn't free of trade-offs. Certain creative tools—like Adobe Premiere Pro—don't run natively on Linux, and occasionally a peripheral or campus Wi-Fi quirk takes an extra fifteen minutes of configuration. Knowing when to keep a separate environment or dual-boot for specific media work keeps you pragmatic rather than dogmatic.

## Final Note

The best development environment is the one that disappears while you're building. Arch Linux, Zed, and Ghostty give me a fast, quiet baseline—whether I'm debugging a FastAPI endpoint, writing Jetpack Compose layouts, or shipping a web app.
