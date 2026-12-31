# Architecture & design

## Product
A static, client-rendered one-page portfolio for Elhamuddin Mukhtari, a full-stack developer and software tester. The page covers introduction, five supplied personal projects (including Bawar Eats), three factual case studies, a visually separate PivotalNova company-experience section, nine services, public starting prices, the owner-approved work process, About, grouped skills and contact, with a downloadable CV. PivotalNova examples and AI/automation capabilities are labeled company work; user-provided role-level contributions are stated separately and no project-specific individual ownership is implied. User-provided personal copy, services, project URLs and stacks, case-study details, prices, process, skills and contact details live in `src/content.ts`; presentation and the company-attribution section remain in `src/App.tsx`. The supplied CV is served from `public/CV-2026.pdf`.

## Stack
React and ReactDOM render the interface; TypeScript models the content; Vite handles development and production bundling; Tailwind CSS v4 is integrated through the official Vite plugin, with authored CSS for the visual design. No UI/component libraries or backend are used.

## Design direction
**Design movement:** Premium editorial and product-led design, with a restrained bold-technology accent and the precision of a field notebook. This is the owner-approved A+B blend with a small C accent; PivotalNova supplies content/reference only, not a visual identity to copy.

**Core principles:** Present one person and clearly stated roles. Let typography and spacing establish confidence. Keep project details factual and editable. Make each control accessible and calm in motion.

**Color philosophy:** Near-black navy provides a focused canvas; warm-white typography keeps copy readable; electric blue signals links, focus, and system detail. Muted blue-gray lines add depth without competing with the work.

**Layout paradigm:** Broad editorial columns, an asymmetrical hero, persistent compact navigation, full-width section dividers, and editorial project, case-study, service, and pricing cards. Added content stacks clearly on mobile; pricing uses stacked cards instead of a cramped table, while case studies use single-column layouts.

**Signature elements:** Custom EM monogram; fine-lined orbit/route illustration; uppercase field-note labels and numbered markers.

**Interaction philosophy:** Anchor navigation, an accessible mobile-menu button and overlay that closes on selection or Escape, a persistent dark/light toggle, a same-origin CV download, clear contact links, and visible keyboard focus and hover states. The supplied hero portrait responds to fine-pointer movement with restrained CSS perspective/parallax; category filtering remains keyboard-operable, and scroll reveals run only when motion is allowed. No scroll hijacking or autoplay.

**Animation:** Brief entrance and scroll-reveal motion, a gentle pointer-following portrait tilt/highlight, animated logo and button feedback, subtle card lift and arrow shift, and a restrained mobile-menu/theme transition. Motion is disabled or reduced when `prefers-reduced-motion: reduce` is set, and touch users do not receive pointer-driven tilt.

**Typography system:** `Space Grotesk` for display headings and `Inter` for body copy, with system sans-serif fallbacks. Responsive fluid sizing; readable body measure.

**Brand essence:** A thoughtful developer and tester who cares how software works in practical use. Personality: precise, curious, grounded.

**Brand voice:** First-person, direct and quietly confident. Headline: “I build useful digital products—and make them work better.” Calls to action use simple language such as “Explore my work” and “Let’s talk.” Avoid unverified outcome claims.

**Wordmark & logo:** An outlined circular EM monogram paired with the owner’s name and a compact role label.

**Signature brand color:** Electric blue `#73A9FF`.

## Content and structure
`src/content.ts` stores the owner-approved bios, supplied hero portrait path and alt text, nine services, five project summaries and URLs, per-project technology stacks, three case-study snapshots, five public USD pricing entries, the five-step work process, grouped skills, email, and LinkedIn. The portrait and project screenshots are optimized WebP assets in `public/images/`, bundled into Vercel's static output and referenced as `/images/...`; project cards show the full screenshot without cropping and link it to the project's supplied URL. Case studies reuse those project images and link to their corresponding project pages. The CV is a static public asset at `public/CV-2026.pdf`. The dark/light selection is stored in `localStorage` with dark as the default. The footer uses the dynamic year. `public/manus-routes.json` declares the home route.
