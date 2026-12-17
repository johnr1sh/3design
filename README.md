<div align="center">
  <img src="assets/3design-mark.svg" width="76" height="76" alt="3Design geometric mark" />
  <h1>3Design</h1>
  <p><strong>A practical toolkit for 3D, motion, and modern web experiences.</strong></p>
  <p><a href="https://3design-eight.vercel.app">Visit the official 3Design website ↗</a></p>
  <p>24 source skills · 29 installable plugins · 5 curated bundles</p>
</div>

---

3Design brings specialist knowledge, working patterns, reusable examples, and project helpers into Claude Code. Use a single plugin for a focused task, or install a bundle when a project spans several technologies.

## Get started

Add the public marketplace once:

```text
/plugin marketplace add johnr1sh/3design
```

Install a focused plugin or a complete bundle:

```text
/plugin install threejs-webgl@3design
/plugin install core-3d-animation@3design
```

Browse the full list in the [plugin catalog](MARKETPLACE.md). For local development, validation, and release steps, see [Development](docs/development.md).

## The collection

| Area | Focus | Individual plugins | Bundle |
|---|---|---|---|
| **Core 3D & animation** | WebGL/WebGPU, React 3D, timelines, and motion | `threejs-webgl` · `gsap-scrolltrigger` · `react-three-fiber` · `motion-framer` · `babylonjs-engine` | `core-3d-animation` |
| **Extended 3D & scroll** | WebXR, game engines, 2D graphics, smooth scrolling, and transitions | `aframe-webxr` · `lightweight-3d-effects` · `playcanvas-engine` · `pixijs-2d` · `locomotive-scroll` · `barba-js` | `extended-3d-scroll` |
| **Animation & components** | Spring motion, UI components, scroll reveals, Anime.js, and Lottie | `react-spring-physics` · `animated-component-libraries` · `scroll-reveal-libraries` · `animejs` · `lottie-animations` | `animation-components` |
| **3D authoring & motion** | Blender, Spline, Rive, and Substance 3D workflows | `blender-web-pipeline` · `spline-interactive` · `rive-interactive` · `substance-3d-texturing` | `authoring-motion` |
| **Foundations & design** | Cross-library architecture, intentional design, modern interface design, and taste-led website direction | `web3d-integration-patterns` · `modern-web-design` · `intentional-design` · `design-taste-frontend` | `meta-skills` |

## What a plugin includes

Each plugin is a self-contained package with a skill, domain-specific commands, and specialist agents. The skill provides the deeper guidance; commands help start repeatable tasks; agents provide focused expertise for larger work.

Plugin commands use Claude Code's namespaced format. For example, `threejs-webgl` exposes `/threejs-webgl:setup_scene`. See the [command guide](MARKETPLACE.md#commands-and-agents) for details.

## Repository map

```text
.claude/skills/       Source skills and individual .zip exports
plugins/              Installable marketplace plugins
  individual/         24 focused plugins
  bundles/            5 multi-skill bundles
.factory/             Factory skills and specialist droids
scripts/marketplace/  Generation and validation tools
docs/                 Architecture and maintenance guides
```

The [architecture guide](docs/architecture.md) explains which directories are editable sources and which are generated distributions.

## Documentation

- [Plugin catalog and installation](MARKETPLACE.md)
- [Repository architecture](docs/architecture.md)
- [Development and validation](docs/development.md)
- [Claude Code repository guidance](CLAUDE.md)
- [Factory droid catalog](.factory/README.md)

## Validation

Run the repository checks before submitting a change:

```bash
python scripts/marketplace/validate_marketplace.py
for skill in .claude/skills/*/; do
  python .claude/skills/skill-creator/scripts/quick_validate.py "$skill"
done
```

The marketplace validator checks plugin sources, manifests, component paths, skill packages, and repository structure. CI runs it on pushes and pull requests.

---

<sub>Maintained in <a href="https://github.com/johnr1sh/3design">johnr1sh/3design</a>.</sub>
