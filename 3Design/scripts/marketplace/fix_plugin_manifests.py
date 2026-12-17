#!/usr/bin/env python3
"""Normalize existing plugin manifests to the current Claude Code layout."""

import json
from pathlib import Path


REPOSITORY_URL = "https://github.com/johnr1sh/3design"
CATEGORY_BY_SKILL = {
    "threejs-webgl": "3d-graphics",
    "gsap-scrolltrigger": "animation",
    "react-three-fiber": "3d-graphics",
    "motion-framer": "animation",
    "babylonjs-engine": "3d-graphics",
    "aframe-webxr": "3d-graphics",
    "lightweight-3d-effects": "3d-graphics",
    "playcanvas-engine": "3d-graphics",
    "pixijs-2d": "2d-graphics",
    "locomotive-scroll": "scroll",
    "barba-js": "transitions",
    "react-spring-physics": "animation",
    "animated-component-libraries": "components",
    "scroll-reveal-libraries": "scroll",
    "animejs": "animation",
    "lottie-animations": "animation",
    "blender-web-pipeline": "3d-authoring",
    "spline-interactive": "3d-authoring",
    "rive-interactive": "animation",
    "substance-3d-texturing": "3d-authoring",
    "web3d-integration-patterns": "integration",
    "modern-web-design": "design",
}


def fix_plugin_manifest(plugin_dir: Path) -> None:
    manifest_path = plugin_dir / ".claude-plugin" / "plugin.json"
    manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
    name = manifest.get("name", plugin_dir.name)
    metadata = manifest.get("metadata") if isinstance(manifest.get("metadata"), dict) else {}

    manifest.pop("category", None)
    old_includes = manifest.pop("includes", None)
    manifest.pop("bundle", None)

    if plugin_dir.parent.name == "bundles":
        metadata["category"] = "bundle"
        if old_includes:
            metadata["includes"] = old_includes
    else:
        category = CATEGORY_BY_SKILL.get(name)
        if category:
            metadata["category"] = category
        elif not metadata.get("category"):
            metadata["category"] = "general"
    manifest["metadata"] = metadata

    manifest["skills"] = "./skills/"
    manifest["commands"] = [f"./commands/{file.name}" for file in sorted((plugin_dir / "commands").glob("*.md"))]
    manifest["agents"] = [f"./agents/{file.name}" for file in sorted((plugin_dir / "agents").glob("*.md"))]
    manifest.setdefault("displayName", name.replace("-", " ").title())
    manifest.setdefault("author", {"name": "3Design", "url": REPOSITORY_URL})
    manifest.setdefault("repository", REPOSITORY_URL)
    manifest.setdefault("homepage", f"{REPOSITORY_URL}/tree/main/{plugin_dir.as_posix()}")

    manifest_path.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Updated {plugin_dir.relative_to(plugin_dir.parents[2])}")


def main() -> None:
    repo_root = Path(__file__).resolve().parents[2]
    for group in ("individual", "bundles"):
        group_dir = repo_root / "plugins" / group
        for plugin_dir in sorted(path for path in group_dir.iterdir() if path.is_dir()):
            if (plugin_dir / ".claude-plugin" / "plugin.json").is_file():
                fix_plugin_manifest(plugin_dir)


if __name__ == "__main__":
    main()
