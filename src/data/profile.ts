import type { Profile } from "./types";

export const profile = {
  name: "Hardhik Bhatia",
  githubHandle: "Rossonerian",
  githubUrl: "https://github.com/Rossonerian",
  avatarUrl: "https://avatars.githubusercontent.com/u/106077117?v=4",
  role: "Software Engineer & AI Systems Builder",
  rotatingRoles: [
    "Full-Stack & AI Systems Builder",
    "Backend & Systems Engineer",
    "Multi-Agent Workflows & Product Engineering",
    "CSE Undergrad · Bengaluru",
  ],
  location: "Bengaluru, India",
  hometown: "Delhi",
  timezone: "Asia/Kolkata",
  education:
    "B.E. in Computer Science & Engineering (2nd Year), Sir M. Visvesvaraya Institute of Technology (Sir MVIT), Bengaluru",
  bio: "I build AI-native web and mobile products, multi-agent developer workflows, and fast full-stack systems with TypeScript, React, Python, and FastAPI—pairing engineering depth with sharp visual and product execution.",
  availability: "Open to software engineering internships & early-stage builds",
  contactNote:
    "Open to software engineering internships, early-stage product builds, and AI systems collaborations.",
  email: "hardhikbhatia0@gmail.com",
  linkedin: "https://www.linkedin.com/in/hardhik-bhatia-33594b395",
  x: null, // TODO(ADD): [ADD_X_URL_OR_REMOVE]
  resumeUrl: null, // TODO(ADD): [ADD_ACTUAL_PDF_IN_PUBLIC] /resume.pdf
} as const satisfies Profile;
