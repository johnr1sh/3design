# /meta-skills:design-taste-frontend_page_plan

Create a screen-by-screen plan for a company website or landing page.

## Instructions

1. Read the brief and repository instructions.
2. Classify the page as software, gaming, tech, product, service, or place.
3. Identify audience, actual offer, primary action, and strongest verified proof.
4. Run the page-plan generator and fill TODOs from approved source material.
5. Remove sections that do not answer a real visitor question.

Example:

    python3 "\${CLAUDE_PLUGIN_ROOT}/skills/design-taste-frontend/scripts/page_plan.py" --type software --name "Product name" --audience "Target users" --offer "Confirmed offer" --action "Start a trial" --proof "Verified product capability" --out page-plan.md

Never invent facts to complete the plan.
