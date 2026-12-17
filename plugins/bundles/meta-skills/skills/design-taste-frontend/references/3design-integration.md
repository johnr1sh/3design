# 3Design integration

## Relationship to existing skills

- intentional-design provides general design judgment for any user-facing product: goal clarity, purposeful UI, functional states, responsive behavior, and validation.
- modern-web-design provides broader implementation guidance for web patterns, accessibility, performance, and interface systems.
- design-taste-frontend applies a focused end-to-end process to company websites and marketing pages: business classification, screen planning, truthful copy, visual proof, restrained motion, and a finish gate.
- web3d-integration-patterns and engine-specific skills provide technical patterns when a page genuinely needs interactive 3D or combined motion systems.

Do not duplicate or override a technology-specific skill. Delegate implementation details to the relevant technology skill and keep this skill responsible for page story, visual direction, and quality.

## Repository conventions

Read CLAUDE.md before changing a project. Inspect its framework, routes, components, tokens, assets, and test commands. Preserve existing conventions and functionality. Add only required code, references, and tests. Keep helper scripts dependency-light and documented.

The canonical source is .claude/skills/design-taste-frontend. The plugin copy is plugins/individual/design-taste-frontend. Factory exports are .factory/skills/design-taste-frontend and .factory/droids/design-taste-frontend.md.
