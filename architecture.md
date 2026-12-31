# Architecture & design

## Product
A static, client-rendered one-page portfolio for Elhamuddin Mukhtari, a full-stack developer and software tester. The page covers introduction, five supplied personal projects (including Bawar Eats), three factual case studies, a visually separate PivotalNova company-experience section, nine services, public starting prices, the owner-approved work process, About, grouped skills and contact, with a downloadable CV. PivotalNova examples and AI/automation capabilities are labeled company work; user-provided role-level contributions are stated separately, with no project-specific individual ownership implied. User-provided personal copy, services, project URLs and stacks, case-study details, prices, process, skills and contact details live in `src/content.ts`; presentation and the company-attribution section remain in `src/App.tsx`. The supplied CV is served from `public/CV-2026.pdf`.

## Stack
React and ReactDOM render the interface; TypeScript models the content; Vite handles development and production bundling; Tailwind CSS v4 is integrated through the official Vite plugin, with authored CSS for the visual design and animations. No UI/component libraries or backend are used.

## Design direction
**Design movement:** A bright, playful product-gallery interpretation of the user's reference video, adapted as a distinct personal portfolio rather than an imitation of PivotalNova.

**Core principles:** Let real project imagery lead. Balance expressive visual motion with precise, truthful copy. Make services visually legible rather than leaving them as text-only tiles. Keep every interaction comfortable on touch, keyboard, and reduced-motion settings.

**Color philosophy:** Porcelain and soft-gray surfaces keep the page open and gallery-like; cobalt marks actions, navigation, and technical detail. Gentle lavender, peach, and mint image grounds add warmth without suggesting a generic agency identity. A fully styled dark theme remains available.

**Layout paradigm:** An editorial asymmetric hero introduces the person and work; a full-width horizontal screenshot rail curves through the viewport as a gallery. Case studies alternate image and narrative. Services use large illustrated tiles, while company experience, process, skills, and contact use distinct visual compositions. Each section adapts to one-column mobile layouts; pricing remains readable as stacked cards.

**Signature elements:** An oversized two-line headline with cobalt emphasis; rounded browser-window frames and an intentionally arcing, scroll-snapped project rail; small SVG service drawings over softly colored surfaces, paired with orbiting geometry and the custom EM monogram.

**Interaction philosophy:** Persistent navigation, accessible mobile menu that closes on selection or Escape and is inert while hidden, persistent dark/light theme selection, same-origin CV download, clear contact links, and visible keyboard focus. Primary controls use tactile raised/pressed feedback and mobile-sized hit areas, not hover alone. The project rail supports native touch/trackpad scrolling, keyboard focus and previous/next buttons. Category filtering remains keyboard-operable and live-announced. Service cards select an accessible, single shared story panel that explains the chosen service and reuses the approved Discuss → Scope → Build → Review → Launch path. The supplied portrait responds to fine-pointer movement with restrained perspective; reveals run only when motion is allowed. No scroll hijacking or autoplay.

**Animation:** Gentle hero-card float, pointer-following portrait tilt/highlight, short section reveals, SVG/service hover and selection motion, carousel card lift, and tactile button lift/press states. Service-story changes use a short opacity/transform transition. `prefers-reduced-motion: reduce` disables nonessential motion and smooth scrolling. No content depends on animation to become visible.

**Typography system:** `Space Grotesk` for expressive display headings and `Inter` for readable body copy, with system sans-serif fallbacks. Use fluid heading scales, compact uppercase metadata, and readable body measure.

**Brand essence:** A thoughtful developer and tester who makes practical digital products easier to use. Personality: precise, curious, grounded.

**Brand voice:** First-person, direct, and quietly confident. Headline: “Good ideas, made real.” Calls to action: “Explore my work” and “Let’s talk.” Avoid unverified outcome claims.

**Wordmark & logo:** The existing outlined circular EM monogram paired with the owner's name and compact role label; keep the established personal identity.

**Signature brand color:** Cobalt blue `#315BFF`.

## Content and structure
`src/content.ts` stores the owner-approved bios, supplied hero portrait path and alt text, nine services, five project summaries and URLs, per-project technology stacks, three case-study snapshots, five public USD pricing entries, the five-step work process, grouped skills, email, and LinkedIn. The portrait and project screenshots are optimized WebP assets in `public/images/`. Project rail previews and case-study browser mockups show complete screenshot images using `object-fit: contain`; no interface content is cropped or fabricated. The rail is horizontally scrollable and scroll-snapped with native touch support and buttons. Service illustrations are original inline SVG drawings in `src/App.tsx`; decorative shapes are authored in CSS, requiring no added image or UI library. The CV is a static public asset at `public/CV-2026.pdf`. Theme preference is stored in `localStorage`, with light as the first-visit default and a dark theme available. The footer uses the dynamic year. `public/manus-routes.json` declares the home route.
