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

## 2026-12-08 — Impact bar, Carrefour case study, project proof (local only, not published)
- Home now has an ImpactBar (7+ years, 6 years SwiftUI/Combine/Concurrency, millions of users, +70% stability, −30% deployment times) right under the summary.
- Carrefour project page (/portfolio/app-carrefour-espana) is now a full case study: context, challenge, results (metric cards + recharts bar chart of the +70% / −30% improvements), modular MVVM/MVI architecture diagram (XCFramework + SPM), 5-step CI/CD pipeline (review → XCTest/Swift Testing + Firebase Test Lab → Fastlane/GitHub Actions → SonarQube → release), and an explicit proprietary-code note. Linked from the Carrefour experience card and the project card ("Ver caso de estudio").
- Ryanair Finder and MyMeds project pages now show their real architecture as a layered diagram plus verbatim code samples read from their public GitHub repos (Ryanair_lab: APIService.fetchStations, AppViewModel.search; MyMeds: MedModel, ContentView empty-state). No screenshots exist in either repo (only app icons), so no screenshots were added — that still needs real device screenshots from David.
- Deliberate: MyMeds persistence is described only as "local persistence". Its repo does use CoreData, but CoreData is not in David's confirmed stack, so it is not named on the site; David can confirm it if he wants it shown.
- MetricsChart renders only after mount (requestAnimationFrame) to avoid the recharts SSR 0-size warning and hydration mismatch.
- Verified: typecheck, lint (0 errors, 3 pre-existing <img> warnings) and production build pass (15 pages); local server checked for home, Carrefour case study, Ryanair Finder and MyMeds in Spanish SSR, English strings confirmed in the built bundle. Commit is local only — NOT pushed, no Vercel deploy.
- Files changed/added: src/data/projects.ts, src/data/experience.ts, src/lib/translations.ts, src/app/page.tsx, src/components/portfolio/ProjectCard.tsx, src/components/portfolio/ProjectDetail.tsx, src/components/portfolio/index.ts, src/components/resume/ExperienceCard.tsx; new src/components/portfolio/ImpactBar.tsx, ArchitectureDiagram.tsx, MetricsChart.tsx, CaseStudy.tsx.
