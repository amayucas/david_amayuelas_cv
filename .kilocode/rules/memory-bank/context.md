# Memory context

## 2027-01-02 — Technical and on-page SEO
- Audited and completed SEO for the bilingual CV site: unique ES/EN titles and descriptions, absolute canonicals, hreflang with x-default, Open Graph/Twitter cards, sitemap without noindex print URLs, robots.txt, and JSON-LD.
- Homepage structured data now includes WebSite, ProfilePage and Person with sameAs LinkedIn, GitHub and X. Inner pages add BreadcrumbList; project pages add CreativeWork or SoftwareSourceCode.
- Portfolio and `/ia` use a single h1. Project images have descriptive alt text. Profile photo and content images use next/image. Intro letters stay visible for LCP while the same animation still plays. Print pages remain noindex. Added a bilingual 404 page.
- Google Search Console verification still needs a token from David; none was invented.

## 2027-01-01 — LinkedIn certifications and MCP server guide
- Added 5 certifications that were on LinkedIn and missing from the site: Microsoft Applied Skills Copilot Studio agent, Gestión de proyectos con Microsoft 365, Samsung Dev Challenge, and two LinkedIn Learning AI-for-nonprofits courses.
- Microsoft `/ia` group now lists Copilot Studio Applied Skills next to GitHub Copilot Proficient. The two nonprofit AI courses sit in a LinkedIn Learning group on `/ia`.
- Added the public MCP server guide (`guia-servidor-mcp`) as an AI portfolio project with ES/EN detail pages, homepage card next to Agents from Scratch, OG image, and a fourth line in the CV projects block when it still fits on 2 pages.

## 2027-01-01 — 4 new AI credentials from 31 Dec 2026
- Added 4 verified credentials: Getting Started With Grok Build (Grok University now 4) and 3 Claude Academy badges (Anthropic now 24): AI Fluency for small businesses, AI Fluency for students, and Building effective human-agent teams (beta).
- Issuer cards, `/ia` notes and print certification groups now show Grok University 4 and Claude Academy 24 in Spanish and English.
- Both 2-page CV PDFs regenerated. PDF title remains `David Amayuelas Díaz CV`.

## 2026-12-30 — 13 new AI credentials + homepage intro
- Added 13 verified credentials: 3 SpaceXSI / Grok University (Accredible), 4 Claude Academy badges (Anthropic now 21) and 6 OpenAI Academy badges from 23 Dec 2026 (OpenAI now 17).
- New Grok University issuer card and logo on `/`, `/en`, `/ia` and `/en/ia`. English issuer cards keep linking to `/en/ia#…`.
- Print view and both 2-page CV PDFs now mention OpenAI 17, Claude 21 and Grok University 3 credentials. PDF title remains `David Amayuelas Díaz CV`.
- Homepage (`/` and `/en`) plays a once-per-tab intro: “David Amayuelas” letter reveal, bouncing accent dot, fade-out. Skippable by click or key, skipped for `prefers-reduced-motion` and `/print`, theme-aware before first paint.

## 2026-12-30 — Second review website updates
- Homepage and CV summaries now mention Carrefour backlog/user stories, stability from 50% to around 99%, GA4, and availability for Forward Deployed Engineer, Senior Mobile Developer, Tech Product Owner, iOS Developer and Android Developer roles in Madrid or remote from Spain. Headline unchanged.
- Carrefour bullets lead with stability, then product work, and add backlog management and user stories with UX/QA right after the Tech Product Owner line. IMbox and Be Real Talent bullets no longer repeat the role description.
- Skills include a Producto/Product category: GA4, KPIs, discovery, backlog management, user stories.
- Homepage featured projects are Mi Carrefour, Agents from Scratch, the internal HR app and IMbox.me, with a link to the full portfolio. Agents homepage card uses the CPU icon. `/portfolio` has an IA/AI filter. Every project page ends with contact and meeting CTAs.
- English AI certification cards link to `/en/ia#…`. `/en` SSR HTML uses `lang="en"`. Homepage JSON-LD includes Person/ProfilePage and sameAs LinkedIn/GitHub. Meta descriptions mention product, applied AI and measurable results.
- Contact API escapes HTML, returns an error if `RESEND_API_KEY` or `CONTACT_EMAIL` is missing, and no longer falls back to `contact@portfolio.com`.
- Both CV PDFs regenerated at 2 pages. Page 2 starts with Agents from Scratch, Ryanair Finder and MyMeds, then certifications and languages. PDF title metadata is `David Amayuelas Díaz CV`.

## 2026-12-28 — Carrefour wording polish to match LinkedIn
- Carrefour product and stability copy now follows the approved LinkedIn wording in Spanish and English: “toma de requisitos y necesidades de negocio”, “nuevas funcionalidades”, and GA4 adoption/retention tracking folded into the product description.
- Case-study challenge is again only about shipping, stability and deployment times. Adoption/retention metrics sit with the product-work description.
- Stability chart labels are “Estabilidad antes” / “Estabilidad ahora” and “Stability before” / “Stability now”, with wrapping ticks so they fit on mobile.
- Both CV PDFs regenerated at 2 pages with the polished wording.

## 2026-12-28 — Stability ~99%, Carrefour product work, IMbox October 2021
- App stability now starts at 50% and is around 99%, with a redesign and new features that did not exist before. Headline stat is "~99%". The old 70% improvement and >95% / above 95% claims are removed from the site, print view, case study and both CV PDFs.
- Case-study chart now plots before (50%) and after (~99%) stability instead of improvement percentages. Deployment-time −30% stays as a separate metric card.
- Carrefour Tech Product Owner line now includes KPI management, understanding business needs and taking on requirements. Added a GA4 adoption/retention line and GA4 on Carrefour skills/tags. No backlog ownership or numeric adoption/retention results.
- IMbox.me end date is October 2021, matching the October 2021 Carrefour start.
- Both CV PDFs regenerated at 2 pages with these facts.

## 2026-12-28 — Positioning, English URLs, agents case study
- Public title is now "Senior Mobile Developer (iOS/Android) · Producto e IA aplicada" / "Senior Mobile Developer (iOS/Android) · Product & Applied AI" in hero, footer, metadata, print, OG images and both CV PDFs. The Carrefour job title stays "Mobile Developer — iOS y Android".
- Hero bullet no longer uses the Forward Deployed Engineer title; it describes end-to-end product delivery, discovery, SDK/API integration and shipping.
- Carrefour experience now includes acting Tech Product Owner work on Mi Carrefour and the internal HR app built from scratch for 50,000 employees. Stability metric left unchanged.
- Added portfolio case study `/portfolio/agents-from-scratch` from the public GitHub repo. No hosted demo. `/ia` personal-agents card points to that case study.
- Hero includes the existing Cal.com link next to Ver CV. Availability copy is unified as "Abierto a oportunidades" / "Open to opportunities".
- MyMeds project page names Core Data. Impact stat is "6 años / SwiftUI · Combine"; Swift Concurrency no longer claims 6 years.
- `/print` groups certifications like the PDFs and omits PADI/RPAS.
- Project pages have their own OG/Twitter images and titles.
- English is indexable under `/en` with hreflang, sitemap alternates, and a language toggle that navigates between locale URLs. Spanish URLs stay the same.
- MyMeds icon reduced from 1024×1024 / ~1.4 MB to 128×128 / ~21 KB.
- CV PDFs regenerated at 2 pages with the new headline and Carrefour bullets.

## 2026-12-27 — Approved CV site improvements
- Hero summary replaced with the approved shorter ES/EN intro. The AI exploration disclaimer now lives only in the AI section (/ and /ia), not in the intro, skills note, print summary, or homepage meta description.
- Home order is now intro → stats → experience → merged projects → divulgación → IA → skills. Navigation matches. Apps and featured projects were merged without dropping HR, transport, IMbox, IoT or Be Real Talent; Carrefour stays first.
- Portfolio cards use real assets: Carrefour/Be Real Talent logos, Ryanair and MyMeds app icons from their GitHub repos, and an IoT Fritzing diagram from the IoT repo. No real app screenshots were available (Ryanair README screenshot URL returns 404).
- CV buttons download `/cv/David_Amayuelas_Diaz_CV_ES.pdf` or `_EN.pdf` (2 pages). `/print` remains a clean print view without site chrome. PDF drops PADI/RPAS and groups professional certifications.
- Mobile menu is an opaque full-page overlay. Copy, dates, leftover English strings, donation links and the self-referential Portfolio/globe links were cleaned up.
- SEO: per-page titles and canonicals, shorter meta description, robots.txt, sitemap.xml, 1200×630 OG image, large Twitter card.
- PDF polish: experience lines show role · company with dates on the right; each certification group stays on one page. Both CVs remain 2 pages.
- Verified with typecheck, lint (img warnings only), production build, desktop/mobile checks in ES/EN, and PDF render.

- Phone number removed from the public site and data source on 2026-10-15.
- Files updated: src/data/profile.ts, src/components/resume/ProfileHeader.tsx, src/components/contact/ContactSection.tsx, src/components/print/PrintContent.tsx, src/lib/pdf.ts
- Reason: User requested the phone number to be removed from the website's public UI and exports.

## 2026-12-08 — CV master rebuild + web content update
- Profile repositioned iOS-first: "Senior iOS & Mobile Developer". React Native removed everywhere (David does not control it); AI-platform integration claims and the whole "IA / LLM" skill category (Prompt Engineering, OpenAI/GPT, Gemini, Claude Code, Codex, OpenClaw) removed — no documented AI-tool workflow.
- Confirmed stack now shown: Swift 6, SwiftUI, UIKit, Combine, Swift Concurrency (6 years production each), XCFramework, Swift Package Manager, Fastlane, GitHub Actions, SonarQube, XCTest with Swift Testing, Firebase Test Lab, Firebase, Atlassian suite, CI/CD, CocoaPods. Carrefour metrics added: stability +70%, deployment times -30%. IMbox.me end date corrected to Sep 2021; Carrefour project duration corrected to Oct 2021–Present.
- Phone number deliberately NOT re-added to the site (per the 2026-10-15 removal); it stays only on the CV PDF.
- Repaired two files that were truncated in HEAD and broke `tsc`/`next build`: src/lib/pdf.ts (completed generateTextResume, added missing getResumeData used by /api/pdf/json) and src/components/print/PrintContent.tsx (closed the experience section, added Skills/Education/Certifications/Languages). Typecheck and production build now pass (15 pages).
- Files changed: src/data/profile.ts, src/data/experience.ts, src/data/skills.ts, src/data/projects.ts, src/config/site.config.ts, src/lib/pdf.ts, src/components/print/PrintContent.tsx.

## 2026-12-08 — Stability above 95% + AI skills section (local only, not published)
- Stability wording fixed everywhere so improvement and current level are never confused: Mi Carrefour stability improved by 70% and the current level is above 95%. Impact bar now shows ">95% / estabilidad actual de la app" (was "+70%"); Carrefour case-study metric card is now ">95% / Estabilidad actual de la app" with detail "tras una mejora del 70%"; the recharts chart now plots the two improvements (+70% stability, −30% deployment) with its own labels (`casestudy.stabilityImprovement`, `casestudy.deployImprovement`) instead of reusing the metric card; experience and project highlights say "mejorada en un 70% hasta superar el 95%". No starting figure invented.
- New AI skills category "IA (proyectos propios)" / "AI (personal projects)" in src/data/skills.ts: LLMs, AI agents, RAG, AI-powered home automation, level 65, no years of experience on purpose. Framed in the Skills section with a note (ES/EN, `skills.aiNote`) as personal exploration and side projects — trying the latest LLMs, agents and AI tools, with RAG and home automation — explicitly not professional AI/ML experience in mobile apps nor work at Carrefour. No tool names (the old Prompt Engineering / OpenAI / Gemini / Claude Code / Codex / OpenClaw list was not restored) and no invented project names. The category name self-frames in the print view and text CV export too.
- CV master regenerated from .src/index.html with the same two changes: profile and Carrefour bullet now say stability improved by 70% to above 95%; Core Skills ends with "AI (personal projects): LLMs, AI agents, RAG, AI-powered home automation". Still 2 pages A4, ATS single column; render gate passed (first render failed 14px overflow on page 1, fixed by trimming h2 top margin 5→4.4mm and skills line spacing 1.6→1.1mm); validate_pdf.sh passes and both page images were read.
- Deliberate: MyMeds persistence is still described only as "local persistence". Its repo does use CoreData, but CoreData is not in David's confirmed stack, so it is not named; David can confirm it if he wants it shown.
- Verified: typecheck, lint (0 errors, 3 pre-existing <img> warnings) and production build pass (15 pages); local server checked for home (impact bar >95%, AI section), Carrefour case study (>95%, chart labels) and /api/pdf/text in ES, English strings confirmed in the built bundle. Commit is local only — NOT pushed, no Vercel deploy.
- Files changed: src/data/experience.ts, src/data/projects.ts, src/lib/translations.ts, src/components/portfolio/CaseStudy.tsx, src/data/skills.ts, src/components/resume/SkillsSection.tsx; CV master .src/index.html + .src/OUTLINE.md and regenerated PDF.
## 2026-12-08 — Impact bar, Carrefour case study, project proof (local only, not published)
- Home now has an ImpactBar (7+ years, 6 years SwiftUI/Combine/Concurrency, millions of users, +70% stability at the time — later changed to >95% current level, see entry above — −30% deployment times) right under the summary.
- Carrefour project page (/portfolio/app-carrefour-espana) is now a full case study: context, challenge, results (metric cards + recharts bar chart of the +70% / −30% improvements), modular MVVM/MVI architecture diagram (XCFramework + SPM), 5-step CI/CD pipeline (review → XCTest/Swift Testing + Firebase Test Lab → Fastlane/GitHub Actions → SonarQube → release), and an explicit proprietary-code note. Linked from the Carrefour experience card and the project card ("Ver caso de estudio").
- Ryanair Finder and MyMeds project pages now show their real architecture as a layered diagram plus verbatim code samples read from their public GitHub repos (Ryanair_lab: APIService.fetchStations, AppViewModel.search; MyMeds: MedModel, ContentView empty-state). No screenshots exist in either repo (only app icons), so no screenshots were added — that still needs real device screenshots from David.
- Deliberate: MyMeds persistence is described only as "local persistence". Its repo does use CoreData, but CoreData is not in David's confirmed stack, so it is not named on the site; David can confirm it if he wants it shown.
- MetricsChart renders only after mount (requestAnimationFrame) to avoid the recharts SSR 0-size warning and hydration mismatch.
- Verified: typecheck, lint (0 errors, 3 pre-existing <img> warnings) and production build pass (15 pages); local server checked for home, Carrefour case study, Ryanair Finder and MyMeds in Spanish SSR, English strings confirmed in the built bundle. Commit is local only — NOT pushed, no Vercel deploy.
- Files changed/added: src/data/projects.ts, src/data/experience.ts, src/lib/translations.ts, src/app/page.tsx, src/components/portfolio/ProjectCard.tsx, src/components/portfolio/ProjectDetail.tsx, src/components/portfolio/index.ts, src/components/resume/ExperienceCard.tsx; new src/components/portfolio/ImpactBar.tsx, ArchitectureDiagram.tsx, MetricsChart.tsx, CaseStudy.tsx.
## 2026-12-08 — Testing category bug fix (local only, not published)
- Bug reported by David: the "Testing y Calidad" skill category showed no icon and the literal text "*category*" (the raw key `category.Testing y Calidad`) in both languages. Cause: when the category was added to src/data/skills.ts, its translation key and its icon were never added. `t()` in src/lib/translations.ts returns the key itself when missing, so the heading rendered the key; `categoryIcons` in SkillsSection.tsx had no entry for it, so the icon span was empty. Only this category was affected — all other six categories had both key and icon.
- Fix: added `'category.Testing y Calidad': 'Testing y Calidad'` (ES) and `'Testing and Quality'` (EN) to src/lib/translations.ts; added a check-circle icon for 'Testing y Calidad' to `categoryIcons` in SkillsSection.tsx; added a generic fallback icon (`defaultCategoryIcon`) used when a category has no own icon, so a future category can never render empty again. No skill content or categories changed.
- Verified: typecheck, lint (0 errors, 3 pre-existing <img> warnings) and production build pass (15 pages); local server checked — home page Skills headings now show "Testing y Calidad" with the icon, 0 occurrences of the literal key in the rendered HTML; the English string "Testing and Quality" is confirmed in the built client bundle (language switch is client-side via localStorage). Commit is local only — NOT pushed, no Vercel deploy.
- Files changed: src/lib/translations.ts, src/components/resume/SkillsSection.tsx.

## 2026-12-23 — Certifications + manual theme
- Certifications section now shows 6 featured visual cards (BIG AI Development, Google AI for App Building, Google Cloud Fundamentals, Cloud Security Engineer journey, Advanced Kotlin, Mobile Apps) with gradient headers/icons, credential IDs and Coursera verification links where IDs exist; “Ver todas” expands the remaining certifications (16 total, sorted newest first).
- LinkedIn public profile checked 2026-12-23: latest visible certification is Certificado de Desarrollo con IA (BIG school, Mar 2026); public page truncates older titles and hides the full list behind sign-in, so no new certification names were invented.
- Manual light/dark toggle in header (desktop + mobile), persisted in localStorage `theme`; first visit follows system, afterwards the manual choice wins. Tailwind dark variant is class-based and an inline script applies the theme before paint.

## 2026-12-23 — AI section verified profiles
- Dedicated AI section (#ia) with knowledge, AI certifications already verified on the site (BIG school + Google AI), projects, and explicit non-professional AI/ML framing.
- Added Microsoft Learn verified profile card (11 badges, 2 trophies, Copilot Studio/Copilot Chat paths, Dec 2026).
- LinkedIn public recheck 2026-12-23 still truncates certifications (latest visible BIG school Mar 2026); Credential.net wallet and Claude Academy dashboard could not be read publicly, so no specific OpenAI/Claude badge names were added without logged-in verification.

## 2026-12-27 — Logos OpenAI/BIG school
- OpenAI mark forced black on light certification cards (was white-on-white in dark mode); BIG school official blue logo from thebigschool.com saved locally; /ia group subtitle spacing increased.
