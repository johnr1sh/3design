# Plugin catalog

3Design is a Claude Code marketplace for web-based 3D, animation, interaction, and interface design. The catalog contains **24 individual plugins** and **5 bundles**.

## Install

Register the marketplace:

```bash
/plugin marketplace add johnr1sh/3design
```

Install a plugin by its marketplace name:

```bash
/plugin install threejs-webgl@3design
/plugin install core-3d-animation@3design
```

The marketplace name is `3design`. After installing, Claude Code keeps the plugin in its plugin cache and can refresh it with marketplace updates.

## Individual plugins

### Core 3D & animation

| Plugin | Focus |
|---|---|
| `threejs-webgl` | Three.js, WebGL/WebGPU scenes, materials, lighting, and interactive 3D. |
| `gsap-scrolltrigger` | GSAP timelines, scroll-driven motion, and animation sequencing. |
| `react-three-fiber` | Declarative Three.js experiences built with React Three Fiber. |
| `motion-framer` | React motion, gestures, transitions, and layout animation. |
| `babylonjs-engine` | Babylon.js scenes, meshes, game workflows, and real-time rendering. |

### Extended 3D & scroll

| Plugin | Focus |
|---|---|
| `aframe-webxr` | A-Frame, immersive 3D, WebXR, and spatial experiences. |
| `lightweight-3d-effects` | Lightweight depth, tilt, and decorative 3D effects. |
| `playcanvas-engine` | PlayCanvas engine workflows and interactive 3D applications. |
| `pixijs-2d` | PixiJS rendering, sprites, particles, and 2D graphics. |
| `locomotive-scroll` | Smooth scrolling, parallax, and scroll-linked effects. |
| `barba-js` | Page transitions and lifecycle coordination with Barba.js. |

### Animation & components

| Plugin | Focus |
|---|---|
| `react-spring-physics` | Physics-based spring motion and interactive React animation. |
| `animated-component-libraries` | Reusable animated interface components and component libraries. |
| `scroll-reveal-libraries` | Scroll-triggered reveals and entrance effects. |
| `animejs` | Anime.js timelines, SVG motion, and keyframe animation. |
| `lottie-animations` | Lottie and After Effects animation integration. |

### 3D authoring & motion

| Plugin | Focus |
|---|---|
| `blender-web-pipeline` | Blender-to-web export, glTF assets, and optimization workflows. |
| `spline-interactive` | Spline scenes and interactive 3D integrations. |
| `rive-interactive` | Rive state machines and interactive vector animation. |
| `substance-3d-texturing` | PBR materials, Substance workflows, and web-ready textures. |

### Foundations & design

| Plugin | Focus |
|---|---|
| `web3d-integration-patterns` | Architecture patterns for combining 3D and animation libraries. |
| `modern-web-design` | Interface patterns, responsive design, accessibility, and visual systems. |
| `intentional-design` | Goal-driven design decisions, purposeful UI, pixel-aware responsive execution, functional interactions, and validation. |\n| `design-taste-frontend` | Business-first website direction, screen planning, truthful copy, visual proof, restrained motion, and launch validation. |

## Bundles

Bundles package related skills, commands, and specialist agents together. Choose one when a project uses several tools from the same area.

| Bundle | Includes | Best suited to |
|---|---|---|
| `core-3d-animation` | Three.js, GSAP, React Three Fiber, Motion, Babylon.js | 3D-led websites, product experiences, and animation systems. |
| `extended-3d-scroll` | A-Frame, lightweight 3D effects, PlayCanvas, PixiJS, Locomotive Scroll, Barba.js | Immersive graphics, scrolling experiences, and page transitions. |
| `animation-components` | React Spring, animated components, scroll reveals, Anime.js, Lottie | Motion systems and animated user interfaces. |
| `authoring-motion` | Blender, Spline, Rive, Substance 3D | 3D asset creation, texturing, and interactive motion pipelines. |
| `meta-skills` | Web3D integration patterns, modern web design, intentional design, and Taste Frontend Design | Technical direction and cross-library design decisions. |

## Commands and agents

Plugin commands use the plugin namespace followed by the command file name, separated by a colon. For example:

```text
/threejs-webgl:setup_scene
/gsap-scrolltrigger:generate_animation
/react-three-fiber:component_generator
```

Commands and agents are listed in each plugin's `commands/` and `agents/` directories. In a bundle, the bundle name is the namespace and the command file name becomes the command name.

Agents are available to Claude Code as namespaced specialist agents, for example `threejs-webgl:threejs-webgl-architect`. Claude Code selects agents based on the task and the agent description, or they can be invoked explicitly through supported agent workflows.

## Develop and validate

The editable skill sources live in `.claude/skills/`. Plugin distributions live in `plugins/`. After changing a source skill, regenerate the relevant individual plugin and any bundle that includes it, then rebuild the marketplace manifest and validate the repository.

```bash
# Rebuild an individual plugin
python scripts/marketplace/generate_plugin.py threejs-webgl

# Rebuild all individual plugins
python scripts/marketplace/generate_plugin.py --all

# Rebuild one bundle or all bundles
python scripts/marketplace/generate_bundle.py core-3d-animation
python scripts/marketplace/generate_bundle.py --all

# Rebuild and validate the marketplace
python scripts/marketplace/generate_marketplace.py
python scripts/marketplace/validate_marketplace.py
```

For the full workflow and repository layout, see [docs/development.md](docs/development.md) and [docs/architecture.md](docs/architecture.md).

## References

- [Claude Code plugin marketplaces](https://code.claude.com/docs/en/plugins/create-marketplace)
- [Plugin manifest reference](https://code.claude.com/docs/en/plugins/manifest-reference)
- [Marketplace manifest reference](https://code.claude.com/docs/en/plugins/marketplace-reference)
