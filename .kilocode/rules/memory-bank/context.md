# Memory context

- Phone number removed from the public site and data source on 2026-10-15.
- Files updated: src/data/profile.ts, src/components/resume/ProfileHeader.tsx, src/components/contact/ContactSection.tsx, src/components/print/PrintContent.tsx, src/lib/pdf.ts
- Reason: User requested the phone number to be removed from the website's public UI and exports.

## 2026-12-08 — CV master rebuild + web content update
- Profile repositioned iOS-first: "Senior iOS & Mobile Developer". React Native removed everywhere (David does not control it); AI-platform integration claims and the whole "IA / LLM" skill category (Prompt Engineering, OpenAI/GPT, Gemini, Claude Code, Codex, OpenClaw) removed — no documented AI-tool workflow.
- Confirmed stack now shown: Swift 6, SwiftUI, UIKit, Combine, Swift Concurrency (6 years production each), XCFramework, Swift Package Manager, Fastlane, GitHub Actions, SonarQube, XCTest with Swift Testing, Firebase Test Lab, Firebase, Atlassian suite, CI/CD, CocoaPods. Carrefour metrics added: stability +70%, deployment times -30%. IMbox.me end date corrected to Sep 2021; Carrefour project duration corrected to Oct 2021–Present.
- Phone number deliberately NOT re-added to the site (per the 2026-10-15 removal); it stays only on the CV PDF.
- Repaired two files that were truncated in HEAD and broke `tsc`/`next build`: src/lib/pdf.ts (completed generateTextResume, added missing getResumeData used by /api/pdf/json) and src/components/print/PrintContent.tsx (closed the experience section, added Skills/Education/Certifications/Languages). Typecheck and production build now pass (15 pages).
- Files changed: src/data/profile.ts, src/data/experience.ts, src/data/skills.ts, src/data/projects.ts, src/config/site.config.ts, src/lib/pdf.ts, src/components/print/PrintContent.tsx.
