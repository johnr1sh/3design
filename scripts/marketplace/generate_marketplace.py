#!/usr/bin/env python3
"""Generate the marketplace index from the plugin packages in plugins/."""

import json
from pathlib import Path
from typing import Any

REPOSITORY_URL = "https://github.com/johnr1sh/3design"
MARKETPLACE_NAME = "3design"
MARKETPLACE_DESCRIPTION = (
    "A focused collection of 3D, WebGL, animation, interaction, and modern web design plugins."
)


class MarketplaceGenerator:
    def __init__(self, repo_root: Path):
        self.repo_root = repo_root
        self.plugins_dir = repo_root / "plugins"
        self.marketplace_file = repo_root / ".claude-plugin" / "marketplace.json"

    def generate(self) -> None:
        """Build the marketplace manifest from current plugin manifests."""
        print("\nGenerating 3Design marketplace manifest...\n")
        plugins: list[dict[str, Any]] = []
        counts = {"individual": 0, "bundle": 0}

        for group, category in (("individual", "individual"), ("bundles", "bundle")):
            group_dir = self.plugins_dir / group
            if not group_dir.exists():
                continue

            for plugin_dir in sorted(path for path in group_dir.iterdir() if path.is_dir()):
                manifest_path = plugin_dir / ".claude-plugin" / "plugin.json"
                if not manifest_path.exists():
                    raise FileNotFoundError(f"Missing plugin manifest: {manifest_path}")

                manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
                metadata = manifest.get("metadata", {})
                name = manifest.get("name")
                if not name:
                    raise ValueError(f"Plugin manifest has no name: {manifest_path}")
                if name != plugin_dir.name:
                    raise ValueError(
                        f"Plugin name mismatch in {manifest_path}: {name!r} != {plugin_dir.name!r}"
                    )

                entry = {
                    "name": name,
                    "source": f"./plugins/{group}/{plugin_dir.name}",
                    "description": manifest.get("description", ""),
                    "displayName": manifest.get("displayName", name),
                    "category": metadata.get("category", category),
                    "tags": manifest.get("keywords", []),
                }
                plugins.append(entry)
                counts[category] += 1
                print(f"  Added {name} ({category})")

        marketplace = {
            "$schema": "https://anthropic.com/claude-code/marketplace.schema.json",
            "name": MARKETPLACE_NAME,
            "description": MARKETPLACE_DESCRIPTION,
            "owner": {"name": "3Design", "url": REPOSITORY_URL},
            "plugins": plugins,
        }

        self.marketplace_file.parent.mkdir(parents=True, exist_ok=True)
        self.marketplace_file.write_text(
            json.dumps(marketplace, indent=2, ensure_ascii=False) + "\n",
            encoding="utf-8",
        )

        print("\nMarketplace manifest generated.")
        print(f"  Individual plugins: {counts['individual']}")
        print(f"  Bundles:            {counts['bundle']}")
        print(f"  Total:              {len(plugins)}\n")


def main() -> None:
    repo_root = Path(__file__).resolve().parents[2]
    MarketplaceGenerator(repo_root).generate()


if __name__ == "__main__":
    main()
