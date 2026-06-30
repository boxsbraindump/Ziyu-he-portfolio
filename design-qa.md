# Project Cards Design QA

- Source visuals: `C:/Users/Cecily/AppData/Local/Temp/codex-clipboard-0eacd4fe-f461-412d-82cc-cda8918184b2.png` and `C:/Users/Cecily/AppData/Local/Temp/codex-clipboard-cbd8096d-0e01-4322-8e2b-81e46350d72a.png`
- Implementation screenshot: `C:/Codex related/portfolio/project-cards-implementation.png`
- Comparison image: `C:/Codex related/portfolio/project-cards-comparison.png`
- Viewports: 1298 x 1000 desktop; 390 x 844 responsive check
- State: homepage at `#projects`

**Full-view comparison evidence**

The implementation restores the reference structure: a full-width split feature card for Prefrontal Lab followed by two detailed project cards in a balanced two-column row. Existing portfolio typography and the current Selected Work introduction remain intact.

**Focused region comparison evidence**

The comparison confirms the image proportions, detailed descriptions, Problem / Role / Decision / Outcome hierarchy, metric blocks, metadata chips, and project status links. The first project spans both desktop columns and the secondary cards share equal widths.

**Findings**

- No actionable P0, P1, or P2 differences remain.
- Desktop renders three cards at 1192px, 584px, and 584px with no horizontal overflow.
- Mobile stacks all cards at 335px and has no horizontal overflow.

**Patches made**

- Restored the existing detailed `ProjectCard` layout for all three homepage projects.
- Reinstated the featured horizontal presentation for Prefrontal Lab.
- Restored complete project descriptions, case facts, metrics, metadata chips, and imagery.
- Added restrained white card surfaces, borders, and shadows that fit the current homepage palette.
- Reduced proof-stat typography only below the tablet breakpoint to prevent mobile overflow; desktop remains 50px.
- Unified homepage secondary controls around `#494b4d`, `#f7f8fa`, and neutral charcoal border tokens.
- Standardized role, availability, prompt, project tag, metric, and metadata surfaces.
- Replaced purple-tinted chip and hover borders with restrained neutral hover states.
- Updated the Earlier UX Explorations intro to reuse the Selected Work eyebrow, 64px display heading, divider, description, and spacing system.

**Palette consistency check**

- Secondary controls now share the same text, surface, and border values.
- Pill controls use a consistent full radius; project metrics use a consistent 12px radius.
- The dark primary CTA remains visually distinct and unchanged.
- Desktop and 390px mobile checks show no overflow or browser errors.

**Pointer interaction check**

- Hero lighting and grid layers follow the pointer with a maximum 12px / 9px offset.
- Five project cards use restrained perspective tilt with a maximum 1.5 degree angle and 7px image parallax.
- The primary View Work CTA uses a maximum 4px magnetic offset.
- Hero and CTA transforms return to zero after the pointer exits.
- Fine-pointer and reduced-motion guards keep the effects off touch and reduced-motion environments.
- Desktop and 390px mobile checks show no horizontal overflow or console errors.
- The Portfolio Prompt cursor glow uses neutral `rgba(73, 75, 77, ...)` tones with no blue accent remaining.
- Removed the hero grid layer and all four decorative horizontal/vertical guide lines while retaining the soft pointer-reactive lighting.

final result: passed
