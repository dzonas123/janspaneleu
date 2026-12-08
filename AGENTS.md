# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

The current homepage reference is williamle.design. The owner wants a similar clean dark portfolio structure: a quiet centered introduction, a personal work scene assembled from this project's own images, compact top navigation, and large separated project cards. Keep the original homepage content and sections, including all projects, services, reasons, and partner logos in a ticker within the hero. Use a well established motion library for refined, varied scroll animation and microinteractions, with a contextual cursor; respect reduced motion and mobile input. Avoid pinned process scenes, bright accent bands, decorative progress indicators, and visually crowded effects. Preview and refine changes on localhost together before pushing them to GitHub.

Latest feedback: remove small editorial labels and decorative numbering throughout the homepage. The final gallery should show larger images, move only through arrows, hide its scrollbar, and animate each change. Align its left edge with the heading and let the images extend to the right edge of the viewport. Keep the contact ending typographic and clean.

Latest motion feedback: remove the "Explore work" control from the hero and make scroll animation more expressive using GSAP while keeping the clean visual direction. Use image reveals, staggered typography, and restrained depth effects; keep reduced-motion support.

On homepage entry, move the real hero title and portrait from a centered opening pose into their final positions. Pair the loading line with a smoothly eased counter from 1 to 100 and morph the portrait into a circle. Keep the transition short and skippable.

All inner pages should share the same quiet dark palette, oversized light typography, pill navigation, rounded work imagery, and restrained GSAP movement. Preserve the existing substantive content, real project imagery, course information, and printable CV. Avoid decorative numbering, tiny eyebrow labels, fake interface illustrations, and colored glow effects on inner pages as well.

Keep the homepage navigation identical on every inner page, including its three links, language selector, mobile menu, and magnetic hover effect. Inner-page links should return to the corresponding homepage section.

On desktop, collapse the shared navigation after scrolling and expand it on hover or keyboard activation. Show the menu toggle only in the collapsed state and the scroll progress as a ring on the right. Use a straight arrangement of real project previews in the hero, with a round portrait beside the name.

Use the same project card component and visual treatment on the homepage and the projects index, including its responsive layout and motion.

Keep the CV page and its PDF export aligned with the dark, clean portfolio design. Fit its substantive content on one readable A4 page; provide a light, ink-saving A4 print layout.

For UI/UX and product-design applications, keep the CV focused on product work, user research, information architecture, user flows, wireframes, prototypes, design systems, developer collaboration, and the owner's stated knowledge of Storybook, HTML/CSS, databases, vibe coding, and AI automation. Do not invent outcomes or technical depth.
Keep its downloadable PDF machine-readable so applicant-tracking systems can extract the same text that is visible on the page.

For the portfolio showreel, use the existing project imagery in a dynamic motion graphics edit: kinetic typography, layered compositions, varied transitions, and controlled depth. The owner rejected a simple animated gallery and also rejected a code-rendered Remotion edit as too basic. For the next version, use a connected generative video service to create substantial AI motion from the project images. Keep the reel visually clean and free of decorative numbering.
