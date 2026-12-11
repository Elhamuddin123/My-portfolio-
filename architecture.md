# Architecture & design

## Product
A static, client-rendered one-page portfolio for Elhamuddin Mukhtari, a full-stack developer and local software tester. The page covers introduction, five supplied projects, profile, grouped skills and contact. User-provided copy, project URLs, skills and contact details live in `src/content.ts`; presentation remains in `src/App.tsx`.

## Stack
React and ReactDOM render the interface; TypeScript models the content; Vite handles development and production bundling; Tailwind CSS v4 is integrated through the official Vite plugin, with authored CSS for the visual design. No UI/component libraries or backend are used.

## Design direction
**Design movement:** Contemporary editorial / independent software studio, with the precision of a field notebook.

**Core principles:** Present one person and clearly stated roles. Let typography and spacing establish confidence. Keep project details factual and editable. Make each control accessible and calm in motion.

**Color philosophy:** Near-black navy provides a focused canvas; warm-white typography keeps copy readable; electric blue signals links, focus, and system detail. Muted blue-gray lines add depth without competing with the work.

**Layout paradigm:** Broad editorial columns, an asymmetrical hero, persistent compact navigation, and full-width section dividers. Project cards flow responsively; skill groups use concise, scannable lists.

**Signature elements:** Custom EM monogram; fine-lined orbit/route illustration; uppercase field-note labels and numbered markers.

**Interaction philosophy:** Anchor navigation, a clearly labeled mobile-menu button and overlay that closes on selection or Escape, plus visible keyboard focus and hover states. Selected Work includes keyboard-operable category filters derived from supplied project labels, with pressed state and a live result count. Filtering stays in local React state and leaves project data unchanged. No scroll hijacking or autoplay.

**Animation:** Brief entrance motion, subtle card lift and arrow shift, and a restrained mobile-menu transition; all reduced when `prefers-reduced-motion: reduce` is set.

**Typography system:** `Space Grotesk` for display headings and `Inter` for body copy, with system sans-serif fallbacks. Responsive fluid sizing; readable body measure.

**Brand essence:** A thoughtful developer and tester who cares how software works in practical use. Personality: precise, curious, grounded.

**Brand voice:** First-person, direct and quietly confident. Headline: “I build useful digital products—and make them work better.” Calls to action use simple language such as “Explore my work” and “Let’s talk.” Avoid unverified outcome claims.

**Wordmark & logo:** An outlined circular EM monogram paired with the owner’s name and a compact role label.

**Signature brand color:** Electric blue `#73A9FF`.

## Content and structure
`src/content.ts` stores owner copy, the five supplied project summaries and verified-in-brief URLs, public screenshot paths and alt text, grouped skills, email, and LinkedIn. Project screenshots are optimized WebP assets in managed public storage, served from `/manus-storage/public/...`; cards show the full image without cropping and link it to the project's supplied URL. No per-project stack was supplied, so skill tags remain in a distinct skills section. The footer uses the dynamic year. `public/manus-routes.json` declares the home route.
