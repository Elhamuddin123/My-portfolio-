# Architecture & design

## Product
A personal portfolio for Elhamuddin Mukhtari, a full-stack developer and local software tester. The site is a static, client-rendered single page with anchored sections for the introduction, work, profile and contact. Project, social and contact details live in `src/content.ts` so the owner can add verified copy and links without changing layout code.

## Stack
- React and ReactDOM for the interface.
- TypeScript for content and component types.
- Vite for local development and production bundling.
- Tailwind CSS v4 through the official Vite integration, with authored CSS for the visual system.
- No additional UI/component libraries, icon packages, backend, database, analytics SDK or runtime dependencies.

## Design direction
**Design movement:** Contemporary editorial / independent software studio, with the precision of a field notebook.

**Core principles:** (1) Present one person and two clearly stated roles. (2) Let type and spacing establish confidence rather than loud decoration. (3) Keep project details factual and easy to replace. (4) Make every control legible, keyboard accessible and calm in motion.

**Color philosophy:** Near-black navy provides a quiet, focused canvas; warm white typography keeps long copy comfortable; electric blue is a deliberate signal for links, focus and system detail. Muted blue-gray lines add depth without competing with the work.

**Layout paradigm:** Broad editorial columns with an asymmetrical hero, compact sticky navigation and full-width section dividers. Work entries use staggered, open cards rather than a dashboard grid.

**Signature elements:** A custom EM monogram; a fine-lined orbit/route illustration that nods to travel and software; small uppercase field-note labels and numbered section markers.

**Interaction philosophy:** Clear anchor navigation, visible hover/focus states and small transitions that reinforce hierarchy. No scroll hijacking, autoplay, or interaction required to read content.

**Animation:** Brief entrance motion on the opening copy and illustration, subtle card lift and arrow shift on hover, all disabled for `prefers-reduced-motion: reduce`.

**Typography system:** `Space Grotesk` for display headings and `Inter` for body text, with system sans-serif fallbacks. Responsive headings use fluid sizing; body copy stays at a comfortable reading measure.

**Brand essence:** A thoughtful developer and tester who keeps software close to the people and places where it is used. Personality: precise, curious, grounded.

**Brand voice:** First-person, direct and quietly confident. Example: “Build carefully. Test in context.” / “Selected work, with the details that matter.” No generic agency promises or unverified outcome claims.

**Wordmark & logo:** A custom, outlined circular EM monogram paired with a compact two-line name and role label.

**Signature brand color:** Electric blue `#73A9FF`.

## Project structure
- `src/main.tsx`: React entry point.
- `src/App.tsx`: Page sections and accessible interactions.
- `src/content.ts`: Editable identity, work, and contact data.
- `src/index.css`: Fonts, design tokens, Tailwind import, responsive styles and reduced-motion support.
- `public/manus-routes.json`: Source route manifest.
