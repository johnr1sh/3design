# Layout, design systems, and motion

## Layout
- Establish a content grid and reusable horizontal margins.
- Align main text, images, and card edges unless a deliberate full-bleed composition calls for an exception.
- Put the offer, one proof point, and one main action in the first screen.
- Use content-driven heights; avoid fixed heights that clip copy or controls.
- Do not repeat one card layout for every section.
- Use whitespace to separate ideas, not conceal missing content.

## Typography and colour

Choose typefaces for brand, audience, and reading task. Use a limited heading/body pairing. Check loading and fallback behavior. Use fluid type carefully and ensure long words and large headlines wrap at narrow widths.

Define colour roles for backgrounds, text, muted text, surfaces, borders, accents, and focus. Maintain contrast for text and controls. Do not impose a fixed palette without a brand or product reason.

## Interaction language

Use consistent treatments for buttons, links, cards, fields, and navigation. Provide default, hover, focus, active, disabled, loading, success, and error states where relevant. Avoid motion that shifts layout or delays content. Never rely on hover alone to reveal essential information.

## Signature moments

A long marketing page may have one or two deliberate moments: a product interaction, controlled image reveal, editorial type composition, or workflow illustration. Remove any effect that does not improve comprehension, feedback, or brand recognition.

## Scroll and WebGL budget

Use scroll-linked movement only when it advances a story or explains spatial relationships. Avoid scroll-jacking, text parallax, random blinking, and blanket scroll reveals.

For WebGL, prefer one scene, treat four live contexts as a hard upper bound rather than a target, provide a still/CSS fallback, respect prefers-reduced-motion, pause long-running movement when appropriate, and test on a modest device.

## Responsive behavior

Treat phone, tablet, laptop, and wide desktop as different compositions. Check 320-360 px, 390-430 px, 768 px, 1024 px, 1280-1440 px, and wider screens where relevant.

At narrow widths, stack content in useful order, keep actions visible, use comfortable touch targets, avoid overflow and clipped overlays, keep text readable, crop images intentionally, and ensure fixed navigation does not cover content. Test long labels and validation errors.

## Accessibility and reduced motion

Use semantic HTML, logical heading order, visible focus, keyboard support, properly named controls, form labels, useful alt text, sufficient contrast, and reduced-motion behavior. Important content must remain visible when reduced motion is requested.
