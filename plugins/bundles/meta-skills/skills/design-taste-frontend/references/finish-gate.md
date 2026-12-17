# Finish gate and validation

A page is not finished because code compiles or one desktop screenshot looks attractive. Validate the actual rendered result.

## Static audit

Run from the repository root:

    python3 .claude/skills/design-taste-frontend/scripts/design_audit.py --file index.html --strict

For a framework, audit built HTML and include external stylesheets with repeated --css arguments:

    python3 .claude/skills/design-taste-frontend/scripts/design_audit.py --file dist/index.html --css dist/assets/site.css --strict

The audit is a deterministic first pass. It does not calculate true colour contrast, execute JavaScript, or replace browser testing.

## Project checks

Run the repository's formatter, lint, type checks, tests, production build, and existing accessibility/performance checks. Do not add duplicate tools when the project already maintains a suitable checker.

## Browser review

Open the running app or production build and inspect at least 1440, 1024, 768, 390, and 320 px widths. Check the hero, major sections, navigation, footer, forms, overlays, and signature interactions. Inspect the actual layout at each size.

## Exercise behavior

Follow changed links; operate every changed control by pointer and keyboard; submit forms with valid and invalid data; check applicable loading, empty, success, and error states; confirm focus order and visible focus; test menus by touch and keyboard; confirm reduced-motion behavior; and inspect console errors, failed requests, missing assets, and layout shifts.

## Report accurately

Report static audit results, project checks, browser sizes, and interactions actually tested. List unavailable checks, missing assets, temporary stand-ins, assumptions, and remaining issues. Do not claim a pass for a check that was not run.
