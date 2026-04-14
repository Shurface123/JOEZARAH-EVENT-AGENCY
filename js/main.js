/* ═══════════════════════════════════════════════════════
   JOEZARAH EVENT AGENCY — MASTER JS  v2.0
   Updates:
   ✅ Real backend API integration (submitToServer)
   ✅ EmailJS for contact + booking forms
   ✅ AI renamed Zara → Lovelace
   ✅ Real contact info throughout
   ✅ fakeSubmit() removed
═══════════════════════════════════════════════════════ */

'use strict';

document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initCursor();
  initNavbar();
  initMobileDrawer();
  initParticles();
  initCounters();
  initGalleryFilter();
  initLightbox();
  initTestimonials();
  initChatbot();
  initBookingModal();
  initContactForm();
  initBookingForm();
  initFAB();
  initBackToTop();
  initVideoHover();
  AOS.init({ duration: 700, once: true, offset: 80 });
});

/* ══════════════════════════════════════
   1. PRELOADER
══════════════════════════════════════ */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hidden');
      document.body.style.overflow = 'auto';
    }, 2400);
  });
  document.body.style.overflow = 'hidden';
}

/* ══════════════════════════════════════
   2. CUSTOM CURSOR
══════════════════════════════════════ */
function initCursor() {
  const dot     = document.querySelector('.cursor-dot');
  const outline = document.querySelector('.cursor-outline');
  let mouseX = 0, mouseY = 0, outX = 0, outY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left = mouseX + 'px';
    dot.style.top  = mouseY + 'px';
  });

  (function loop() {
    outX += (mouseX - outX) * 0.15;
    outY += (mouseY - outY) * 0.15;
    outline.style.left = outX + 'px';
    outline.style.top  = outY + 'px';
    requestAnimationFrame(loop);
  })();

  document.querySelectorAll('a, button, .gallery-item, .service-card, .tab-btn, .qbtn').forEach(el => {
    el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
    el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
  });
}

/* ══════════════════════════════════════
   3. STICKY NAVBAR
══════════════════════════════════════ */
function initNavbar() {
  const navbar   = document.getElementById('navbar');
  const links    = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
    let current = '';
    sections.forEach(sec => { if (window.scrollY >= sec.offsetTop - 100) current = sec.id; });
    links.forEach(l => {
      l.classList.remove('active');
      if (l.getAttribute('href') === '#' + current) l.classList.add('active');
    });
  });
}

/* ══════════════════════════════════════
   4. MOBILE DRAWER
══════════════════════════════════════ */
function initMobileDrawer() {
  const hamburger   = document.getElementById('hamburger');
  const drawer      = document.getElementById('mobileDrawer');
  const overlay     = document.getElementById('drawerOverlay');
  const closeBtn    = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const open  = () => { drawer.classList.add('open'); overlay.classList.add('show'); hamburger.classList.add('open'); document.body.style.overflow = 'hidden'; };
  const close = () => { drawer.classList.remove('open'); overlay.classList.remove('show'); hamburger.classList.remove('open'); document.body.style.overflow = ''; };

  hamburger.addEventListener('click', () => drawer.classList.contains('open') ? close() : open());
  overlay.addEventListener('click', close);
  closeBtn.addEventListener('click', close);
  drawerLinks.forEach(l => l.addEventListener('click', close));

  document.getElementById('openBookingMobile')?.addEventListener('click', e => {
    e.preventDefault(); close(); openModal();
  });
}

/* ══════════════════════════════════════
   5. PARTICLE CANVAS (HERO)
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
    update() { this.x += this.vx; this.y += this.vy; this.life++; if (this.life > this.maxLife || this.y < 0) this.reset(); }
    draw() {
      const alpha = Math.min(1, (this.maxLife - this.life) / 50) * 0.5;
      ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = this.color;
      ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
  }

  const particles = Array.from({ length: 120 }, () => new Particle());
  (function loop() { ctx.clearRect(0, 0, W, H); particles.forEach(p => { p.update(); p.draw(); }); requestAnimationFrame(loop); })();
}

/* ══════════════════════════════════════
   6. COUNTER ANIMATION
══════════════════════════════════════ */
function initCounters() {
  const nums = document.querySelectorAll('.stat-num[data-count]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(({ isIntersecting, target: el }) => {
      if (!isIntersecting) return;
      const target = +el.dataset.count; let current = 0; const step = target / 60;
      const tick = () => { current = Math.min(current + step, target); el.textContent = Math.floor(current); if (current < target) requestAnimationFrame(tick); };
      tick(); io.unobserve(el);
    });
  }, { threshold: 0.5 });
  nums.forEach(n => io.observe(n));
}

/* ══════════════════════════════════════
   7. GALLERY FILTER
══════════════════════════════════════ */
function initGalleryFilter() {
  const tabs  = document.querySelectorAll('.tab-btn');
  const items = document.querySelectorAll('.gallery-item');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active')); tab.classList.add('active');
      const f = tab.dataset.filter;
      items.forEach(item => item.classList.toggle('hidden', f !== 'all' && !item.classList.contains(f)));
    });
  });
}

/* ══════════════════════════════════════
   8. LIGHTBOX
══════════════════════════════════════ */
function initLightbox() {
  const lb     = document.getElementById('lightbox');
  const lbC    = document.getElementById('lightboxContent');
  const lbCtr  = document.getElementById('lightboxCounter');
  const close  = document.getElementById('lightboxClose');
  const prev   = document.getElementById('lightboxPrev');
  const next   = document.getElementById('lightboxNext');
  let items = [], idx = 0;

  const getVis = () => [...document.querySelectorAll('.gallery-item:not(.hidden)')];
  const openLB = i => { items = getVis(); idx = i; render(); lb.classList.add('active'); document.body.style.overflow = 'hidden'; };
  const closeLB = () => { lb.classList.remove('active'); document.body.style.overflow = ''; lbC.querySelector('video')?.pause(); };
  const render = () => {
    const item = items[idx]; lbC.innerHTML = '';
    if (item.classList.contains('video')) {
      const v = document.createElement('video'); v.src = item.querySelector('video')?.src || ''; v.controls = true; v.autoplay = true;
      Object.assign(v.style, { maxWidth:'90vw', maxHeight:'85vh' }); lbC.appendChild(v);
    } else {
      const img = document.createElement('img'); const s = item.querySelector('img');
      img.src = s?.src || ''; img.alt = s?.alt || ''; lbC.appendChild(img);
    }
    lbCtr.textContent = `${idx + 1} / ${items.length}`;
  };

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => { const v = getVis(); const i = v.indexOf(item); if (i !== -1) openLB(i); });
  });
  close.addEventListener('click', closeLB);
  lb.addEventListener('click', e => { if (e.target === lb) closeLB(); });
  prev.addEventListener('click', () => { idx = (idx - 1 + items.length) % items.length; render(); });
  next.addEventListener('click', () => { idx = (idx + 1) % items.length; render(); });
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('active')) return;
    if (e.key === 'Escape') closeLB();
    if (e.key === 'ArrowLeft')  { idx = (idx - 1 + items.length) % items.length; render(); }
    if (e.key === 'ArrowRight') { idx = (idx + 1) % items.length; render(); }
  });
}

/* ══════════════════════════════════════
   9. VIDEO HOVER
══════════════════════════════════════ */
function initVideoHover() {
  document.querySelectorAll('.gallery-item.video video').forEach(vid => {
    const p = vid.closest('.gallery-item');
    p.addEventListener('mouseenter', () => vid.play().catch(() => {}));
    p.addEventListener('mouseleave', () => { vid.pause(); vid.currentTime = 0; });
  });
}

/* ══════════════════════════════════════
   10. TESTIMONIALS DOTS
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
   11. BOOKING MODAL
══════════════════════════════════════ */
function openModal()  { document.getElementById('bookingOverlay').classList.add('active'); document.body.style.overflow = 'hidden'; }
function closeModal() { document.getElementById('bookingOverlay').classList.remove('active'); document.body.style.overflow = ''; }

function initBookingModal() {
  ['openBooking','openBookingHero','openBookingCTA','openBookingFooter','fabBook'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', e => { e.preventDefault(); openModal(); });
  });
  document.querySelectorAll('.service-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const sel = document.getElementById('bfType');
      if (sel && link.dataset.service) [...sel.options].forEach(o => { if (o.value === link.dataset.service) o.selected = true; });
      openModal();
    });
  });
  document.getElementById('closeBooking')?.addEventListener('click', closeModal);
  document.getElementById('bookingOverlay')?.addEventListener('click', e => { if (e.target === document.getElementById('bookingOverlay')) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

/* ══════════════════════════════════════
   BACKEND API INTEGRATION
   ────────────────────────────────────
   submitToServer sends data to your own
   REST API endpoint. When you deploy a
   Node/Express or Python/Flask backend,
   uncomment the submitToServer calls in
   initBookingForm & initContactForm and
   set your actual endpoint URLs.

   Example Express route:
     app.post('/api/bookings', async (req, res) => {
       const data = req.body;
       // save to DB, send email via Nodemailer, etc.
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
   12. BOOKING FORM — EmailJS
══════════════════════════════════════ */
function initBookingForm() {
  const form    = document.getElementById('bookingForm');
  const btn     = document.getElementById('bfSubmit');
  const btnText = document.getElementById('bfBtnText');
  const spinner = document.getElementById('bfSpinner');
  const success = document.getElementById('bfSuccess');
  if (!form) return;

  form.addEventListener('submit', async e => {
    e.preventDefault();

    const name    = document.getElementById('bfName').value.trim();
    const phone   = document.getElementById('bfPhone').value.trim();
    const email   = document.getElementById('bfEmail').value.trim();
    const type    = document.getElementById('bfType').value;
    const date    = document.getElementById('bfDate').value;
    const setting = document.getElementById('bfSetting').value;
    const venue   = document.getElementById('bfVenue').value.trim();
    const guests  = document.getElementById('bfGuests').value;
    const ushers  = document.getElementById('bfUshers').value;
    const notes   = document.getElementById('bfNotes').value.trim();

    const services = [...form.querySelectorAll('input[name="services"]:checked')]
      .map(cb => cb.value).join(', ') || 'Not specified';

    if (!name || !phone || !email || !type || !date || !setting || !venue || !guests) {
      showToast('Please fill in all required fields.', 'error'); return;
    }
    if (!isValidEmail(email)) { showToast('Please enter a valid email address.', 'error'); return; }

    setLoading(btn, btnText, spinner, true);

    const templateParams = {
      from_name:     name,
      from_phone:    phone,
      from_email:    email,
      event_type:    type,
      event_date:    date,
      event_setting: setting,
      event_venue:   venue,
      guest_count:   guests,
      ushers_count:  ushers || '0',
      services_needed: services,
      inspirations:  notes || 'None provided',
      to_email:      'Joezarahevent@gmail.com',
      reply_to:      email,
    };

    try {
      /* ── EmailJS (primary) ── */
      await emailjs.send(
        window.EMAILJS_SERVICE_ID  || 'YOUR_SERVICE_ID',
        window.EMAILJS_BOOKING_TID || 'template_booking',
        templateParams
      );

      /* ── Own backend (uncomment when ready) ── */
      // await submitToServer('/api/bookings', templateParams);

      setLoading(btn, btnText, spinner, false);
      success.style.display = 'block';
      form.reset();
      showToast("Booking request sent! We'll be in touch within 24hrs.", 'success');
      setTimeout(() => { success.style.display = 'none'; closeModal(); }, 4000);

    } catch (err) {
      setLoading(btn, btnText, spinner, false);
      console.error('Booking error:', err);
      showToast('Send failed. Call us directly: 0557117379', 'error');
    }
  });
}

/* ══════════════════════════════════════
   13. CONTACT FORM — EmailJS
══════════════════════════════════════ */
function initContactForm() {
  const form    = document.getElementById('contactForm');
  const btn     = document.getElementById('cfSubmit');
  const btnText = document.getElementById('cfBtnText');
  const spinner = document.getElementById('cfSpinner');
  const success = document.getElementById('cfSuccess');
  if (!form) return;

  const showErr  = (id, msg) => { const el = document.getElementById(id); if (el) el.textContent = msg; };
  const clearErr = () => ['cfNameErr','cfEmailErr','cfEventErr','cfMessageErr'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = ''; });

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
        window.EMAILJS_SERVICE_ID  || 'YOUR_SERVICE_ID',
        window.EMAILJS_CONTACT_TID || 'template_contact',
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

/* ══════════════════════════════════════
   14. AI CHATBOT — LOVELACE
══════════════════════════════════════ */
function initChatbot() {
  const fab       = document.getElementById('chatbotFab');
  const window_   = document.getElementById('chatbotWindow');
  const chatIcon  = document.getElementById('chatIcon');
  const chatClose = document.getElementById('chatClose');
  const minimize  = document.getElementById('chatMinimize');
  const body      = document.getElementById('chatBody');
  const input     = document.getElementById('chatInput');
  const sendBtn   = document.getElementById('chatSend');
  let isOpen = false;

  /* Knowledge Base */
  const KB = {
    greet:        ['hello','hi','hey','good morning','good evening','sup','howdy','yo'],
    services:     ['service','services','what do you do','what you offer','offer'],
    wedding:      ['wedding','weddings','bride','groom','ceremony','reception'],
    corporate:    ['corporate','conference','product launch','award','gala','business'],
    concert:      ['concert','show','music event','stage','performance','live'],
    birthday:     ['birthday','party','celebration','sweet sixteen','surprise'],
    funeral:      ['funeral','memorial','burial','wake'],
    baby:         ['baby shower','baby','shower','pregnant'],
    book:         ['book','booking','reserve','schedule','appointment','hire'],
    price:        ['price','cost','how much','rates','pricing','charges','fee'],
    contact:      ['contact','phone','email','address','location','where','reach','whatsapp'],
    gallery:      ['gallery','photos','pictures','videos','portfolio','work','past events'],
    about:        ['about','who are you','company','team','history','founded','since'],
    testimonials: ['review','testimonial','feedback','client','rating'],
    hours:        ['hours','open','working hours','available','when','time'],
  };

  const matchIntent = msg => {
    const m = msg.toLowerCase();
    for (const [intent, keys] of Object.entries(KB)) { if (keys.some(k => m.includes(k))) return intent; }
    return 'fallback';
  };

  const responses = {
    greet:        "Hey there! 👋 Welcome to **Joezarah Event Agency**! I'm **Lovelace**, your personal event planning guide. What are you looking to plan today?",
    services:     "We cover everything event-related! 🌟\n\n• 💍 **Weddings** – ceremony & reception\n• 💼 **Corporate Events** – conferences, award nights, launches\n• 🎵 **Concerts & Shows** – full production\n• 🎂 **Birthdays & Parties** – milestone celebrations\n• 🕊️ **Funerals & Memorials** – dignified farewells\n• 👶 **Baby Showers** – joyful new life events\n\nWe also provide food stations, buffets, waiters, ushers & local bar stations. Which interests you?",
    wedding:      "💍 Our wedding service is legendary! Venue decoration, catering, timeline, vendors, and full day-of coordination. We've delivered 200+ flawless weddings. Want to start planning yours?",
    corporate:    "💼 Conferences, product launches, award nights — world-class execution every time. Ready for a quote?",
    concert:      "🎵 Full concert production — stages, lighting, sound, crowd management, artist logistics. Let's talk details!",
    birthday:     "🎂 We make birthdays unforgettable! Themed decor, entertainment, catering — all sorted. What milestone are you celebrating?",
    funeral:      "🕊️ We handle funeral and memorial events with utmost dignity and care. Let us take every detail off your hands.",
    baby:         "👶 Baby showers at Joezarah are beautiful and stress-free for the mum-to-be! Decor, catering, games — we've got it.",
    book:         "📅 Booking is easy! Click **'Book Now'** anywhere on the site or just say **'open booking'** and I'll open the form right now!",
    price:        "💰 Pricing depends on event type, guest count, venue, and scope. We work with all budgets. Want me to open the booking form for a free consultation?",
    contact:      "📞 Here's how to reach us:\n\n📍 **Location:** Accra, Tema — Ghana\n📱 **Phone:** 0557117379 / 0530518473\n💬 **WhatsApp:** 0557117379\n📧 **Email:** Joezarahevent@gmail.com\n📲 **Social:** @joezaraheventsagency\n\nOr scroll to the **Contact** section to send a message!",
    gallery:      "📸 73 pieces of proof — 42 photos and 31 videos from real Joezarah events! Click **Gallery** in the menu or say **'see gallery'** and I'll take you there.",
    about:        "✨ **Joezarah Event Agency** — based in Accra, Tema, Ghana. We've delivered 500+ events with 98% client satisfaction. Passionate, professional, and always on time.",
    testimonials: "⭐⭐⭐⭐⭐ Our clients are our biggest fans! Scroll to the **Reviews** section to read real testimonials.",
    hours:        "🕐 We're open **Monday through Sunday, all day**. No days off when events need planning! Reach us anytime at **0557117379** or **Joezarahevent@gmail.com**.",
    fallback:     "That's a great question! 😊 I'm **Lovelace**, Joezarah's AI assistant. For more help:\n• Browse the sections above\n• Use the **Contact** form below\n• Call: **0557117379 / 0530518473**\n• WhatsApp: **0557117379**\n\nIs there a specific service I can tell you about?",
  };

  const getResponse = msg => responses[matchIntent(msg)] || responses.fallback;

  const addMessage = (text, role) => {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${role}`;
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.innerHTML = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br>');
    msg.appendChild(bubble);
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
  };

  const showTyping = () => {
    const t = document.createElement('div');
    t.className = 'chat-msg bot'; t.id = 'typingIndicator';
    t.innerHTML = '<div class="chat-typing"><span></span><span></span><span></span></div>';
    body.appendChild(t); body.scrollTop = body.scrollHeight;
  };
  const removeTyping = () => document.getElementById('typingIndicator')?.remove();

  const sendMessage = async text => {
    if (!text.trim()) return;
    addMessage(text, 'user'); input.value = '';
    showTyping(); await delay(800 + Math.random() * 600); removeTyping();

    if (/open booking/i.test(text))        { addMessage('Opening the booking form now! 📅', 'bot'); setTimeout(openModal, 500); return; }
    if (/see gallery|show.*gallery/i.test(text)) { addMessage('Heading to the gallery! 📸', 'bot'); document.getElementById('gallery')?.scrollIntoView({ behavior:'smooth' }); return; }

    addMessage(getResponse(text), 'bot');
  };

  fab.addEventListener('click', () => {
    isOpen = !isOpen;
    window_.classList.toggle('open', isOpen);
    chatIcon.style.display  = isOpen ? 'none'  : 'block';
    chatClose.style.display = isOpen ? 'block' : 'none';
  });
  minimize.addEventListener('click', () => {
    isOpen = false; window_.classList.remove('open');
    chatIcon.style.display = 'block'; chatClose.style.display = 'none';
  });
  sendBtn.addEventListener('click', () => sendMessage(input.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(input.value); });
  document.querySelectorAll('.qbtn').forEach(b => b.addEventListener('click', () => sendMessage(b.dataset.msg)));
}

/* ══════════════════════════════════════
   15. FLOATING ACTION BUTTONS
══════════════════════════════════════ */
function initFAB() {
  const fabMain  = document.getElementById('fabMain');
  const fabItems = document.getElementById('fabItems');
  const fabIcon  = document.getElementById('fabIcon');
  let open = false;

  fabMain.addEventListener('click', () => {
    open = !open;
    fabMain.classList.toggle('active', open);
    fabItems.classList.toggle('visible', open);
    fabIcon.style.transform = open ? 'rotate(45deg)' : 'rotate(0)';
  });
  document.addEventListener('click', e => {
    if (!fabMain.contains(e.target) && !fabItems.contains(e.target)) {
      open = false; fabMain.classList.remove('active'); fabItems.classList.remove('visible'); fabIcon.style.transform = 'rotate(0)';
    }
  });
}

/* ══════════════════════════════════════
   16. BACK TO TOP
══════════════════════════════════════ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 400));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ══════════════════════════════════════
   UTILITIES
══════════════════════════════════════ */
const isValidEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const delay        = ms => new Promise(r => setTimeout(r, ms));

function setLoading(btn, btnText, spinner, on) {
  btn.disabled = on;
  btnText.style.display = on ? 'none'  : 'inline';
  spinner.style.display = on ? 'block' : 'none';
}

function showToast(message, type = 'success') {
  document.querySelector('.jz-toast')?.remove();
  const t = document.createElement('div');
  t.className = 'jz-toast';
  Object.assign(t.style, {
    position:'fixed', bottom:'32px', left:'50%', transform:'translateX(-50%) translateY(40px)',
    background: type === 'success' ? '#FFD600' : '#ff4d4f',
    color:      type === 'success' ? '#000'    : '#fff',
    padding:'14px 28px', borderRadius:'100px',
    fontFamily:"'DM Sans',sans-serif", fontSize:'0.9rem', fontWeight:'600',
    zIndex:'99999', boxShadow:'0 8px 32px rgba(0,0,0,0.4)',
    transition:'all 0.4s cubic-bezier(0.25,0.8,0.25,1)',
    opacity:'0', pointerEvents:'none', maxWidth:'90vw', textAlign:'center',
  });
  t.textContent = message;
  document.body.appendChild(t);
  requestAnimationFrame(() => { t.style.opacity = '1'; t.style.transform = 'translateX(-50%) translateY(0)'; });
  setTimeout(() => {
    t.style.opacity = '0'; t.style.transform = 'translateX(-50%) translateY(40px)';
    setTimeout(() => t.remove(), 400);
  }, 4000);
}
