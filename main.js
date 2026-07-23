/* ==========================================================================
   MAIN — builds the wall from `portfolio` + `wallLayout` and wires up
   power-on animation, hover glitch, click-to-zoom navigation,
   ambient dust and a synthesized CRT click, entirely client-side.
   ========================================================================== */
(function(){
  "use strict";

  const stage = document.getElementById("stage");
  const dustLayer = document.getElementById("dustLayer");
  const crtTransition = document.getElementById("crtTransition");

  /* ---------------------------------------------------------------------
     Look up a piece of `portfolio` content by layout key: p1..p7, about, contact
     --------------------------------------------------------------------- */
  function resolveContent(key){
    if (key === "about")   return { kind: "about",   data: portfolio.about };
    if (key === "contact") return { kind: "contact", data: portfolio.contact };
    const project = portfolio.projects.find((p, i) => key === p.id || key === `p${i+1}`);
    return { kind: "project", data: project };
  }

  /* ---------------------------------------------------------------------
     Renders whatever `media` object a project/about photo carries.
     Supports image / gif / video / html / text — this is the single
     place that needs to change to support a new media type.
     --------------------------------------------------------------------- */
  function mediaMarkup(media){
    if (!media) return "";
    switch (media.type){
      case "image":
      case "gif":
        return `<img src="${media.src}" alt="" loading="lazy">`;
      case "video":
        return `<video src="${media.src}" autoplay muted loop playsinline></video>`;
      case "html":
        return media.src; // trusted, author-supplied markup
      case "text":
      default:
        return `<span class="tv__media-text">${escapeHTML(media.src)}</span>`;
    }
  }

  function escapeHTML(str=""){
    return str.replace(/[&<>"']/g, c => ({
      "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
    }[c]));
  }

  /* ---------------------------------------------------------------------
     Shared CRT chrome: bezel, scanlines, static, flicker, glass glare,
     RGB glitch ghosts. Every TV — project, about or contact — gets this.
     --------------------------------------------------------------------- */
  function crtChromeMarkup(){
    return `
      <div class="tv__crt tv__static"></div>
      <div class="tv__crt tv__scanlines"></div>
      <div class="tv__crt tv__glitch">
        <div class="tv__ghost-r"></div>
        <div class="tv__ghost-b"></div>
      </div>
      <div class="tv__crt tv__flicker"></div>
      <div class="tv__crt tv__glass"></div>
      <div class="tv__crt tv__vignette"></div>
    `;
  }

  function buildProjectTV(project, index){
    return `
      <div class="tv__media" style="--accent:${project.accent || "var(--neon-purple)"}">
        ${mediaMarkup(project.media)}
      </div>
      ${crtChromeMarkup()}
      <div class="tv__label">
        <span class="idx">0${index+1}</span>
        <span class="title">${escapeHTML(project.title)}</span>
      </div>
    `;
  }

  function buildAboutTV(about){
    const buttons = (about.buttons||[]).map(b =>
      `<a class="about-btn" href="${b.href}" data-nav>${escapeHTML(b.label)}</a>`
    ).join("");
    return `
      <div class="tv__media" style="--accent: var(--neon-red-2)">
        <div class="about-photo">${mediaMarkup(about.photo) || escapeHTML((about.name||"?")[0])}</div>
        <div class="about-name">${escapeHTML(about.name)}</div>
        <div class="about-role">${escapeHTML(about.role)}</div>
        <p class="about-bio">${escapeHTML(about.bio)}</p>
        <div class="about-buttons">${buttons}</div>
      </div>
      ${crtChromeMarkup()}
    `;
  }

  function buildContactTV(contact){
    const rows = [
      ["Email", contact.email],
      ["Phone", contact.phone],
      ["Behance", contact.behance],
      ["LinkedIn", contact.linkedin],
      ["GitHub", contact.github],
      ["Instagram", contact.instagram]
    ].filter(([,v]) => !!v);

    const rowsHTML = rows.map(([k,v]) =>
      `<div class="contact-row"><span class="k">${k}</span><span class="v">${escapeHTML(v)}</span></div>`
    ).join("");

    return `
      <div class="tv__media" style="--accent: var(--neon-cyan)">
        <div class="contact-blink">ON AIR</div>
        <div class="contact-list">${rowsHTML}</div>
      </div>
      ${crtChromeMarkup()}
    `;
  }

  /* ---------------------------------------------------------------------
     One <button class="tv"> per slot, absolutely positioned per layout.js
     --------------------------------------------------------------------- */
  function buildTV(slot, i){
    const { kind, data } = resolveContent(slot.key);
    if (!data) return null;

    const tv = document.createElement(kind === "project" ? "button" : "div");
    tv.className = `tv tv--${kind}`;
    tv.style.left   = slot.left + "%";
    tv.style.top    = slot.top + "%";
    tv.style.width  = slot.width + "%";
    tv.style.height = slot.height + "%";
    tv.style.setProperty("--tilt", (slot.tilt||0) + "deg");
    tv.style.setProperty("--delay", (i * 0.09) + "s");
    tv.style.zIndex = slot.z || 1;

    // vintage bezel palette rotates for visual variety across the wall
    const palette = [
      ["--bz-hi","--bz-mid","--bz-lo"]
    ];
    const bezels = [
      ["#e3d7bd","#c2b18a","#7a6c4c"], // cream
      ["#5f5e3f","#43421f","#22210f"], // olive
      ["#5a3a2c","#3a2419","#1c110c"], // walnut
      ["#3a3a3a","#232323","#0e0e0e"], // charcoal
      ["#5c2733","#3d1520","#1a070b"]  // maroon
    ];
    const [hi,mid,lo] = bezels[i % bezels.length];
    tv.style.setProperty("--bz-hi", hi);
    tv.style.setProperty("--bz-mid", mid);
    tv.style.setProperty("--bz-lo", lo);

    let inner = "";
    if (kind === "project") inner = buildProjectTV(data, i);
    if (kind === "about")   inner = buildAboutTV(data);
    if (kind === "contact") inner = buildContactTV(data);

    tv.innerHTML = `
      <div class="tv__bezel">
        <div class="tv__brand">${kind === "about" ? "BMB" : kind === "contact" ? "SIG" : "TV" + (i+1)}</div>
        <div class="tv__knobs"><span class="tv__knob"></span><span class="tv__knob"></span></div>
        <div class="tv__screen">${inner}</div>
        <div class="tv__vents"></div>
      </div>
    `;

    // random per-set flicker timing so the wall doesn't pulse in unison
    const flickerEl = tv.querySelector(".tv__flicker");
    if (flickerEl) flickerEl.style.setProperty("--flicker-delay", (Math.random()*6).toFixed(2) + "s");

    if (kind === "project"){
      tv.setAttribute("aria-label", `Open project: ${data.title}`);
      tv.addEventListener("click", () => launchProject(tv, data.url));
    } else {
      tv.setAttribute("role", "group");
      tv.setAttribute("aria-label", kind === "about" ? "About BIMBO" : "Contact BIMBO");
      // let CTA links inside About work without triggering any TV-level handler
      tv.querySelectorAll("[data-nav]").forEach(a =>
        a.addEventListener("click", e => { e.stopPropagation(); playClick(280); })
      );
    }

    return tv;
  }

  function renderWall(){
    const frag = document.createDocumentFragment();
    wallLayout.forEach((slot, i) => {
      const tv = buildTV(slot, i);
      if (tv) frag.appendChild(tv);
    });
    stage.appendChild(frag);
  }

  /* ---------------------------------------------------------------------
     Click a project TV: zoom in, flash like a CRT powering off, then go.
     --------------------------------------------------------------------- */
  function launchProject(tv, url){
    playClick(120);
    tv.classList.add("is-zooming");
    crtTransition.classList.remove("is-active");
    void crtTransition.offsetWidth; // restart animation
    crtTransition.classList.add("is-active");

    window.setTimeout(() => {
      if (url && url.startsWith("#")){
        tv.classList.remove("is-zooming");
      } else if (url) {
        window.open(url, "_blank", "noopener");
        tv.classList.remove("is-zooming");
      }
    }, 480);
  }

  /* ---------------------------------------------------------------------
     Tiny synthesized CRT click/static-tick — no audio asset required.
     --------------------------------------------------------------------- */
  let audioCtx;
  function playClick(freq){
    try{
      audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      const t = audioCtx.currentTime;

      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "square";
      osc.frequency.setValueAtTime(freq, t);
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq*0.3), t + 0.09);
      gain.gain.setValueAtTime(0.12, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(t); osc.stop(t + 0.13);

      // a short burst of noise for the "static tick"
      const bufferSize = audioCtx.sampleRate * 0.06;
      const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i=0;i<bufferSize;i++) data[i] = (Math.random()*2-1) * (1 - i/bufferSize);
      const noise = audioCtx.createBufferSource();
      noise.buffer = buffer;
      const noiseGain = audioCtx.createGain();
      noiseGain.gain.setValueAtTime(0.06, t);
      noise.connect(noiseGain).connect(audioCtx.destination);
      noise.start(t);
    }catch(e){ /* audio not available — fail silently */ }
  }

  /* ---------------------------------------------------------------------
     Ambient dust motes
     --------------------------------------------------------------------- */
  function spawnDust(count){
    const frag = document.createDocumentFragment();
    for (let i=0;i<count;i++){
      const mote = document.createElement("span");
      mote.className = "dust-mote";
      const size = (1 + Math.random()*2.5).toFixed(1);
      mote.style.left = Math.random()*100 + "%";
      mote.style.width = size + "px";
      mote.style.height = size + "px";
      mote.style.setProperty("--drift-x", (Math.random()*80-40).toFixed(0) + "px");
      mote.style.animationDuration = (14 + Math.random()*16).toFixed(1) + "s";
      mote.style.animationDelay = (Math.random()*20).toFixed(1) + "s";
      frag.appendChild(mote);
    }
    dustLayer.appendChild(frag);
  }

  /* ---------------------------------------------------------------------
     Subtle mouse parallax on the whole stage — "camera floating"
     --------------------------------------------------------------------- */
  function initParallax(){
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = null;
    window.addEventListener("pointermove", e => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const x = (e.clientX / window.innerWidth - 0.5) * 6;
        const y = (e.clientY / window.innerHeight - 0.5) * 4;
        stage.style.setProperty("--px", x.toFixed(2) + "deg");
        stage.style.transform = `rotateY(${x.toFixed(2)}deg) rotateX(${(-y).toFixed(2)}deg)`;
        raf = null;
      });
    }, { passive: true });
  }

  renderWall();
  spawnDust(36);
  initParallax();

})();
