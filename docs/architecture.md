# Repository architecture

3Design keeps editable skill sources separate from the packages used to distribute them. This prevents the source material, generated plugin copies, and platform exports from being mixed together.

## Directory map

| Path | Purpose | Change policy |
|---|---|---|
| `.claude/skills/` | Canonical skill sources and downloadable `.zip` skill packages. | Edit source skill folders here. |
| `plugins/individual/` | Installable plugins, one per skill. Includes each skill plus commands and agents. | Regenerate from the source skill after changes. |
| `plugins/bundles/` | Multi-skill plugin packages with aggregated commands and agents. | Regenerate after changing any included skill or individual plugin. |
| `.claude-plugin/marketplace.json` | Public index of the 29 plugins and their relative source paths. | Generate with the marketplace script; review before committing. |
| `index.html`, `styles.css`, `app.js` | Public-facing static website for the 3Design collection. | Keep catalogue data aligned with the marketplace manifest. |
| `.factory/skills/` | Factory-compatible skill copies. | Treat as platform export, not canonical source. |
| `.factory/droids/` | Factory specialist-agent definitions. | Maintain for the Factory export. |
| `scripts/marketplace/` | Plugin generation, manifest repair, and validation utilities. | Keep paths aligned with the repository layout. |
| `docs/` | Architecture and contributor workflow. | Update when repository conventions change. |

## Source and build flow

```text
.claude/skills/<skill>/
        │
        ├── generate_plugin.py
        │       └── plugins/individual/<skill>/
        │
        └── generate_bundle.py (copies selected plugin skills and commands)
                └── plugins/bundles/<bundle>/

plugins/individual + plugins/bundles
        │
        └── generate_marketplace.py
                └── .claude-plugin/marketplace.json
```

The `.claude/skills/` tree is the editable source for the Claude skill content. The `plugins/` tree is the marketplace distribution. Avoid hand-editing copied `skills/` content inside plugin packages: update the source skill and regenerate the output instead.

## Plugin layout

Each plugin is a self-contained Claude Code plugin:

```text
plugin-name/
├── .claude-plugin/
│   └── plugin.json
├── skills/
│   └── skill-name/
│       └── SKILL.md
├── commands/
│   └── command_name.md
└── agents/
    └── specialist.md
```

`plugin.json` points to the component paths. Skill directories are discovered under `skills/`; command markdown files are declared as a list; agent markdown files are declared as a list of file paths.

## Marketplace paths

The marketplace manifest is stored at `.claude-plugin/marketplace.json`, but each plugin `source` path is relative to the repository root, not the `.claude-plugin/` directory. Current sources therefore begin with `./plugins/individual/` or `./plugins/bundles/`.

## Counts

The current distribution contains 24 individual plugins, 5 bundles, and 24 source skill packages. The `skill-creator` directory is a development utility and is not distributed as a plugin.
