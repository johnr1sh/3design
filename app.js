(() => {
  "use strict";

  const skills = [
    {name:"Three.js WebGL",slug:"threejs-webgl",group:"3d",label:"3D & graphics",desc:"Build real-time 3D scenes, materials, lighting, and interactive WebGL or WebGPU experiences.",tags:"three js webgl webgpu scene rendering"},
    {name:"React Three Fiber",slug:"react-three-fiber",group:"3d",label:"3D & graphics",desc:"Create declarative 3D experiences in React with reusable scene components and state.",tags:"react three fiber r3f drei react 3d"},
    {name:"Babylon.js",slug:"babylonjs-engine",group:"3d",label:"3D & graphics",desc:"Build full-featured real-time 3D applications, simulations, and browser-based games.",tags:"babylonjs game engine pbr physics webgpu"},
    {name:"A-Frame WebXR",slug:"aframe-webxr",group:"3d",label:"3D & graphics",desc:"Create browser-based VR, AR, and immersive scenes with an HTML-first approach.",tags:"aframe webxr vr ar immersive"},
    {name:"PlayCanvas",slug:"playcanvas-engine",group:"3d",label:"3D & graphics",desc:"Develop interactive 3D applications and browser games with an editor-led workflow.",tags:"playcanvas game webgl webgpu"},
    {name:"Lightweight 3D Effects",slug:"lightweight-3d-effects",group:"3d",label:"3D & graphics",desc:"Add purposeful depth, tilt, and 3D atmosphere without a heavy rendering stack.",tags:"zdog vanta vanilla tilt effects"},
    {name:"PixiJS 2D",slug:"pixijs-2d",group:"3d",label:"2D & graphics",desc:"Render fast 2D scenes, particles, sprites, and canvas-based interactions.",tags:"pixijs 2d canvas sprites particles"},
    {name:"GSAP ScrollTrigger",slug:"gsap-scrolltrigger",group:"motion",label:"Motion",desc:"Choreograph timelines, scroll-driven scenes, parallax, and precise motion sequences.",tags:"gsap animation scrolltrigger timeline"},
    {name:"Framer Motion",slug:"motion-framer",group:"motion",label:"Motion",desc:"Create responsive React motion, gestures, transitions, and animated layout changes.",tags:"motion framer react gestures animation"},
    {name:"React Spring",slug:"react-spring-physics",group:"motion",label:"Motion",desc:"Bring natural spring physics, gestures, and fluid movement into interactive interfaces.",tags:"react spring popmotion physics gestures"},
    {name:"Anime.js",slug:"animejs",group:"motion",label:"Motion",desc:"Build expressive timelines, staggered sequences, and SVG or DOM animations.",tags:"animejs svg timeline keyframes"},
    {name:"Lottie",slug:"lottie-animations",group:"motion",label:"Motion",desc:"Bring designer-made After Effects animations into web and React experiences.",tags:"lottie after effects json bodymovin"},
    {name:"Rive",slug:"rive-interactive",group:"interaction",label:"Interaction",desc:"Create interactive vector experiences driven by state machines and runtime inputs.",tags:"rive state machine vector interactive"},
    {name:"Scroll Reveal Libraries",slug:"scroll-reveal-libraries",group:"interaction",label:"Interaction",desc:"Add lightweight, scroll-triggered reveals to content-led websites and landing pages.",tags:"aos scroll reveal intersection observer"},
    {name:"Locomotive Scroll",slug:"locomotive-scroll",group:"interaction",label:"Scroll & navigation",desc:"Coordinate smooth scrolling, parallax, and scroll-linked page behavior.",tags:"locomotive smooth scroll parallax"},
    {name:"Barba.js",slug:"barba-js",group:"interaction",label:"Scroll & navigation",desc:"Create connected page transitions and coordinate navigation lifecycle events.",tags:"barba transitions routing navigation"},
    {name:"Blender Web Pipeline",slug:"blender-web-pipeline",group:"authoring",label:"3D authoring",desc:"Prepare, optimize, and export Blender assets for real-time web rendering.",tags:"blender gltf glb export optimization"},
    {name:"Spline",slug:"spline-interactive",group:"authoring",label:"3D authoring",desc:"Design interactive 3D scenes visually and bring them into web experiences.",tags:"spline no code scene visual editor"},
    {name:"Substance 3D",slug:"substance-3d-texturing",group:"authoring",label:"3D authoring",desc:"Create production-ready PBR materials and optimize textures for real-time 3D.",tags:"substance painter pbr materials texturing"},
    {name:"Animated Component Libraries",slug:"animated-component-libraries",group:"interaction",label:"Components",desc:"Choose and adapt reusable animated UI components for real product interfaces.",tags:"magic ui react bits shadcn components"},
    {name:"Modern Web Design",slug:"modern-web-design",group:"foundation",label:"Design",desc:"Make informed decisions about interface systems, accessibility, performance, and visual patterns.",tags:"design ui ux accessibility performance"},
    {name:"Web3D Integration Patterns",slug:"web3d-integration-patterns",group:"foundation",label:"Foundations",desc:"Connect 3D engines and motion systems with sound architecture and performance trade-offs.",tags:"web3d integration architecture three gsap"},
    {name:"Intentional Design",slug:"intentional-design",group:"foundation",label:"Foundations",desc:"Keep every design and implementation decision tied to the goal, then verify the result.",tags:"intentional design ux responsive validation quality"}
  ];

  const bundles = [
    {name:"Core 3D & Animation",slug:"core-3d-animation",desc:"A strong foundation for immersive sites, 3D showcases, and expressive motion.",count:"05 skills",items:["Three.js WebGL","GSAP ScrollTrigger","React Three Fiber","Framer Motion","Babylon.js"]},
    {name:"Extended 3D & Scroll",slug:"extended-3d-scroll",desc:"For spatial experiences, interactive graphics, and connected page journeys.",count:"06 skills",items:["A-Frame WebXR","Lightweight 3D Effects","PlayCanvas","PixiJS 2D","Locomotive Scroll","Barba.js"]},
    {name:"Animation & Components",slug:"animation-components",desc:"Build expressive interfaces from motion systems and reusable components.",count:"05 skills",items:["React Spring","Animated Component Libraries","Scroll Reveal Libraries","Anime.js","Lottie"]},
    {name:"3D Authoring & Motion",slug:"authoring-motion",desc:"Take an asset from creation and material work to an interactive web scene.",count:"04 skills",items:["Blender Web Pipeline","Spline","Rive","Substance 3D"]},
    {name:"Meta Skills",slug:"meta-skills",desc:"Make the bigger decisions: integration, design direction, and quality.",count:"03 skills",items:["Web3D Integration Patterns","Modern Web Design","Intentional Design"]}
  ];

  const grid = document.getElementById("skill-grid");
  const bundleGrid = document.getElementById("bundle-grid");
  const search = document.getElementById("skill-search");
  const results = document.getElementById("results-count");
  const empty = document.getElementById("empty-state");
  const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
  let activeFilter = "all";

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"
  }[char]));

  function skillCard(skill, index) {
    const source = "https://github.com/johnr1sh/3design/blob/main/.claude/skills/" + skill.slug + "/SKILL.md";
    const command = "/plugin install " + skill.slug + "@3design";
    return \`<article class="skill-card" data-reveal>
      <div class="skill-card-top"><span>\${escapeHtml(skill.label)}</span><span class="skill-number">\${String(index + 1).padStart(2,"0")}</span></div>
      <h3>\${escapeHtml(skill.name)}</h3>
      <p>\${escapeHtml(skill.desc)}</p>
      <div class="skill-card-bottom">
        <a class="skill-source" href="\${source}" target="_blank" rel="noreferrer">Read skill <span aria-hidden="true">↗</span></a>
        <button class="skill-install" type="button" data-copy="\${command}" aria-label="Copy install command for \${escapeHtml(skill.name)}">+ Install</button>
      </div>
    </article>\`;
  }

  function renderSkills() {
    const query = search.value.trim().toLowerCase();
    const visible = skills.filter(skill => {
      const matchesFilter = activeFilter === "all" || skill.group === activeFilter;
      const haystack = [skill.name, skill.label, skill.desc, skill.tags].join(" ").toLowerCase();
      return matchesFilter && (!query || haystack.includes(query));
    });
    grid.innerHTML = visible.map(skillCard).join("");
    results.textContent = visible.length + (visible.length === 1 ? " skill" : " skills");
    empty.hidden = visible.length !== 0;
    grid.hidden = visible.length === 0;
    observeReveals(grid);
  }

  function renderBundles() {
    bundleGrid.innerHTML = bundles.map((bundle, index) => {
      const command = "/plugin install " + bundle.slug + "@3design";
      return \`<article class="bundle-card" data-reveal>
        <div class="bundle-card-head"><span>\${bundle.count}</span><span>\${String(index + 1).padStart(2,"0")}</span></div>
        <h3>\${escapeHtml(bundle.name)}</h3>
        <p>\${escapeHtml(bundle.desc)}</p>
        <div class="bundle-skills">\${bundle.items.map(item => \`<span>\${escapeHtml(item)}</span>\`).join("")}</div>
        <div class="bundle-card-bottom">
          <small>One install · \${bundle.items.length} skills</small>
          <button class="bundle-install" type="button" data-copy="\${command}">Copy install command ↗</button>
        </div>
      </article>\`;
    }).join("");
    observeReveals(bundleGrid);
  }

  function setFilter(value) {
    activeFilter = value;
    filterButtons.forEach(button => {
      const active = button.dataset.filter === value;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    renderSkills();
  }

  filterButtons.forEach(button => button.addEventListener("click", () => setFilter(button.dataset.filter)));
  search.addEventListener("input", renderSkills);
  document.getElementById("clear-filters").addEventListener("click", () => {
    search.value = "";
    setFilter("all");
    search.focus();
  });

  document.addEventListener("click", async (event) => {
    const button = event.target.closest("[data-copy]");
    if (!button) return;
    const value = button.dataset.copy;
    const original = button.dataset.originalLabel || button.textContent;
    button.dataset.originalLabel = original;
    try {
      await copyText(value);
      button.textContent = "Copied";
      const feedback = document.querySelector(".copy-feedback");
      if (feedback && value.startsWith("/plugin marketplace")) feedback.textContent = "Command copied. Paste it into Claude Code.";
      window.setTimeout(() => { button.textContent = original; }, 1700);
    } catch {
      button.textContent = "Copy failed";
      window.setTimeout(() => { button.textContent = original; }, 1700);
    }
  });

  async function copyText(value) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const area = document.createElement("textarea");
    area.value = value;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const success = document.execCommand("copy");
    area.remove();
    if (!success) throw new Error("Clipboard unavailable");
  }

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  function closeMenu() {
    menuToggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
    if (event.key === "/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) {
      event.preventDefault();
      search.focus();
    }
  });

  let revealObserver;
  function observeReveals(root = document) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      root.querySelectorAll("[data-reveal]").forEach(el => el.classList.add("is-visible"));
      return;
    }
    if (!("IntersectionObserver" in window)) {
      root.querySelectorAll("[data-reveal]").forEach(el => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      }, {threshold: .08, rootMargin: "0px 0px -30px 0px"});
    }
    root.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(el => revealObserver.observe(el));
  }

  renderSkills();
  renderBundles();
  observeReveals();

  // Three.js is an optional visual enhancement; all content and controls work without it.
  async function createHeroScene() {
    const canvas = document.getElementById("hero-canvas");
    if (!canvas || !("WebGLRenderingContext" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      const THREE = await import("https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js");
      const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true, powerPreference:"low-power"});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setClearColor(0x000000, 0);
      renderer.outputColorSpace = THREE.SRGBColorSpace;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(34, 1, .1, 100);
      camera.position.set(0, 0, 6.8);

      const group = new THREE.Group();
      scene.add(group);

      const coreGeometry = new THREE.IcosahedronGeometry(1.32, 1);
      const coreMaterial = new THREE.MeshStandardMaterial({
        color:0x1b9c91, metalness:.62, roughness:.24, flatShading:true,
        transparent:true, opacity:.92
      });
      const core = new THREE.Mesh(coreGeometry, coreMaterial);
      group.add(core);

      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.34, 1)),
        new THREE.LineBasicMaterial({color:0xd7f779, transparent:true, opacity:.8})
      );
      group.add(edges);

      const inner = new THREE.Mesh(
        new THREE.IcosahedronGeometry(.77, 1),
        new THREE.MeshStandardMaterial({color:0x9ce5d5, roughness:.3, metalness:.25, wireframe:true, transparent:true, opacity:.42})
      );
      group.add(inner);

      const ringMaterial = new THREE.MeshStandardMaterial({color:0xd7f779, metalness:.7, roughness:.23});
      const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.92, .012, 8, 160), ringMaterial);
      ringA.rotation.set(1.08, .34, .2);
      group.add(ringA);
      const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.18, .008, 6, 160), new THREE.MeshBasicMaterial({color:0x93dfcf, transparent:true, opacity:.55}));
      ringB.rotation.set(.24, 1.05, -.5);
      group.add(ringB);

      const nodeGeometry = new THREE.SphereGeometry(.055, 12, 12);
      const nodeMaterial = new THREE.MeshBasicMaterial({color:0xe6ff9b});
      const points = [
        [1.8,.55,.1],[-1.65,.85,.15],[.2,1.8,-.15],[-.7,-1.75,.25],[1.1,-1.15,-.25]
      ];
      points.forEach(point => {
        const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
        node.position.set(...point);
        group.add(node);
      });

      scene.add(new THREE.AmbientLight(0x9de0d0, 1.7));
      const key = new THREE.DirectionalLight(0xffffff, 2.1);
      key.position.set(3, 4, 5);
      scene.add(key);
      const fill = new THREE.PointLight(0xd7f779, 14, 10);
      fill.position.set(-3, -1, 3);
      scene.add(fill);

      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        const width = Math.max(1, rect.width);
        const height = Math.max(1, rect.height);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
      };
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
      resize();

      let pointerX = 0, pointerY = 0, targetX = 0, targetY = 0;
      canvas.addEventListener("pointermove", event => {
        const rect = canvas.getBoundingClientRect();
        targetX = ((event.clientX - rect.left) / rect.width - .5) * .55;
        targetY = ((event.clientY - rect.top) / rect.height - .5) * .35;
      }, {passive:true});
      canvas.addEventListener("pointerleave", () => { targetX = 0; targetY = 0; }, {passive:true});

      let visible = true;
      const visibility = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; });
      visibility.observe(canvas);
      let frame = 0;
      const animate = () => {
        requestAnimationFrame(animate);
        if (!visible || document.hidden) return;
        frame += .0035;
        pointerX += (targetX - pointerX) * .035;
        pointerY += (targetY - pointerY) * .035;
        group.rotation.y = frame * .56 + pointerX;
        group.rotation.x = Math.sin(frame * .7) * .08 + pointerY;
        ringA.rotation.z += .0009;
        ringB.rotation.x += .00055;
        renderer.render(scene, camera);
      };
      animate();
      document.addEventListener("visibilitychange", () => { if (!document.hidden) renderer.render(scene, camera); });
    } catch (error) {
      canvas.hidden = true;
      console.info("3D hero enhancement unavailable; static layout remains active.", error);
    }
  }
  createHeroScene();
})();