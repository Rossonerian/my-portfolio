import type { Profile } from "./types";

export const profile = {
  name: "Hardhik Bhatia",
  githubHandle: "Rossonerian",
  githubUrl: "https://github.com/Rossonerian",
  avatarUrl: "https://avatars.githubusercontent.com/u/106077117?v=4",
  role: "Software Engineer · AI Systems · Developer Tools",
  location: "Bengaluru, India",
  hometown: "Delhi",
  timezone: "Asia/Kolkata",
  education:
    "B.E. in Computer Science & Engineering, Sir M. Visvesvaraya Institute of Technology (Sir MVIT), Bengaluru",
  bio: "I build AI systems, developer tools, and software products — from intelligent workflows and backend infrastructure to native desktop and mobile applications.",
  about: [
    "I focus on systems where reliability, low overhead, and clear user ergonomics matter equally: multi-agent developer tooling in Rust, local-first macOS utilities in Swift, privacy-first Android apps in Kotlin, and full-stack TypeScript and FastAPI backends.",
    "Currently pursuing a B.E. in Computer Science & Engineering in Bengaluru, I prefer shipping verifiable software with clean boundaries—separating deterministic rules from model inference and keeping user interfaces quiet and fast.",
  ],
  availability: "Open to software engineering internships & early-stage builds",
  contactNote:
    "Open to software engineering internships, early-stage product builds, and AI systems collaborations.",
  email: "hardhikbhatia0@gmail.com",
  linkedin: "https://www.linkedin.com/in/hardhik-bhatia-33594b395",
  x: null,
  resumeUrl: null,
} as const satisfies Profile;
