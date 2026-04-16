/* ═══════════════════════════════════════════════════════
   JOEZARAH EVENT AGENCY — MAIN JS  v3.0
   Page-specific logic only. All shared functions (cursor,
   navbar, chatbot, booking modal, theme toggle, etc.)
   live in js/shared.js which loads before this file.
═══════════════════════════════════════════════════════ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  /* ── Shared inits (defined in shared.js) ── */
  initPreloader();
  initCursor();
  initThemeToggle();
  initNavbar();
  initMobileDrawer();
  initFAB();
  initBackToTop();
  initBookingModal();
  initBookingForm();
  initChatbot();

  /* ── Page-specific inits (null-safe — only run when elements exist) ── */
  initParticles();
  initCounters();
  initGalleryFilter();
  initLightbox();
  initTestimonials();
  initVideoHover();
  initContactForm();

  /* ── AOS (scroll animations) ── */
  AOS.init({ duration: 700, once: true, offset: 80 });
});

/* ══════════════════════════════════════
   BACKEND API INTEGRATION
   submitToServer sends data to your own
   REST API endpoint. Uncomment the calls
   in initBookingForm & initContactForm
   when your backend is deployed.

   Example Express route:
     app.post('/api/bookings', async (req, res) => {
       const data = req.body;
       // save to DB, send email, etc.
       res.json({ success: true });
     });
══════════════════════════════════════ */
async function submitToServer(endpoint, data) {
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.message || `Server responded with ${res.status}`);
  }
  return res.json();
}

/* ══════════════════════════════════════
   1. PARTICLE CANVAS (HERO — home only)
══════════════════════════════════════ */
function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;

  const resize = () => {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  };
  resize();
  window.addEventListener('resize', resize);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x = Math.random() * W; this.y = Math.random() * H;
      this.r = Math.random() * 2 + 0.5;
      this.vx = (Math.random() - 0.5) * 0.4; this.vy = -Math.random() * 0.5 - 0.2;
      this.life = 0; this.maxLife = Math.random() * 200 + 100;
      this.color = Math.random() > 0.6 ? '#FFD600' : '#ffffff';
    }
    update() {
      this.x += this.vx; this.y += this.vy; this.life++;
      if (this.life > this.maxLife || this.y < 0) this.reset();
    }
    draw() {
      const alpha = Math.min(1, (this.maxLife - this.life) / 50) * 0.5;
      ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = this.color;
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
  }

  const particles = Array.from({ length: 120 }, () => new Particle());
  (function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  })();
}

/* ══════════════════════════════════════
   2. COUNTER ANIMATION (home only)
══════════════════════════════════════ */
function initCounters() {
  const nums = document.querySelectorAll('.stat-num[data-count]');
  if (!nums.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(({ isIntersecting, target: el }) => {
      if (!isIntersecting) return;
      const target = +el.dataset.count; let current = 0; const step = target / 60;
      const tick = () => {
        current = Math.min(current + step, target);
        el.textContent = Math.floor(current);
        if (current < target) requestAnimationFrame(tick);
      };
      tick(); io.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(n => io.observe(n));
}

/* ══════════════════════════════════════
   3. GALLERY FILTER (gallery.html + home preview)
══════════════════════════════════════ */
function initGalleryFilter() {
  const tabs  = document.querySelectorAll('.tab-btn');
  const items = document.querySelectorAll('.gallery-item');
  if (!tabs.length) return;
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      const f = tab.dataset.filter;
      items.forEach(item => item.classList.toggle('hidden', f !== 'all' && !item.classList.contains(f)));
    });
  });
}

/* ══════════════════════════════════════
   4. LIGHTBOX (gallery.html + home preview)
══════════════════════════════════════ */
function initLightbox() {
  const lb    = document.getElementById('lightbox');
  const lbC   = document.getElementById('lightboxContent');
  const lbCtr = document.getElementById('lightboxCounter');
  const close = document.getElementById('lightboxClose');
  const prev  = document.getElementById('lightboxPrev');
  const next  = document.getElementById('lightboxNext');
  if (!lb) return;
  let items = [], idx = 0;

  const getVis = () => [...document.querySelectorAll('.gallery-item:not(.hidden)')];
  const openLB = i => {
    items = getVis(); idx = i; render();
    lb.classList.add('active');
    document.body.style.overflow = 'hidden';
  };
  const closeLB = () => {
    lb.classList.remove('active');
    document.body.style.overflow = '';
    lbC.querySelector('video')?.pause();
  };
  const render = () => {
    const item = items[idx]; lbC.innerHTML = '';
    if (item.classList.contains('video')) {
      const v = document.createElement('video');
      v.src = item.querySelector('video')?.src || '';
      v.controls = true; v.autoplay = true;
      Object.assign(v.style, { maxWidth: '90vw', maxHeight: '85vh' });
      lbC.appendChild(v);
    } else {
      const img = document.createElement('img');
      const s   = item.querySelector('img');
      img.src = s?.src || ''; img.alt = s?.alt || '';
      lbC.appendChild(img);
    }
    lbCtr.textContent = `${idx + 1} / ${items.length}`;
  };

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const v = getVis(); const i = v.indexOf(item);
      if (i !== -1) openLB(i);
    });
  });
  close?.addEventListener('click', closeLB);
  lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
  prev?.addEventListener('click', () => { idx = (idx - 1 + items.length) % items.length; render(); });
  next?.addEventListener('click', () => { idx = (idx + 1) % items.length; render(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('active')) return;
    if (e.key === 'Escape')     closeLB();
    if (e.key === 'ArrowLeft')  { idx = (idx - 1 + items.length) % items.length; render(); }
    if (e.key === 'ArrowRight') { idx = (idx + 1) % items.length; render(); }
  });
}

/* ══════════════════════════════════════
   5. VIDEO HOVER (gallery page)
══════════════════════════════════════ */
function initVideoHover() {
  document.querySelectorAll('.gallery-item.video video').forEach(vid => {
    const p = vid.closest('.gallery-item');
    p.addEventListener('mouseenter', () => vid.play().catch(() => {}));
    p.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
  });
}

/* ══════════════════════════════════════
   6. TESTIMONIALS DOTS (home only)
══════════════════════════════════════ */
function initTestimonials() {
  const track  = document.getElementById('testimonialsTrack');
  const dotsEl = document.getElementById('testimonialDots');
  const cards  = track ? [...track.querySelectorAll('.testimonial-card')] : [];
  if (!cards.length) return;
  cards.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => activate(i));
    dotsEl.appendChild(dot);
  });
  const activate = i => dotsEl.querySelectorAll('.dot').forEach((d, j) => d.classList.toggle('active', j === i));
  let cur = 0;
  setInterval(() => { cur = (cur + 1) % cards.length; activate(cur); }, 4000);
}

/* ══════════════════════════════════════
   7. CONTACT FORM — EmailJS
      (contact.html and index.html)
══════════════════════════════════════ */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const btn     = document.getElementById('cfSubmit');
  const btnText = document.getElementById('cfBtnText');
  const spinner = document.getElementById('cfSpinner');
  const success = document.getElementById('cfSuccess');
  if (!form) return;

  const showErr  = (id, msg) => { const el = document.getElementById(id); if (el) el.textContent = msg; };
  const clearErr = () => ['cfNameErr','cfEmailErr','cfEventErr','cfMessageErr'].forEach(id => {
    const el = document.getElementById(id); if (el) el.textContent = '';
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();
    clearErr();

    const name    = document.getElementById('cfName').value.trim();
    const email   = document.getElementById('cfEmail').value.trim();
    const event   = document.getElementById('cfEvent').value;
    const message = document.getElementById('cfMessage').value.trim();

    let valid = true;
    if (!name)    { showErr('cfNameErr',    'Name is required');            valid = false; }
    if (!email)   { showErr('cfEmailErr',   'Email is required');           valid = false; }
    else if (!isValidEmail(email)) { showErr('cfEmailErr', 'Invalid email'); valid = false; }
    if (!event)   { showErr('cfEventErr',   'Please select an event type'); valid = false; }
    if (!message) { showErr('cfMessageErr', 'Message cannot be empty');     valid = false; }
    if (!valid) return;

    setLoading(btn, btnText, spinner, true);

    const templateParams = {
      from_name:  name,
      from_email: email,
      event_type: event,
      message:    message,
      to_email:   'Joezarahevent@gmail.com',
      reply_to:   email,
    };

    try {
      /* ── EmailJS (primary) ── */
      await emailjs.send(
        window.EMAILJS_SERVICE_ID  || 'service_bhcb8xr',
        window.EMAILJS_CONTACT_TID || 'template_5q49on4',
        templateParams
      );

      /* ── Own backend (uncomment when ready) ── */
      // await submitToServer('/api/contact', templateParams);

      setLoading(btn, btnText, spinner, false);
      success.style.display = 'block';
      form.reset();
      showToast('Message sent successfully!', 'success');
      setTimeout(() => { success.style.display = 'none'; }, 5000);

    } catch (err) {
      setLoading(btn, btnText, spinner, false);
      console.error('Contact error:', err);
      showToast('Send failed. Email us: Joezarahevent@gmail.com', 'error');
    }
  });
}
