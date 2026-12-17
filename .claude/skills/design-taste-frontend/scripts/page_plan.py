#!/usr/bin/env python3
"""Generate a screen-by-screen starting plan for a company or product website.

Usage:
    python3 page_plan.py --type software --name "Acme" --audience "Engineering teams"
    python3 page_plan.py --type place --name "North Cafe" --action "Book a table" --out page-plan.md

The output is a planning scaffold. Remove sections that do not answer a real
visitor question and fill factual details from an approved brief.
"""

from __future__ import annotations

import argparse
from pathlib import Path


PAGE_PLANS = {
    "software": [
        ("Hero", "What is the product and who is it for?", "Real product interface showing the primary task", "Start a trial or request a demo"),
        ("Workflow", "How does the product work?", "A real or accurate representative workflow", "See the workflow"),
        ("Core capability", "Which problem does it solve best?", "A feature tied to a verified capability", "Explore the capability"),
        ("Proof", "Why should the visitor trust it?", "Verified customer, work, security, or performance evidence", "Read the proof"),
        ("Decision", "What does it cost or require?", "Pricing, scope, plans, or onboarding details", "Choose a plan or contact sales"),
        ("Close", "What is the next step?", "Clear summary of the offer", "Start or book"),
    ],
    "gaming": [
        ("Hero", "What is the game?", "Original key art or actual gameplay", "Wishlist, buy, or play"),
        ("World", "What makes this world distinct?", "Original setting, characters, or environment", "Explore the world"),
        ("Gameplay", "What will the player do?", "Actual gameplay or a truthful mechanic demonstration", "Watch gameplay"),
        ("Details", "What should the player know?", "Platforms, modes, release details, or supported features", "See availability"),
        ("Close", "Where can the player get it?", "Approved launch art and platform details", "Play or wishlist"),
    ],
    "tech": [
        ("Hero", "What is the device and what does it do?", "The physical product at a useful scale", "Explore the product"),
        ("Use", "How is it used?", "Real use in a relevant environment", "See it in use"),
        ("Details", "What is it made of or how does it work?", "Parts, materials, engineering, or a truthful diagram", "Explore details"),
        ("Specifications", "Will it fit the visitor's needs?", "Confirmed specifications and compatibility", "Compare or inquire"),
        ("Close", "How can the visitor get it?", "Product and availability details", "Buy or contact"),
    ],
    "product": [
        ("Hero", "What is the product?", "Clear product photography or an accurate render", "Shop or explore"),
        ("Use", "How does it fit into the buyer's life?", "Product in a relevant context", "See options"),
        ("Materials", "What makes this product?", "Real material, construction, or finish details", "View details"),
        ("Options", "Which version is right?", "Verified sizes, colours, variants, and specifications", "Choose a variant"),
        ("Close", "What is the buying step?", "Delivery, returns, price, or availability details", "Buy or inquire"),
    ],
    "service": [
        ("Hero", "What service is offered and to whom?", "Real work, people, or an outcome", "Book a consultation or contact"),
        ("Service", "What is included?", "Specific deliverables and scope", "Explore the service"),
        ("Process", "How does the work happen?", "A clear process or real project workflow", "Discuss a project"),
        ("Proof", "What evidence supports the offer?", "Approved case study, real work, or verified credentials", "See the work"),
        ("Close", "How does the visitor begin?", "Clear next step and contact route", "Book or inquire"),
    ],
    "place": [
        ("Hero", "What is the place and why visit?", "A real view of the place or its setting", "Visit, book, or get directions"),
        ("Offer", "What can visitors experience?", "Menu, rooms, products, services, or activities", "View the offer"),
        ("Place", "What is the atmosphere and location?", "Interior, exterior, neighbourhood, or real surroundings", "Plan a visit"),
        ("Practical details", "When and how can visitors come?", "Confirmed hours, address, booking, and access details", "Book or contact"),
        ("Close", "What should the visitor do next?", "A final view and useful visit detail", "Book or visit"),
    ],
}


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate a screen-by-screen website plan.")
    parser.add_argument("--type", required=True, choices=sorted(PAGE_PLANS), help="Business/page kind.")
    parser.add_argument("--name", default="Project name", help="Business or product name.")
    parser.add_argument("--audience", default="TODO: identify the visitor.", help="Primary audience.")
    parser.add_argument("--offer", default="TODO: state the real offer.", help="What is being offered.")
    parser.add_argument("--action", default="TODO: define the primary conversion.", help="Primary visitor action.")
    parser.add_argument("--proof", default="TODO: add one verified fact.", help="Strongest confirmed proof point.")
    parser.add_argument("--out", help="Optional Markdown output path.")
    args = parser.parse_args()

    lines = [
        "# Website plan: %s" % args.name,
        "",
        "Page kind: %s" % args.type,
        "Audience: %s" % args.audience,
        "Offer: %s" % args.offer,
        "Primary action: %s" % args.action,
        "Confirmed proof: %s" % args.proof,
        "",
        "## Facts and assets",
        "- Confirmed facts: TODO",
        "- Approved brand assets: TODO",
        "- Customer-owned photographs / screenshots: TODO",
        "- Missing items and stand-ins: TODO",
        "- Claims that must not be made: TODO",
        "",
        "## Screen plan",
        "| Screen | Visitor question | Message to write | Visual proof | Action |",
        "|---|---|---|---|---|",
    ]
    for title, question, visual, action in PAGE_PLANS[args.type]:
        lines.append("| %s | %s | TODO | %s | %s |" % (title, question, visual, action))
    lines.extend([
        "",
        "## Visual system",
        "- Palette and reason it fits the brand: TODO",
        "- Typography and type scale: TODO",
        "- Content grid and breakpoints: TODO",
        "- Button, link, card, and form styles: TODO",
        "- Motion budget and reduced-motion behavior: TODO",
        "",
        "## Validation",
        "- Static audit: TODO",
        "- Browser sizes: 1440, 1024, 768, 390, 320 px",
        "- Links, controls, and form states: TODO",
        "- Accessibility and reduced motion: TODO",
        "- Performance and console: TODO",
        "",
        "Do not invent facts to fill TODOs. Remove sections that do not answer a real visitor question.",
        "",
    ])
    output = "\n".join(lines)
    if args.out:
        destination = Path(args.out).expanduser().resolve()
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_text(output, encoding="utf-8")
        print("Wrote %s" % destination)
    else:
        print(output, end="")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
