# Development workflow

Use this workflow when adding or updating a skill, plugin, or bundle.

## Requirements

- Python 3.10 or newer for the repository scripts.
- Claude Code CLI for end-to-end marketplace validation and installation tests.

The marketplace generation and validation scripts use the Python standard library. The public website is a framework-free static site; its JavaScript syntax is checked in CI.

## Update a skill

1. Edit the source in `.claude/skills/<skill-name>/`.
2. Validate its frontmatter and naming rules.
3. Rebuild its individual plugin.
4. Rebuild every bundle that includes that skill.
5. Regenerate the marketplace manifest.
6. Run the repository validator and review the generated diff.

Example for `threejs-webgl`:

```bash
python .claude/skills/skill-creator/scripts/quick_validate.py .claude/skills/threejs-webgl
python scripts/marketplace/generate_plugin.py threejs-webgl
python scripts/marketplace/generate_bundle.py core-3d-animation
python scripts/marketplace/generate_marketplace.py
python scripts/marketplace/validate_marketplace.py
```

## Validate all skills

```bash
set -e
for skill in .claude/skills/*/; do
  python .claude/skills/skill-creator/scripts/quick_validate.py "$skill"
done
python scripts/marketplace/validate_marketplace.py
```

`skill-creator` is included in the source validation loop. It is a maintenance utility, not one of the 24 distributable skills.

## Validate Claude Code plugin manifests

The repository validator checks JSON, marketplace source paths, plugin names, component paths, and skill package archives. The Claude Code CLI remains the authoritative check for the current plugin schema. When the CLI is available, run:

```bash
claude plugin validate .
claude plugin validate plugins/individual/threejs-webgl
claude plugin validate plugins/bundles/core-3d-animation
```

Install locally to test actual loading and command discovery:

```bash
claude plugin marketplace add .
claude plugin install threejs-webgl@3design
claude plugin list
```

Remove the local marketplace after testing with `claude plugin marketplace remove 3design` if it is no longer needed.

## Add a new skill

1. Initialize it with `.claude/skills/skill-creator/scripts/init_skill.py`.
2. Write a focused `SKILL.md` with valid YAML frontmatter.
3. Add only useful scripts, references, and starter assets.
4. Run `quick_validate.py` and `package_skill.py`.
5. Add category metadata to `generate_plugin.py` and update the relevant bundle definition in `generate_bundle.py`. Taste Frontend Design uses the `design` category and belongs in `meta-skills`.
6. Generate the plugin and marketplace index.
7. Update `README.md`, `MARKETPLACE.md`, and the bundle list if counts or categories changed.

## Release checklist

- [ ] All source skills pass validation.
- [ ] Every marketplace entry resolves to an existing plugin directory.
- [ ] Every plugin name matches its `plugin.json` name.
- [ ] Every referenced skill, command, and agent path exists.
- [ ] Plugin archives contain `SKILL.md` at the archive root.
- [ ] No temporary files or Python cache files are included.
- [ ] The marketplace installs and loads in Claude Code.
- [ ] Documentation and bundle membership match the manifest.
