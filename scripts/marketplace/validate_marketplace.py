#!/usr/bin/env python3
"""Validate the 3Design marketplace, plugin manifests, and skill packages."""

from __future__ import annotations

import json
import re
import sys
import zipfile
from pathlib import Path
from typing import Any


class MarketplaceValidator:
    def __init__(self, repo_root: Path) -> None:
        self.repo_root = repo_root.resolve()
        self.marketplace_path = self.repo_root / ".claude-plugin" / "marketplace.json"
        self.errors: list[str] = []
        self.warnings: list[str] = []
        self.plugin_count = 0
        self.individual_count = 0
        self.bundle_count = 0
        self.command_count = 0
        self.agent_count = 0
        self.skill_count = 0
        self.archive_count = 0

    def validate(self) -> bool:
        print("\n3Design repository validation\n")
        marketplace = self._load_marketplace()
        if marketplace is not None:
            self._validate_marketplace(marketplace)
            self._validate_skill_sources()
            self._validate_repository_hygiene()
        self._print_summary()
        return not self.errors

    def _load_marketplace(self) -> dict[str, Any] | None:
        if not self.marketplace_path.is_file():
            self.errors.append("Missing .claude-plugin/marketplace.json")
            return None
        try:
            data = json.loads(self.marketplace_path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            self.errors.append(f"Cannot read marketplace manifest: {exc}")
            return None
        if not isinstance(data, dict):
            self.errors.append("Marketplace manifest must be a JSON object")
            return None
        return data

    def _validate_marketplace(self, marketplace: dict[str, Any]) -> None:
        for field in ("name", "owner", "plugins"):
            if field not in marketplace:
                self.errors.append(f"Marketplace is missing required field: {field}")
        if marketplace.get("name") != "3design":
            self.errors.append("Marketplace name must remain '3design' for install commands")
        owner = marketplace.get("owner", {})
        if not isinstance(owner, dict) or not owner.get("name"):
            self.errors.append("Marketplace owner.name must be provided")
        elif not owner.get("url"):
            self.warnings.append("Marketplace owner.url is recommended")

        entries = marketplace.get("plugins", [])
        if not isinstance(entries, list):
            self.errors.append("Marketplace plugins must be an array")
            return

        seen: set[str] = set()
        for entry in entries:
            if not isinstance(entry, dict):
                self.errors.append("Each marketplace plugin entry must be an object")
                continue
            name = entry.get("name")
            source = entry.get("source")
            if not isinstance(name, str) or not name:
                self.errors.append("Marketplace plugin entry has no valid name")
                continue
            if name in seen:
                self.errors.append(f"Duplicate marketplace plugin name: {name}")
            seen.add(name)
            if not re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9._-]*", name):
                self.errors.append(f"Invalid marketplace plugin name: {name}")
            plugin_dir = self._resolve_relative_path(source, f"plugin '{name}' source")
            if plugin_dir is None:
                continue
            self._validate_plugin(name, plugin_dir)
            if plugin_dir.parent.name == "individual":
                self.individual_count += 1
            elif plugin_dir.parent.name == "bundles":
                self.bundle_count += 1
            else:
                self.warnings.append(f"Plugin '{name}' is stored outside the standard plugin folders")

        self.plugin_count = len(seen)
        if self.plugin_count != 27:
            self.errors.append(f"Expected 27 marketplace entries (22 individual + 5 bundles), found {self.plugin_count}")
        if self.individual_count != 22:
            self.errors.append(f"Expected 22 individual plugins, found {self.individual_count}")
        if self.bundle_count != 5:
            self.errors.append(f"Expected 5 bundles, found {self.bundle_count}")

    def _validate_plugin(self, entry_name: str, plugin_dir: Path) -> None:
        manifest_path = plugin_dir / ".claude-plugin" / "plugin.json"
        if not manifest_path.is_file():
            self.errors.append(f"Plugin '{entry_name}' is missing .claude-plugin/plugin.json")
            return
        try:
            manifest = json.loads(manifest_path.read_text(encoding="utf-8"))
        except (OSError, json.JSONDecodeError) as exc:
            self.errors.append(f"Plugin '{entry_name}' has an invalid plugin.json: {exc}")
            return

        if manifest.get("name") != entry_name:
            self.errors.append(
                f"Plugin name mismatch: marketplace '{entry_name}', manifest '{manifest.get('name')}'"
            )
        for field in ("version", "description"):
            if not manifest.get(field):
                self.errors.append(f"Plugin '{entry_name}' is missing manifest field '{field}'")

        legacy_fields = {"category", "bundle", "includes"}.intersection(manifest)
        if legacy_fields:
            self.errors.append(
                f"Plugin '{entry_name}' has unsupported top-level fields: {', '.join(sorted(legacy_fields))}"
            )
        metadata = manifest.get("metadata", {})
        if not isinstance(metadata, dict) or not metadata.get("category"):
            self.errors.append(f"Plugin '{entry_name}' must declare metadata.category")
        elif metadata["category"] != "bundle" and not isinstance(metadata["category"], str):
            self.errors.append(f"Plugin '{entry_name}' metadata.category must be a string")

        skills_paths = self._as_path_list(manifest.get("skills"))
        if not skills_paths:
            self.errors.append(f"Plugin '{entry_name}' does not declare any skill paths")
        else:
            found_skill = False
            for raw_path in skills_paths:
                path = self._resolve_plugin_component(plugin_dir, raw_path, entry_name, "skills")
                if path is None:
                    continue
                skill_files = [path / "SKILL.md"] if (path / "SKILL.md").is_file() else [
                    child / "SKILL.md" for child in path.iterdir() if child.is_dir()
                ] if path.is_dir() else []
                skill_files = [file for file in skill_files if file.is_file()]
                if not skill_files:
                    self.errors.append(f"Plugin '{entry_name}' skill path has no SKILL.md: {raw_path}")
                else:
                    found_skill = True
            if found_skill:
                self.skill_count += 1

        for field in ("commands", "agents"):
            paths = self._as_path_list(manifest.get(field))
            if not paths:
                self.errors.append(f"Plugin '{entry_name}' has no declared {field}")
                continue
            for raw_path in paths:
                path = self._resolve_plugin_component(plugin_dir, raw_path, entry_name, field)
                if path is None:
                    continue
                if path.is_dir():
                    if field == "agents":
                        self.errors.append(f"Plugin '{entry_name}' agents must be explicit markdown files, not a directory")
                    else:
                        self.command_count += len(list(path.glob("*.md")))
                elif path.is_file() and path.suffix == ".md":
                    if field == "commands":
                        self.command_count += 1
                        self._validate_command_namespace(path, entry_name)
                    else:
                        self.agent_count += 1
                else:
                    self.errors.append(f"Plugin '{entry_name}' {field} path is not a markdown file: {raw_path}")

    def _validate_command_namespace(self, command_path: Path, plugin_name: str) -> None:
        try:
            first_line = command_path.read_text(encoding="utf-8").splitlines()[0]
        except (OSError, UnicodeDecodeError, IndexError):
            self.errors.append(f"Plugin '{plugin_name}' has an unreadable command: {command_path.name}")
            return
        if not re.fullmatch(rf"# /{re.escape(plugin_name)}:[A-Za-z0-9_-]+", first_line):
            self.errors.append(
                f"Plugin '{plugin_name}' command must use its namespace: {command_path.relative_to(self.repo_root)}"
            )

    def _resolve_relative_path(self, raw_path: Any, label: str) -> Path | None:
        if not isinstance(raw_path, str) or not raw_path.startswith("./"):
            self.errors.append(f"{label} must be a relative path beginning with './'")
            return None
        parts = Path(raw_path[2:]).parts
        if ".." in parts:
            self.errors.append(f"{label} must not contain '..': {raw_path}")
            return None
        target = (self.repo_root / Path(*parts)).resolve()
        if self.repo_root not in target.parents:
            self.errors.append(f"{label} escapes repository root: {raw_path}")
            return None
        if not target.is_dir():
            self.errors.append(f"{label} does not exist: {raw_path}")
            return None
        return target

    def _resolve_plugin_component(
        self, plugin_dir: Path, raw_path: Any, plugin_name: str, field: str
    ) -> Path | None:
        if not isinstance(raw_path, str) or not raw_path.startswith("./"):
            self.errors.append(f"Plugin '{plugin_name}' {field} paths must start with './': {raw_path!r}")
            return None
        parts = Path(raw_path[2:]).parts
        if ".." in parts:
            self.errors.append(f"Plugin '{plugin_name}' {field} path escapes plugin root: {raw_path}")
            return None
        target = (plugin_dir / Path(*parts)).resolve()
        if plugin_dir.resolve() not in target.parents:
            self.errors.append(f"Plugin '{plugin_name}' {field} path escapes plugin root: {raw_path}")
            return None
        if not target.exists():
            self.errors.append(f"Plugin '{plugin_name}' references missing {field} path: {raw_path}")
            return None
        return target

    @staticmethod
    def _as_path_list(value: Any) -> list[str]:
        if isinstance(value, str):
            return [value]
        if isinstance(value, list):
            return [item for item in value if isinstance(item, str)]
        if isinstance(value, dict):
            result: list[str] = []
            for item in value.values():
                if isinstance(item, dict) and isinstance(item.get("source"), str):
                    result.append(item["source"])
            return result
        return []

    def _validate_skill_sources(self) -> None:
        source_dir = self.repo_root / ".claude" / "skills"
        source_skills = [path for path in source_dir.iterdir() if path.is_dir() and (path / "SKILL.md").is_file()]
        distributable = [path for path in source_skills if path.name != "skill-creator"]
        self.archive_count = len(list(source_dir.glob("*.zip")))
        if len(distributable) != 22:
            self.errors.append(f"Expected 22 distributable source skills, found {len(distributable)}")
        if self.archive_count != 22:
            self.errors.append(f"Expected 22 packaged skill archives, found {self.archive_count}")

        for skill_dir in source_skills:
            if not (skill_dir / "SKILL.md").is_file():
                self.errors.append(f"Skill source is missing SKILL.md: {skill_dir.relative_to(self.repo_root)}")

        for archive in sorted(source_dir.glob("*.zip")):
            try:
                with zipfile.ZipFile(archive) as package:
                    names = set(package.namelist())
                    corrupt_member = package.testzip()
                if "SKILL.md" not in names:
                    self.errors.append(f"Skill archive must contain SKILL.md at its root: {archive.name}")
                if corrupt_member:
                    self.errors.append(
                        f"Skill archive contains a corrupt member ({corrupt_member}): {archive.name}"
                    )
            except (OSError, zipfile.BadZipFile) as exc:
                self.errors.append(f"Invalid skill archive {archive.name}: {exc}")

    def _validate_repository_hygiene(self) -> None:
        cache_dirs = list(self.repo_root.rglob("__pycache__"))
        bytecode = list(self.repo_root.rglob("*.pyc"))
        if cache_dirs or bytecode:
            self.errors.append("Python cache files are present; remove __pycache__ directories and *.pyc files")

    def _print_summary(self) -> None:
        print("Structure")
        print(f"  Marketplace plugins : {self.plugin_count}")
        print(f"  Individual plugins  : {self.individual_count}")
        print(f"  Bundles             : {self.bundle_count}")
        print(f"  Plugin skill sets   : {self.skill_count}")
        print(f"  Command files       : {self.command_count}")
        print(f"  Agent files         : {self.agent_count}")
        print(f"  Source skill zips   : {self.archive_count}")
        if self.warnings:
            print("\nWarnings")
            for warning in self.warnings:
                print(f"  - {warning}")
        if self.errors:
            print("\nErrors")
            for error in self.errors:
                print(f"  - {error}")
            print(f"\nValidation failed: {len(self.errors)} error(s), {len(self.warnings)} warning(s).")
        else:
            print(f"\nValidation passed with {len(self.warnings)} warning(s).")


def main() -> int:
    repo_root = Path(__file__).resolve().parents[2]
    validator = MarketplaceValidator(repo_root)
    return 0 if validator.validate() else 1


if __name__ == "__main__":
    raise SystemExit(main())
