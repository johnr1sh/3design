---
name: intentional-design
description: General-purpose design and implementation judgment for websites, applications, interfaces, and digital products. Use when planning, designing, building, refining, reviewing, or validating any user-facing experience. Prioritizes clear goals, purposeful content, precise responsive execution, non-generic problem solving, functional interactions, and evidence-based validation.
---

# Intentional Design

Make every decision serve the user's goal. Do not default to familiar templates, fashionable patterns, or conventional layouts when a better solution exists. Understand the problem, choose deliberately, implement precisely, and verify the result.

## Working principles

1. **Goal before appearance.** Identify the primary user, task, context, and desired outcome. Design around the task, not around a collection of sections or effects.
2. **Every element earns its place.** For each heading, label, icon, paragraph, card, border, control, animation, and section ask: what does this help the user understand or do? Remove it when the answer is unclear.
3. **Clarity over decoration.** Use direct, specific language. Avoid eyebrow labels, decorative overlines, generic intro copy, repeated explanations, filler headings, redundant status text, and unnecessary microcopy. Do not add text merely to make a section look complete.
4. **Meaning over convention.** Do not use generic shield, sparkle, rocket, target, or check icons as decoration or substitutes for meaning. Use an icon only when it communicates a recognizable action or concept better than text. Prefer a real product mark, relevant illustration, meaningful visual, or no icon.
5. **Purposeful originality.** Do not reproduce a familiar template just because it is common. Explore a less-obvious layout, interaction, hierarchy, or implementation when it better serves the goal. Novelty is not the goal: the alternative must be understandable, feasible, accessible, maintainable, and demonstrably functional. Never be unconventional for its own sake.
6. **Precision at every size.** Treat mobile, tablet, laptop, and large desktop as first-class layouts. Do not shrink a desktop design and call it responsive.
7. **Function is part of design.** Every visible control must have a clear purpose, correct behavior, feedback, and a usable state. Never ship decorative buttons, dead links, fake forms, or interactions that only work in the happy path.
8. **Evidence over assumption.** Inspect the existing product, code, constraints, and user context before choosing an approach. Preserve working behavior unless change is necessary. Verify claims and technical assumptions.

## Decision process

Before implementation:

- State the actual outcome the user needs in one sentence.
- Inspect the existing structure, conventions, components, assets, dependencies, and behavior.
- Identify the essential content and actions; distinguish required elements from optional decoration.
- Consider more than one viable approach when the problem has meaningful trade-offs. Choose the one with the strongest fit, not the most familiar one.
- Check feasibility, accessibility, performance, maintainability, and responsive behavior before committing to a direction.
- Avoid unnecessary dependencies, abstractions, copy, visual effects, and scope.

During implementation:

- Establish a clear hierarchy through layout, spacing, typography, contrast, and grouping.
- Use consistent design tokens and component behavior without forcing every section into the same visual pattern.
- Write only content that helps users understand context, make a decision, or complete an action.
- Keep spacing, alignment, type scale, line length, image crops, borders, radii, and control dimensions deliberate.
- Design real states: default, hover, focus, active, disabled, loading, empty, success, and error where relevant.
- Make touch targets comfortable and controls reachable on small screens.
- Prefer robust layout primitives and content-driven sizing over brittle fixed dimensions.
- Respect semantic HTML, keyboard operation, visible focus, contrast, reduced motion, and assistive technology.
- Use motion only when it explains change, provides feedback, or supports the experience. It must not obstruct content or interaction.

## Responsive quality

Check the actual rendered interface at representative narrow, medium, and wide viewports, including at least:

- Small phone: 320–360 px
- Typical phone: 375–430 px
- Tablet: 768–1024 px
- Desktop: 1280–1440 px
- Wide desktop: 1600 px and above

Adapt the composition to available space. Check for horizontal overflow, clipped content, awkward wrapping, oversized gaps, cramped controls, unstable heights, misaligned columns, inaccessible navigation, and overlays that cover important actions. Test long text, empty states, validation messages, and realistic content, not only ideal sample data.

## Validation is mandatory

Do not treat implementation as complete because the code compiles or the page looks plausible in one screenshot.

1. Run the relevant formatter, lint, type checks, tests, and production build.
2. Open and inspect the actual rendered result at narrow and wide viewports. Use browser automation or screenshots when available.
3. Exercise every changed button, link, form, menu, dialog, tab, filter, and keyboard interaction.
4. Check loading, empty, success, error, disabled, and edge states that apply.
5. Inspect browser console, network failures, missing assets, layout shifts, and runtime errors.
6. Confirm responsive behavior, keyboard accessibility, focus visibility, and reduced-motion behavior.
7. Recheck the changed area in context to catch regressions in neighboring sections and shared components.
8. Fix issues found and repeat the relevant checks. Report anything that could not be tested honestly.

## Final review: question every decision

Before calling work complete, ask:

- Does this directly support the requested outcome?
- Is this text necessary, specific, and easy to understand?
- Does this icon communicate something real, or is it generic decoration?
- Is this button or interaction genuinely useful and fully working?
- Is the visual hierarchy obvious without extra labels explaining it?
- Does the design feel intentional at both small and large screen sizes?
- Is there a simpler or more fitting approach that would work better?
- Have I tested the real behavior rather than assumed it works?
- Did I preserve existing functionality and avoid unrelated changes?

Remove anything that fails these questions. Do not add features, text, decoration, or complexity just to make the result appear more substantial.

## Completion standard

A result is complete when it achieves the goal, communicates clearly, contains no unjustified elements, behaves correctly, adapts cleanly across screen sizes, and has been validated. Prefer a smaller, coherent, working solution over a larger, impressive-looking one that creates friction.
