# /meta-skills:design-taste-frontend_design_audit

Run the Design Taste static audit on a built HTML page.

## Instructions

1. Identify the built HTML file, preferably the production output.
2. Identify local stylesheets that contain the page styles.
3. Run the audit utility with the HTML path, each stylesheet, and strict mode.
4. Read the findings, inspect source, and fix real issues rather than suppressing them.
5. Report static findings separately from browser checks. The utility does not execute JavaScript or verify rendered layout.

Example:

    python3 "\${CLAUDE_PLUGIN_ROOT}/skills/design-taste-frontend/scripts/design_audit.py" --file dist/index.html --css dist/assets/site.css --strict

Use the project's actual output path rather than assuming dist/index.html.
