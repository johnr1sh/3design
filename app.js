(() => {
  "use strict";
  document.documentElement.classList.add("js-ready");

  const skills = [
    {name:"Three.js WebGL",slug:"threejs-webgl",group:"3d",label:"3D & graphics",desc:"Build real-time 3D scenes, materials, lighting, and interactive WebGL or WebGPU experiences.",tags:"three js webgl webgpu scene rendering"},
    {name:"React Three Fiber",slug:"react-three-fiber",group:"3d",label:"3D & graphics",desc:"Create declarative 3D experiences in React with reusable scene components and state.",tags:"react three fiber r3f drei react 3d"},
    {name:"Babylon.js",slug:"babylonjs-engine",group:"3d",label:"3D & graphics",desc:"Build full-featured real-time 3D applications, simulations, and browser-based games.",tags:"babylonjs game engine pbr physics webgpu"},
    {name:"A-Frame WebXR",slug:"aframe-webxr",group:"3d",label:"3D & graphics",desc:"Create browser-based VR, AR, and immersive scenes with an HTML-first approach.",tags:"aframe webxr vr ar immersive"},
    {name:"PlayCanvas",slug:"playcanvas-engine",group:"3d",label:"3D & graphics",desc:"Develop interactive 3D applications and browser games with an editor-led workflow.",tags:"playcanvas game webgl webgpu"},
    {name:"Lightweight 3D Effects",slug:"lightweight-3d-effects",group:"3d",label:"3D & graphics",desc:"Add purposeful depth, tilt, and 3D atmosphere without a heavy rendering stack.",tags:"zdog vanta vanilla tilt effects"},
    {name:"PixiJS 2D",slug:"pixijs-2d",group:"3d",label:"3D & graphics",desc:"Render fast 2D scenes, particles, sprites, and canvas-based interactions.",tags:"pixijs 2d canvas sprites particles"},
    {name:"GSAP ScrollTrigger",slug:"gsap-scrolltrigger",group:"motion",label:"Motion",desc:"Choreograph timelines, scroll-driven scenes, parallax, and precise motion sequences.",tags:"gsap animation scrolltrigger timeline"},
    {name:"Framer Motion",slug:"motion-framer",group:"motion",label:"Motion",desc:"Create responsive React motion, gestures, transitions, and animated layout changes.",tags:"motion framer react gestures animation"},
    {name:"React Spring",slug:"react-spring-physics",group:"motion",label:"Motion",desc:"Bring natural spring physics, gestures, and fluid movement into interactive interfaces.",tags:"react spring popmotion physics gestures"},
    {name:"Anime.js",slug:"animejs",group:"motion",label:"Motion",desc:"Build expressive timelines, staggered sequences, and SVG or DOM animations.",tags:"animejs svg timeline keyframes"},
    {name:"Lottie",slug:"lottie-animations",group:"motion",label:"Motion",desc:"Bring designer-made After Effects animations into web and React experiences.",tags:"lottie after effects json bodymovin"},
    {name:"Rive",slug:"rive-interactive",group:"interaction",label:"Interaction",desc:"Create interactive vector experiences driven by state machines and runtime inputs.",tags:"rive state machine vector interactive"},
    {name:"Scroll Reveal Libraries",slug:"scroll-reveal-libraries",group:"interaction",label:"Interaction",desc:"Add lightweight, scroll-triggered reveals to content-led websites and landing pages.",tags:"aos scroll reveal intersection observer"},
    {name:"Locomotive Scroll",slug:"locomotive-scroll",group:"interaction",label:"Interaction",desc:"Coordinate smooth scrolling, parallax, and scroll-linked page behavior.",tags:"locomotive smooth scroll parallax"},
    {name:"Barba.js",slug:"barba-js",group:"interaction",label:"Interaction",desc:"Create connected page transitions and coordinate navigation lifecycle events.",tags:"barba transitions routing navigation"},
    {name:"Animated Component Libraries",slug:"animated-component-libraries",group:"interaction",label:"Interaction",desc:"Choose and adapt reusable animated UI components for real product interfaces.",tags:"magic ui react bits shadcn components"},
    {name:"Blender Web Pipeline",slug:"blender-web-pipeline",group:"authoring",label:"3D authoring",desc:"Prepare, optimize, and export Blender assets for real-time web rendering.",tags:"blender gltf glb export optimization"},
    {name:"Spline",slug:"spline-interactive",group:"authoring",label:"3D authoring",desc:"Design interactive 3D scenes visually and bring them into web experiences.",tags:"spline no code scene visual editor"},
    {name:"Substance 3D",slug:"substance-3d-texturing",group:"authoring",label:"3D authoring",desc:"Create production-ready PBR materials and optimize textures for real-time 3D.",tags:"substance painter pbr materials texturing"},
    {name:"Modern Web Design",slug:"modern-web-design",group:"foundation",label:"Foundations",desc:"Make informed decisions about interface systems, accessibility, performance, and visual patterns.",tags:"design ui ux accessibility performance"},
    {name:"Web3D Integration Patterns",slug:"web3d-integration-patterns",group:"foundation",label:"Foundations",desc:"Connect 3D engines and motion systems with sound architecture and performance trade-offs.",tags:"web3d integration architecture three gsap"},
    {name:"Intentional Design",slug:"intentional-design",group:"foundation",label:"Foundations",desc:"Keep every design and implementation decision tied to the goal, then verify the result.",tags:"intentional design ux responsive validation quality"},\n    {name:"Taste Frontend Design",slug:"design-taste-frontend",group:"foundation",label:"Foundations",desc:"Plan and build distinctive company websites with truthful copy, subject-led visuals, restrained motion, and a real finish gate.",tags:"taste frontend website landing page copy visual direction responsive quality"}
  ];

  const bundles = [
    {name:"Core 3D & Animation",slug:"core-3d-animation",desc:"A strong foundation for immersive sites, 3D showcases, and expressive motion.",count:"05 skills",items:["Three.js WebGL","GSAP ScrollTrigger","React Three Fiber","Framer Motion","Babylon.js"]},
    {name:"Extended 3D & Scroll",slug:"extended-3d-scroll",desc:"For spatial experiences, interactive graphics, and connected page journeys.",count:"06 skills",items:["A-Frame WebXR","Lightweight 3D Effects","PlayCanvas","PixiJS 2D","Locomotive Scroll","Barba.js"]},
    {name:"Animation & Components",slug:"animation-components",desc:"Build expressive interfaces from motion systems and reusable components.",count:"05 skills",items:["React Spring","Animated Component Libraries","Scroll Reveal Libraries","Anime.js","Lottie"]},
    {name:"3D Authoring & Motion",slug:"authoring-motion",desc:"Take an asset from creation and material work to an interactive web scene.",count:"04 skills",items:["Blender Web Pipeline","Spline","Rive","Substance 3D"]},
    {name:"Meta Skills",slug:"meta-skills",desc:"Make the bigger decisions: integration, design direction, and quality.",count:"04 skills",items:["Web3D Integration Patterns","Modern Web Design","Intentional Design","Taste Frontend Design"]}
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
    return `<article class="skill-card" data-reveal>
      <div class="skill-card-top"><span>${escapeHtml(skill.label)}</span><span class="skill-number">${String(skills.indexOf(skill) + 1).padStart(2,"0")} / ${skills.length}</span></div>
      <h3>${escapeHtml(skill.name)}</h3>
      <p>${escapeHtml(skill.desc)}</p>
      <div class="skill-card-bottom">
        <a class="skill-source" href="${source}" target="_blank" rel="noreferrer">Read skill <span aria-hidden="true">↗</span></a>
        <button class="skill-install" type="button" data-copy="${command}" aria-label="Copy install command for ${escapeHtml(skill.name)}">Copy install ↗</button>
      </div>
    </article>`;
  }

  function renderSkills() {
    const query = search.value.trim().toLowerCase();
    const visible = skills.filter(skill => {
      const matchesFilter = activeFilter === "all" || skill.group === activeFilter;
      const haystack = [skill.name, skill.label, skill.desc, skill.tags].join(" ").toLowerCase();
      return matchesFilter && (!query || haystack.includes(query));
    });
    grid.innerHTML = visible.map(skillCard).join("");
    results.textContent = `${visible.length} ${visible.length === 1 ? "skill" : "skills"}`;
    empty.hidden = visible.length !== 0;
    grid.hidden = visible.length === 0;
    observeReveals(grid);
  }

  function renderBundles() {
    bundleGrid.innerHTML = bundles.map((bundle, index) => {
      const command = "/plugin install " + bundle.slug + "@3design";
      return `<article class="bundle-card ${index === 0 ? "featured" : ""}" data-reveal>
        <div class="bundle-card-head"><span>${bundle.count}</span><span>${String(index + 1).padStart(2,"0")} / 05</span></div>
        <h3>${escapeHtml(bundle.name)}</h3>
        <p>${escapeHtml(bundle.desc)}</p>
        <div class="bundle-skills">${bundle.items.map(item => `<span>${escapeHtml(item)}</span>`).join("")}</div>
        <div class="bundle-card-bottom">
          <small>One install · ${bundle.items.length} skills</small>
          <button class="bundle-install" type="button" data-copy="${command}">Copy install command ↗</button>
        </div>
      </article>`;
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
      if (feedback) feedback.textContent = value.startsWith("/plugin marketplace") ? "Marketplace command copied." : "Install command copied.";
      window.setTimeout(() => { button.textContent = original; }, 1700);
    } catch {
      button.textContent = "Copy failed";
      const feedback = document.querySelector(".copy-feedback");
      if (feedback) feedback.textContent = "Clipboard unavailable. Select the command to copy it manually.";
      window.setTimeout(() => { button.textContent = original; }, 1700);
    }
  });

  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");
  function closeMenu() {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    nav.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
    if (event.key === "/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName) && !event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      search.focus();
    }
  });

  let revealObserver;
  function observeReveals(root = document) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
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
      }, {threshold: .08, rootMargin: "0px 0px -24px 0px"});
    }
    root.querySelectorAll("[data-reveal]:not(.is-visible)").forEach(el => revealObserver.observe(el));
  }

  const demoToggle = document.querySelector(".demo-toggle");
  if (demoToggle) {
    demoToggle.addEventListener("click", () => {
      const active = demoToggle.getAttribute("aria-pressed") !== "true";
      demoToggle.setAttribute("aria-pressed", String(active));
      demoToggle.classList.toggle("is-on", active);
      demoToggle.querySelector("b").textContent = active ? "Interaction active" : "Preview interaction";
      document.querySelector(".interaction-state strong").textContent = active ? "ACTIVE" : "REST";
    });
  }

  const progress = document.querySelector(".page-progress");
  let progressTicking = false;
  function updateProgress() {
    if (progressTicking) return;
    progressTicking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? window.scrollY / max : 0;
      progress.style.width = `${Math.max(0, Math.min(1, ratio)) * 100}%`;
      progressTicking = false;
    });
  }
  window.addEventListener("scroll", updateProgress, {passive:true});
  window.addEventListener("resize", updateProgress, {passive:true});

  renderSkills();
  renderBundles();
  observeReveals();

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
      const camera = new THREE.PerspectiveCamera(33, 1, .1, 100);
      camera.position.set(0, 0, 7.2);
      const sculpture = new THREE.Group();
      scene.add(sculpture);

      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(1.12, 2),
        new THREE.MeshPhysicalMaterial({color:0x238f82, metalness:.68, roughness:.2, clearcoat:1, clearcoatRoughness:.2, flatShading:false})
      );
      sculpture.add(core);
      const inner = new THREE.Mesh(
        new THREE.IcosahedronGeometry(.78, 1),
        new THREE.MeshBasicMaterial({color:0xd9fa78, wireframe:true, transparent:true, opacity:.65})
      );
      sculpture.add(inner);
      const shell = new THREE.Mesh(
        new THREE.OctahedronGeometry(1.48, 1),
        new THREE.MeshBasicMaterial({color:0x9be9d5, wireframe:true, transparent:true, opacity:.28})
      );
      sculpture.add(shell);

      const ringOne = new THREE.Mesh(new THREE.TorusGeometry(1.72,.012,8,180),new THREE.MeshBasicMaterial({color:0xd9fa78,transparent:true,opacity:.9}));
      ringOne.rotation.set(1.16,.31,.12); sculpture.add(ringOne);
      const ringTwo = new THREE.Mesh(new THREE.TorusGeometry(2.02,.008,8,180),new THREE.MeshBasicMaterial({color:0x87e0cf,transparent:true,opacity:.7}));
      ringTwo.rotation.set(.25,1.13,-.55); sculpture.add(ringTwo);
      const ringThree = new THREE.Mesh(new THREE.TorusGeometry(1.4,.006,6,150),new THREE.MeshBasicMaterial({color:0x78c9b7,transparent:true,opacity:.5}));
      ringThree.rotation.set(1.4,-.7,.4); sculpture.add(ringThree);

      const nodeGeometry = new THREE.SphereGeometry(.045,12,12);
      const nodeMaterial = new THREE.MeshBasicMaterial({color:0xe7ff9d});
      [[1.9,.45,.25],[-1.8,.8,.2],[.25,1.8,-.2],[-.7,-1.85,.25],[1.12,-1.18,-.4]].forEach(position => {
        const node = new THREE.Mesh(nodeGeometry,nodeMaterial);
        node.position.set(...position); sculpture.add(node);
      });

      const starPositions = new Float32Array(300 * 3);
      for (let i=0;i<300;i++) {
        starPositions[i*3]=(Math.random()-.5)*8;
        starPositions[i*3+1]=(Math.random()-.5)*5.5;
        starPositions[i*3+2]=(Math.random()-.5)*3-1.5;
      }
      const starGeometry = new THREE.BufferGeometry();
      starGeometry.setAttribute("position",new THREE.BufferAttribute(starPositions,3));
      const stars = new THREE.Points(starGeometry,new THREE.PointsMaterial({color:0x9ebaae,size:.012,transparent:true,opacity:.65}));
      scene.add(stars);

      scene.add(new THREE.AmbientLight(0x9bdcca,1.2));
      const key = new THREE.DirectionalLight(0xffffff,2.2); key.position.set(3,4,5); scene.add(key);
      const rim = new THREE.PointLight(0xd9fa78,12,10); rim.position.set(-3,-1,3); scene.add(rim);
      const fill = new THREE.PointLight(0x2ed0b1,9,9); fill.position.set(2,-2,-2); scene.add(fill);

      const resize = () => {
        const rect = canvas.getBoundingClientRect();
        const width = Math.max(1,rect.width), height = Math.max(1,rect.height);
        renderer.setSize(width,height,false);
        camera.aspect=width/height;
        camera.updateProjectionMatrix();
      };
      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(canvas);
      resize();

      let pointerX=0,pointerY=0,targetX=0,targetY=0;
      canvas.addEventListener("pointermove",event=>{
        const rect=canvas.getBoundingClientRect();
        targetX=((event.clientX-rect.left)/rect.width-.5)*.38;
        targetY=((event.clientY-rect.top)/rect.height-.5)*.28;
      },{passive:true});
      canvas.addEventListener("pointerleave",()=>{targetX=0;targetY=0;},{passive:true});
      let visible=true;
      const visibility=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;});
      visibility.observe(canvas);
      let frame=0;
      function animate(){
        requestAnimationFrame(animate);
        if(!visible||document.hidden)return;
        frame+=.0032;
        pointerX+=(targetX-pointerX)*.035;
        pointerY+=(targetY-pointerY)*.035;
        sculpture.rotation.y=frame*.42+pointerX;
        sculpture.rotation.x=Math.sin(frame*.65)*.07+pointerY;
        ringOne.rotation.z+=.00065;
        ringTwo.rotation.x+=.00042;
        ringThree.rotation.y-=.0005;
        stars.rotation.y=frame*.018;
        renderer.render(scene,camera);
      }
      animate();
      document.addEventListener("visibilitychange",()=>{if(!document.hidden)renderer.render(scene,camera);});
    } catch (error) {
      canvas.hidden=true;
      console.info("3D hero enhancement unavailable; the static composition remains visible.",error);
    }
  }
  createHeroScene();
})();
