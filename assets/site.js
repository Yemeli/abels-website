document.querySelectorAll('.burger').forEach(b=>b.addEventListener('click',()=>{const m=document.querySelector('.mobile-menu');m.classList.toggle('open');b.setAttribute('aria-expanded',m.classList.contains('open'))})); const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12}); document.querySelectorAll('.reveal').forEach(el=>io.observe(el)); setTimeout(()=>document.querySelectorAll('.reveal').forEach(el=>el.classList.add('in')),900); document.querySelectorAll('[data-count]').forEach(el=>{const end=parseFloat(el.dataset.count);let t0=null;const step=t=>{if(!t0)t0=t;const p=Math.min((t-t0)/1400,1);el.textContent=Math.round(end*p);if(p<1)requestAnimationFrame(step)};new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){requestAnimationFrame(step);o.disconnect()}}).observe(el)}); const cube=document.querySelector('.cube'); if(cube){let rx=-16,ry=24,vx=.25,drag=false,lx=0,ly=0;const stage=cube.parentElement; const draw=()=>cube.style.transform=`rotateX(${rx}deg) rotateY(${ry}deg)`; (function loop(){if(!drag)ry+=vx;draw();requestAnimationFrame(loop)})(); stage.addEventListener('pointerdown',e=>{drag=true;lx=e.clientX;ly=e.clientY}); addEventListener('pointerup',()=>drag=false); addEventListener('pointermove',e=>{if(!drag)return;ry+=(e.clientX-lx)*.45;rx-=(e.clientY-ly)*.3;rx=Math.max(-70,Math.min(70,rx));lx=e.clientX;ly=e.clientY});} document.querySelectorAll('form.audit [data-whatsapp-submit]').forEach(b=>b.addEventListener('click',()=>{const f=b.closest('form');if(!f.reportValidity())return;const d=new FormData(f); const msg=`Bonjour Abels IT Solutions, je suis ${d.get('nom')||''} (${d.get('entreprise')||''}). Je demande un audit gratuit pour : ${d.get('service')||''}. ${d.get('message')||''}`; location.href='https://wa.me/237679767912?text='+encodeURIComponent(msg)}));
/* Conversion tracking hooks: ready for GA4/GTM. No ID configured yet; events queue in dataLayer and fire gtag only if present. */
window.dataLayer=window.dataLayer||[];
function trackConversion(name,detail){var payload=Object.assign({event:name,page:location.pathname},detail||{});window.dataLayer.push(payload);if(typeof window.gtag==='function'){window.gtag('event',name,payload);}}
document.querySelectorAll('a[href*="wa.me/"]').forEach(function(a){a.setAttribute('data-track','whatsapp_click');a.addEventListener('click',function(){trackConversion('whatsapp_click',{link_text:(a.textContent||'').trim().slice(0,80)});});});
document.querySelectorAll('a[href^="mailto:"]').forEach(function(a){a.setAttribute('data-track','email_click');a.addEventListener('click',function(){trackConversion('email_click',{});});});
document.querySelectorAll('a[href^="tel:"]').forEach(function(a){a.setAttribute('data-track','phone_click');a.addEventListener('click',function(){trackConversion('phone_click',{});});});
document.querySelectorAll('form.audit').forEach(function(f){f.addEventListener('submit',function(){trackConversion('form_submit',{form_name:f.getAttribute('name')||'audit'});});});

/* Example animations */

(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canHover = matchMedia("(hover: hover) and (pointer: fine)").matches;

  requestAnimationFrame(() => document.body.classList.add("loaded"));
  const yr = $("#mk-footer-year"); if (yr) yr.textContent = new Date().getFullYear();

  /* Broken images → show brand gradient instead */
  $$(".media img").forEach(img => {
    const fail = () => img.classList.add("broken");
    if (img.complete && img.naturalWidth === 0) fail();
    img.addEventListener("error", fail);
  });

  /* Menu */
  const header = $("#siteHeader"), toggle = $("#menuToggle"), nav = $("#navLinks"), menuIcon = $("#menuIcon");
  const closeMenu = () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Ouvrir le menu");
    menuIcon.innerHTML = '<use href="#i-menu"></use>';
  };
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
    menuIcon.innerHTML = open ? '<use href="#i-close"></use>' : '<use href="#i-menu"></use>';
  });
  $$("a", nav).forEach(a => a.addEventListener("click", closeMenu));
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeMenu(); });
  const pagePath = location.pathname.replace(/\/+$/, "") || "/";
  $$('a[href^="/"]', nav).forEach(link => {
    const p = new URL(link.href, location.origin).pathname.replace(/\/+$/, "") || "/";
    if (p === pagePath) link.classList.add("active");
  });

  /* Reveal */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("visible"); obs.unobserve(en.target); } });
    }, { threshold: .14, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(el => io.observe(el));
  } else reveals.forEach(el => el.classList.add("visible"));

  /* Scroll effects */
  const progress = $("#scrollProgress"), toTop = $("#toTop"), stage = $("#heroStage");
  const parallaxEls = $$("[data-parallax]");
  const processEl = $("#process"), processFill = $("#processFill"), steps = $$(".process-card");
  let ticking = false;
  const onScroll = () => {
    const sy = scrollY, vh = innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    progress.style.transform = `scaleX(${max > 0 ? sy / max : 0})`;
    header.classList.toggle("scrolled", sy > 12);
    toTop.classList.toggle("show", sy > vh);
    if (!reduceMotion) {
      if (stage) stage.style.setProperty("--sr", Math.min(sy / 45, 12).toFixed(2));
      parallaxEls.forEach(el => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        el.style.setProperty("--py", ((r.top + r.height / 2 - vh / 2) * -parseFloat(el.dataset.parallax)).toFixed(1) + "px");
      });
    }
    if (processEl) {
      const r = processEl.getBoundingClientRect();
      const p = Math.max(0, Math.min(1, (vh * .75 - r.top) / (r.height + vh * .2)));
      processFill.style.setProperty("--p", p.toFixed(3));
      steps.forEach((s, i) => s.classList.toggle("active", p >= i / steps.length + .05));
    }
    ticking = false;
  };
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener("resize", onScroll);
  onScroll();
  toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));

  if (canHover && !reduceMotion) {
    /* Hero gently follows the mouse */
    const hero = $(".hero");
    hero.addEventListener("mousemove", e => {
      const r = hero.getBoundingClientRect();
      stage.style.setProperty("--mx", ((e.clientX - r.left) / r.width - .5).toFixed(3));
      stage.style.setProperty("--my", ((e.clientY - r.top) / r.height - .5).toFixed(3));
    });
    hero.addEventListener("mouseleave", () => { stage.style.setProperty("--mx", 0); stage.style.setProperty("--my", 0); });

    /* Soft 3D tilt */
    $$(".tilt").forEach(el => {
      const max = parseFloat(el.dataset.tilt || 5);
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        el.classList.add("tilting");
        el.style.setProperty("--ry", ((px - .5) * max * 2).toFixed(2) + "deg");
        el.style.setProperty("--rx", ((.5 - py) * max * 2).toFixed(2) + "deg");
        el.style.setProperty("--gx", (px * 100) + "%");
        el.style.setProperty("--gy", (py * 100) + "%");
      });
      el.addEventListener("mouseleave", () => {
        el.classList.remove("tilting");
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* =========================================================
     3D CUBE
     - turns on its own and pauses on each of the 6 faces
     - follows the mouse on hover (all sides reachable)
     - drag on touch screens, click a service to jump to it
     ========================================================= */
  const cube = $("#cube"), cubeStage = $("#cubeStage"), navBtns = $$("#cubeNav button");
  if (cube) {
    // Cube rotation that brings each face to the front
    const FACES = [{x:0,y:0},{x:0,y:-90},{x:0,y:-180},{x:0,y:90},{x:-90,y:0},{x:90,y:0}];
    const near = (target, cur) => target + Math.round((cur - target) / 360) * 360;
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    let cx = -12, cy = 25, tx = 0, ty = 0;
    let index = 0, mode = "tour", tourTimer = null, inView = false;
    let hoverBaseY = 0, drag = null, t0 = performance.now();

    const setActive = i => navBtns.forEach((b, n) => b.classList.toggle("active", n === i));
    const faceFromAngles = () => {
      if (cx < -45) return 4;
      if (cx > 45) return 5;
      const n = ((-cy % 360) + 360) % 360;
      return [0, 1, 2, 3][Math.round(n / 90) % 4];
    };
    const goTo = i => {
      index = i;
      tx = FACES[i].x;
      ty = (i >= 4) ? near(0, cy) : near(FACES[i].y, cy);
      setActive(i);
    };
    const startTour = () => {
      clearInterval(tourTimer);
      if (reduceMotion) return;
      tourTimer = setInterval(() => { if (mode === "tour" && inView) goTo((index + 1) % 6); }, 3000);
    };

    // Smooth, eased animation loop with a gentle "breathing" sway
    const loop = now => {
      const ease = mode === "tour" ? .045 : .09;
      cx += (tx - cx) * ease;
      cy += (ty - cy) * ease;
      const t = (now - t0) / 1000;
      const sway = (mode === "tour" && !reduceMotion) ? 1 : 0;
      const sx = Math.sin(t * .9) * 6 * sway - 10 * sway;
      const sY = Math.cos(t * .7) * 8 * sway + 18 * sway;
      cube.style.transform = `rotateX(${(cx + sx).toFixed(2)}deg) rotateY(${(cy + sY).toFixed(2)}deg)`;
      if (mode !== "tour") setActive(faceFromAngles());
      requestAnimationFrame(loop);
    };
    goTo(0);
    requestAnimationFrame(loop);
    startTour();

    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([e]) => { inView = e.isIntersecting; }, { threshold: .2 }).observe(cubeStage);
    } else inView = true;

    // Mouse: the cube follows the cursor across the whole stage
    if (canHover) {
      cubeStage.addEventListener("mouseenter", e => {
        mode = "hover";
        const r = cubeStage.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5;
        hoverBaseY = cy - px * 360;
      });
      cubeStage.addEventListener("mousemove", e => {
        const r = cubeStage.getBoundingClientRect();
        const px = clamp((e.clientX - r.left) / r.width - .5, -.5, .5);
        const py = clamp((e.clientY - r.top) / r.height - .5, -.5, .5);
        ty = hoverBaseY + px * 360;          // left/right → all 4 sides
        tx = clamp(py * 200, -90, 90);       // up/down → top and bottom
      });
      cubeStage.addEventListener("mouseleave", () => {
        mode = "tour";
        goTo(faceFromAngles());
        startTour();
      });
    }

    // Touch: drag to turn, then it settles on the nearest face
    cubeStage.addEventListener("pointerdown", e => {
      if (e.pointerType === "mouse") return;
      drag = { x: e.clientX, y: e.clientY, ty, tx, moved: false };
      mode = "drag";
    });
    cubeStage.addEventListener("pointermove", e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (Math.abs(dx) > 6) { drag.moved = true; cubeStage.classList.add("dragging"); }
      ty = drag.ty + dx * .7;
      if (Math.abs(dy) > Math.abs(dx)) return; // let the page scroll vertically
      tx = clamp(drag.tx - dy * .4, -90, 90);
    });
    const endDrag = () => {
      if (!drag) return;
      drag = null; cubeStage.classList.remove("dragging");
      mode = "tour"; goTo(faceFromAngles()); startTour();
    };
    cubeStage.addEventListener("pointerup", endDrag);
    cubeStage.addEventListener("pointercancel", endDrag);

    // List buttons jump to a face
    navBtns.forEach(btn => btn.addEventListener("click", () => {
      mode = "tour";
      goTo(Number(btn.dataset.face));
      startTour();
    }));
  }

  /* Contact form → WhatsApp */
  const form = $("#contactForm");
  if (form) form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const d = new FormData(form), v = k => String(d.get(k) || "").trim();
    const msg = [
      "Bonjour Abels IT Solutions,", "",
      "Je m'appelle " + (v("nom") || v("fullName")) + ".",
      "Adresse e-mail : " + v("email"),
      "Service souhaité : " + v("service"), "",
      "Voici ma demande :", v("message")
    ].join("\n");
    window.open("https://wa.me/237679767912?text=" + encodeURIComponent(msg), "_blank", "noopener,noreferrer");
  });
})();
