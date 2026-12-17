---
name: design-taste-frontend
description: Build and refine company websites and landing pages with a distinctive visual system, deliberate page planning, truthful copy, purposeful visuals, restrained motion, responsive layouts, and browser-verified quality. Use for marketing sites, SaaS and AI products, product and service businesses, studios, shops, hospitality, and frontend work described as generic or AI-made.
---

# Taste-led Frontend Design

Build a website that looks made for the actual company, explains the offer clearly, and works at every viewport. Treat design as a joined-up system of positioning, copy, page structure, visual evidence, interaction, engineering, and verification. Visual novelty is not the same as quality.

This 3Design adaptation keeps the business-first workflow from Taste Skill 2.5.1 and adds repository-native planning and audit tools. It is not a byte-for-byte copy of the upstream asset catalogue.

## When to use

Use when creating, redesigning, restyling, or reviewing company websites, landing pages, SaaS and AI product sites, developer tools, studios, agencies, product brands, service businesses, hospitality, retail, and place-based websites. Also use when a frontend feels generic, templated, unfinished, or machine-generated.

For dashboards, editors, admin tools, and complex application workflows, pair this with intentional-design. Use modern-web-design for broader interface patterns, accessibility, and performance. Use 3Design technology skills when implementation depends on Three.js, GSAP, React Three Fiber, Framer Motion, Babylon.js, or another supported stack.

## House rules

1. Start with the business and the visitor's task, not a template, palette, or effect.
2. Show the real thing: product, interface, people, work, place, process, or deliverable.
3. Give each major section one clear idea, one visual proof point, and one useful next step where appropriate.
4. Establish one visual system for alignment, type, spacing, colour, radii, controls, and motion.
5. Write specific, truthful copy. Never invent customers, reviews, results, credentials, prices, guarantees, or capabilities.
6. Match visual language to the business. Photography leads for physical places and products; real product UI leads for software.
7. Motion must communicate. Prefer useful feedback and one or two deliberate signature moments over constant movement.
8. Design mobile as a real composition, not a reduced desktop.
9. Verify the rendered experience. A passing build or attractive desktop screenshot is not a finish gate.

## 1. Classify the page

| Page kind | Typical brief | What should lead |
|---|---|---|
| software | SaaS, AI, fintech, developer tool, web app | Actual product interface and the task it helps complete |
| gaming | Game, game studio, interactive entertainment | Game world, identity, key art, and actual gameplay |
| tech | Hardware, robotics, connected product | Physical product, its use, and engineering |
| product | Consumer product, food, furniture, apparel | Product itself, shown clearly and in context |
| service | Agency, clinic, studio, professional service | People, work, process, and evidence of capability |
| place | Cafe, hotel, shop, restaurant, venue | Place, atmosphere, offer, and visit information |

Choose the kind that matches the actual offer and primary transaction. A cafe with a storefront is a place even if it sells products online. A software vendor is software even if it also sells implementation services. A dashboard or editor needs task-first information architecture, not a forced marketing-page pattern.

## 2. Establish facts before design

Record the audience, actual offer, visitor's main question, primary conversion action, strongest verified proof, available assets, and unknown details. Separate confirmed facts from assumptions. If a temporary stand-in is required, label it in source comments and in the handoff report.

Never fabricate testimonials, customer logos, statistics, awards, certifications, partnerships, prices, guarantees, availability, contact details, product capabilities, or performance claims. Prefer a smaller honest page to a longer fictional one.

## 3. Plan the page as screens

Create a screen plan before building. For each section, record its purpose, visitor question, headline, visual proof, key content, primary action, and approximate screen budget.

For marketing pages, one main section per screen at 1440 x 900 is the default. A dense section may use two screens when its material genuinely needs the space. Avoid the next section's heading peeking into the current screen, large empty zones, or unrelated messages competing above the fold.

Keep a consistent content grid with equal left and right edges. A section may use a different composition, but its alignment should relate to the same grid.

The hero must quickly answer: What is this? Who is it for or where is it? Why should the visitor care? What can the visitor do next? Put the primary action inside the first screen and use no more than two competing hero actions.

Use references/page-direction.md and generate a starting plan with scripts/page_plan.py. Suggested sections are prompts, not mandatory filler. Remove sections that do not answer a real visitor question.

## 4. Build one visual system

Set colour roles, type pairing and scale, spacing rhythm, content width, grid, responsive breakpoints, radius and shadow scale, controls, and motion language before styling sections.

Use existing framework, dependencies, tokens, components, and routing conventions. Inspect the repository first. Do not replace working infrastructure or introduce a library just to reproduce an effect. Build reusable components only where they improve consistency or maintainability. Do not wrap every content block in a card.

## 5. Match visual evidence to the business

Use customer-owned assets first:
- Software: real screenshots or representative UI built from actual features.
- Hardware: physical device, use, details, materials, and scale.
- Product: item in context, with varied angles and real details.
- Service: work, people, process, equipment, or deliverable.
- Place: interior, exterior, offer, food, rooms, or visit experience.
- Gaming: original key art, world-building, characters, or real gameplay.

Avoid generic dashboards, unrelated stock imagery, invented logos, decorative icon walls, and illustrations that imitate a real product or brand. Use third-party logos only in their authentic form and colours. Every visual should help the visitor understand, trust, compare, or imagine the offer. Do not repeat the same hero image throughout the page.

For temporary stand-ins, verify context and licence, record the source, mark the asset for replacement, and disclose it in the handoff. Do not pass a stand-in off as the client's own work. See references/visuals-and-effects.md.

## 6. Use motion and effects with restraint

Give the hero one clear entrance. Add consistent interaction feedback to links, buttons, and genuinely interactive cards. Hover behavior must have a touch-friendly equivalent and must not be the only way to reveal information.

Choose one or two signature moments for a long marketing page: a purposeful type transition, image reveal, product interaction, or story-led visual. It should reinforce the brand or explain the offer.

Reserve shaders, WebGL, procedural 3D, and scroll-linked effects for software, gaming, or technical products where they clarify the subject. Use photographs, type, and composition for local businesses and ordinary consumer products. For WebGL, keep the resource budget small, provide a static fallback, respect reduced motion, and test on a modest device.

Avoid scroll-jacking, constant parallax, random blinking, carousels as a substitute for hierarchy, and scroll-triggered entrance animation on every card. See references/layout-and-motion.md.

## 7. Write specific, truthful copy

Write copy before polishing layout. Use a voice that fits the business and reader. Each heading should name a real subject or outcome. Buttons should describe the action and its object, such as Book a room or Compare plans.

Prefer one concrete fact over several vague claims. Remove stock phrases, generic benefit lists, repeated promises, and empty superlatives. Never make missing information sound confirmed. See references/copy-and-voice.md.

## 8. Make every state work

Every visible control needs a real purpose and working behavior. Check applicable default, hover, focus, active, disabled, loading, empty, success, and error states. Forms must validate, explain errors, submit to a real destination, and confirm success only after an actual response. Links must lead somewhere useful.

Use semantic landmarks, visible focus, descriptive control names, meaningful image alt text, form labels, logical heading order, keyboard operation, sufficient contrast, and reduced-motion support. Test navigation and primary actions by keyboard and touch.

## 9. Validate before declaring completion

Run the static audit:

    python3 .claude/skills/design-taste-frontend/scripts/design_audit.py --file index.html --strict

For a framework, audit the built HTML and include external stylesheets with repeated --css arguments. This deterministic first pass is not a replacement for browser testing.

Run the project's formatter, linter, type checks, tests, and production build. Open the built experience in a real browser and inspect 1440, 1024, 768, 390, and 320 px widths. Exercise changed links, controls, menus, forms, keyboard/touch behavior, reduced motion, image loading, console and network errors, and layout shifts.

Use references/finish-gate.md. Do not report a browser, accessibility, or performance check as passed unless it was actually run.

## 10. Completion report

Summarize the page kind, audience, offer, and primary action; the chosen visual direction and why it fits; screen plan and omitted sections; client-provided visuals versus representative UI or temporary stand-ins; interactions and sizes actually tested; audit, test, and build results; and remaining assumptions or issues.

## References

- references/page-direction.md — page classification and screen planning.
- references/copy-and-voice.md — fact sheet, tone, truthful copy, and CTA language.
- references/visuals-and-effects.md — photography, product UI, icons, diagrams, and effects.
- references/layout-and-motion.md — grid, typography, interactions, motion, and responsive rules.
- references/finish-gate.md — audit commands and browser checklist.
- references/3design-integration.md — relationship to other 3Design skills.
