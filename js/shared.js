/* ═══════════════════════════════════════════════════════
   JOEZARAH EVENT AGENCY — SHARED JS  v3.0
   Shared across ALL pages: nav, cursor, chatbot, modal,
   booking form, theme toggle, FAB, back-to-top, preloader.
═══════════════════════════════════════════════════════ */

'use strict';

/* ══════════════════════════════════════
   UTILITIES
══════════════════════════════════════ */
const isValidEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
const delay        = ms => new Promise(r => setTimeout(r, ms));

function setLoading(btn, btnText, spinner, on) {
  btn.disabled              = on;
  btnText.style.display     = on ? 'none'  : 'inline';
  spinner.style.display     = on ? 'block' : 'none';
}

function showToast(message, type = 'success') {
  document.querySelector('.jz-toast')?.remove();
  const t = document.createElement('div');
  t.className = 'jz-toast';
  Object.assign(t.style, {
    position: 'fixed', bottom: '32px', left: '50%',
    transform: 'translateX(-50%) translateY(40px)',
    background: type === 'success' ? '#FFD600' : '#ff4d4f',
    color:      type === 'success' ? '#000'    : '#fff',
    padding: '14px 28px', borderRadius: '100px',
    fontFamily: "'DM Sans',sans-serif", fontSize: '0.9rem', fontWeight: '600',
    zIndex: '99999', boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
    transition: 'all 0.4s cubic-bezier(0.25,0.8,0.25,1)',
    opacity: '0', pointerEvents: 'none', maxWidth: '90vw', textAlign: 'center',
  });
  t.textContent = message;
  document.body.appendChild(t);
  requestAnimationFrame(() => {
    t.style.opacity = '1';
    t.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(() => {
    t.style.opacity = '0';
    t.style.transform = 'translateX(-50%) translateY(40px)';
    setTimeout(() => t.remove(), 400);
  }, 4000);
}

/* ══════════════════════════════════════
   1. PRELOADER
══════════════════════════════════════ */
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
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
  if (!dot || !outline) return;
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
   3. THEME TOGGLE (Phase 3 — NEW)
══════════════════════════════════════ */
function initThemeToggle() {
  /* Apply saved theme immediately (also done inline in <head> to prevent flash) */
  const saved = localStorage.getItem('jz-theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);

  const btn = document.getElementById('themeToggle');
  if (!btn) return;

  const updateIcon = theme => {
    btn.innerHTML = theme === 'dark'
      ? '<i class="fas fa-sun"></i>'
      : '<i class="fas fa-moon"></i>';
    btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
    btn.setAttribute('aria-label', btn.title);
  };

  updateIcon(saved);

  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next    = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('jz-theme', next);
    updateIcon(next);
  });
}

/* ══════════════════════════════════════
   4. STICKY NAVBAR (multi-page aware)
══════════════════════════════════════ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  /* Highlight the correct nav link based on current filename */
  const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav-link[data-page]').forEach(l => {
    l.classList.remove('active');
    const lp = (l.getAttribute('data-page') || '').toLowerCase();
    if ((page === '' || page === 'index.html') && lp === 'home')     l.classList.add('active');
    else if (page === 'about.html'   && lp === 'about')              l.classList.add('active');
    else if (page === 'service.html' && lp === 'services')           l.classList.add('active');
    else if (page === 'gallery.html' && lp === 'gallery')            l.classList.add('active');
    else if (page === 'contact.html' && lp === 'contact')            l.classList.add('active');
    else if (page === 'booking.html' && lp === 'booking')            l.classList.add('active');
  });

  /* Scroll-based styling */
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
}

/* ══════════════════════════════════════
   5. MOBILE DRAWER
══════════════════════════════════════ */
function initMobileDrawer() {
  const hamburger   = document.getElementById('hamburger');
  const drawer      = document.getElementById('mobileDrawer');
  const overlay     = document.getElementById('drawerOverlay');
  const closeBtn    = document.getElementById('drawerClose');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  if (!hamburger || !drawer) return;

  const open  = () => {
    drawer.classList.add('open');
    overlay?.classList.add('show');
    hamburger.classList.add('open');
    document.body.style.overflow = 'hidden';
  };
  const close = () => {
    drawer.classList.remove('open');
    overlay?.classList.remove('show');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  };

  hamburger.addEventListener('click', () => drawer.classList.contains('open') ? close() : open());
  overlay?.addEventListener('click', close);
  closeBtn?.addEventListener('click', close);
  drawerLinks.forEach(l => l.addEventListener('click', close));

  document.getElementById('openBookingMobile')?.addEventListener('click', e => {
    e.preventDefault(); close(); openModal();
  });
}

/* ══════════════════════════════════════
   6. FLOATING ACTION BUTTONS
══════════════════════════════════════ */
function initFAB() {
  const fabMain  = document.getElementById('fabMain');
  const fabItems = document.getElementById('fabItems');
  const fabIcon  = document.getElementById('fabIcon');
  if (!fabMain) return;
  let open = false;

  fabMain.addEventListener('click', () => {
    open = !open;
    fabMain.classList.toggle('active', open);
    fabItems?.classList.toggle('visible', open);
    if (fabIcon) fabIcon.style.transform = open ? 'rotate(45deg)' : 'rotate(0)';
  });

  document.addEventListener('click', e => {
    if (!fabMain.contains(e.target) && !fabItems?.contains(e.target)) {
      open = false;
      fabMain.classList.remove('active');
      fabItems?.classList.remove('visible');
      if (fabIcon) fabIcon.style.transform = 'rotate(0)';
    }
  });
}

/* ══════════════════════════════════════
   7. BACK TO TOP
══════════════════════════════════════ */
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  window.addEventListener('scroll', () => btn.classList.toggle('show', window.scrollY > 400));
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ══════════════════════════════════════
   8. BOOKING MODAL
══════════════════════════════════════ */
function openModal() {
  const overlay = document.getElementById('bookingOverlay');
  if (!overlay) return;
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = document.getElementById('bookingOverlay');
  if (!overlay) return;
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

function initBookingModal() {
  ['openBooking', 'openBookingHero', 'openBookingCTA', 'openBookingFooter', 'fabBook'].forEach(id => {
    document.getElementById(id)?.addEventListener('click', e => { e.preventDefault(); openModal(); });
  });

  document.querySelectorAll('.service-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const sel = document.getElementById('bfType');
      if (sel && link.dataset.service) {
        [...sel.options].forEach(o => { if (o.value === link.dataset.service) o.selected = true; });
      }
      openModal();
    });
  });

  document.getElementById('closeBooking')?.addEventListener('click', closeModal);
  document.getElementById('bookingOverlay')?.addEventListener('click', e => {
    if (e.target === document.getElementById('bookingOverlay')) closeModal();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
}

/* ══════════════════════════════════════
   9. BOOKING FORM — EmailJS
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
      from_name:       name,
      from_phone:      phone,
      from_email:      email,
      event_type:      type,
      event_date:      date,
      event_setting:   setting,
      event_venue:     venue,
      guest_count:     guests,
      ushers_count:    ushers || '0',
      services_needed: services,
      inspirations:    notes || 'None provided',
      to_email:        'Joezarahevent@gmail.com',
      reply_to:        email,
    };

    try {
      await emailjs.send(
        window.EMAILJS_SERVICE_ID  || 'service_bhcb8xr',
        window.EMAILJS_BOOKING_TID || 'template_il18hqr',
        templateParams
      );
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
   10. AI CHATBOT — LOVELACE (ENHANCED, Phase 2)
   New intents: graduation, product_launch, award_night,
   outdoor, decoration, catering, process, team, social,
   location, thanks, bye + improved greet keywords.
══════════════════════════════════════ */
function initChatbot() {
  const fab      = document.getElementById('chatbotFab');
  const win      = document.getElementById('chatbotWindow');
  const chatIcon = document.getElementById('chatIcon');
  const chatCloseIcon = document.getElementById('chatClose');
  const minimize = document.getElementById('chatMinimize');
  const body     = document.getElementById('chatBody');
  const input    = document.getElementById('chatInput');
  const sendBtn  = document.getElementById('chatSend');
  if (!fab || !win) return;
  let isOpen = false;

  /* ── Extended Knowledge Base (Phase 2) ── */
  const KB = {
    /* — Existing intents (preserved exactly) — */
    greet:          ['hello','hi','hey','good morning','good afternoon','good evening','sup','howdy','yo','what\'s up','whats up','greetings'],
    services:       ['service','services','what do you do','what you offer','offer','what can you do','help me with','can you do'],
    wedding:        ['wedding','weddings','bride','groom','ceremony','reception','marriage','bridal','nuptials','vow'],
    corporate:      ['corporate','conference','product launch','award','gala','business event','annual dinner','networking','summit','seminar'],
    concert:        ['concert','show','music event','stage','performance','live show','festival','artist','ticketed'],
    birthday:       ['birthday','party','celebration','sweet sixteen','surprise party','milestone','turning 40','turning 50','birthday bash'],
    funeral:        ['funeral','memorial','burial','wake','funeral rites','celebration of life','laying in state'],
    baby:           ['baby shower','baby','shower','pregnant','mum-to-be','mother to be','expectant','newborn','gender reveal'],
    book:           ['book','booking','reserve','schedule','appointment','hire','how to book','start planning','get started','i want to plan'],
    price:          ['price','cost','how much','rates','pricing','charges','fee','quote','budget','afford','package'],
    contact:        ['contact','phone','email','address','location','where are you','reach you','whatsapp','call','find you','get in touch'],
    gallery:        ['gallery','photos','pictures','videos','portfolio','work','past events','see your work','evidence','previous events'],
    about:          ['about','who are you','company','team','history','founded','since','background','the agency','tell me about'],
    testimonials:   ['review','testimonial','feedback','client','rating','what people say','satisfied','happy customers'],
    hours:          ['hours','open','working hours','available','when are you','time','open on weekends','do you work on sundays'],
    /* — NEW intents (Phase 2) — */
    graduation:     ['graduation','graduate','grad party','convocation','degree','university','school','passing out'],
    product_launch: ['product launch','launch event','brand launch','new product','unveil','press launch','unveiling'],
    award_night:    ['award night','awards','recognition','honour','prize','gala night','ceremony night'],
    outdoor:        ['outdoor','outside','open air','garden','beach','field','tented','marquee','rooftop','lawn'],
    decoration:     ['decor','decoration','theme','setup','design','floral','flowers','table setting','backdrop','draping','canopy'],
    catering:       ['food','catering','buffet','menu','meals','drinks','bar service','cocktail','waiter','usher','food station'],
    process:        ['how does it work','process','steps','procedure','what happens next','how do i start','workflow','planning process'],
    team:           ['your team','your staff','who works','employees','planners','coordinators','crew','workforce'],
    social:         ['instagram','facebook','tiktok','social media','follow you','your page','social handles'],
    location:       ['accra','tema','ghana','africa','where are you based','region','city','operate in'],
    thanks:         ['thank','thanks','thank you','appreciate','grateful','awesome','great job','perfect','well done','amazing'],
    bye:            ['bye','goodbye','see you','later','take care','talk soon','ciao','farewell','until next time'],
  };

  const matchIntent = msg => {
    const m = msg.toLowerCase();
    for (const [intent, keys] of Object.entries(KB)) {
      if (keys.some(k => m.includes(k))) return intent;
    }
    return 'fallback';
  };

  const responses = {
    /* — Existing responses (preserved exactly) — */
    greet:          "Hey there! 👋 Welcome to **Joezarah Event Agency**! I'm **Lovelace**, your personal event planning guide. What are you looking to plan today?",
    services:       "We cover everything event-related! 🌟\n\n• 💍 **Weddings** – ceremony & reception\n• 💼 **Corporate Events** – conferences, award nights, launches\n• 🎵 **Concerts & Shows** – full production\n• 🎂 **Birthdays & Parties** – milestone celebrations\n• 🕊️ **Funerals & Memorials** – dignified farewells\n• 👶 **Baby Showers** – joyful new life events\n\nWe also provide food stations, buffets, waiters, ushers & local bar stations. Which interests you?",
    wedding:        "💍 Our wedding service is legendary! Venue decoration, catering, timeline, vendors, and full day-of coordination. We've delivered 200+ flawless weddings. Want to start planning yours?",
    corporate:      "💼 Conferences, product launches, award nights — world-class execution every time. Ready for a quote?",
    concert:        "🎵 Full concert production — stages, lighting, sound, crowd management, artist logistics. Let's talk details!",
    birthday:       "🎂 We make birthdays unforgettable! Themed decor, entertainment, catering — all sorted. What milestone are you celebrating?",
    funeral:        "🕊️ We handle funeral and memorial events with utmost dignity and care. Let us take every detail off your hands.",
    baby:           "👶 Baby showers at Joezarah are beautiful and stress-free for the mum-to-be! Decor, catering, games — we've got it.",
    book:           "📅 Booking is easy! Click **'Book Now'** anywhere on the site, or just say **'open booking'** and I'll open the form right now!",
    price:          "💰 Pricing depends on event type, guest count, venue, and scope. We work with all budgets — from intimate to grand scale. Want me to open the booking form for a **free consultation**?",
    contact:        "📞 Here's how to reach us:\n\n📍 **Location:** Accra, Tema — Ghana\n📱 **Phone:** 0557117379 / 0530518473\n💬 **WhatsApp:** 0557117379\n📧 **Email:** Joezarahevent@gmail.com\n📲 **Social:** @joezarah_events\n\nOr use the **Contact** page to send a message!",
    gallery:        "📸 73 pieces of proof — 42 photos and 31 videos from real Joezarah events! Head to our **Gallery** page to see everything, or say **'see gallery'** and I'll take you there.",
    about:          "✨ **Joezarah Event Agency** — based in Accra, Tema, Ghana. Founded in 2012, we've delivered 500+ events with 98% client satisfaction. Passionate, professional, and always on time.",
    testimonials:   "⭐⭐⭐⭐⭐ Our clients are our biggest fans! Visit the **Reviews** section on our home page to read real testimonials from real clients.",
    hours:          "🕐 We're open **Monday through Sunday, all day**. No days off when events need planning! Reach us anytime at **0557117379** or **Joezarahevent@gmail.com**.",
    /* — New responses (Phase 2) — */
    graduation:     "🎓 Congratulations are in order! We plan spectacular graduation parties and convocation celebrations — decor, catering, photography, entertainment and more. Let's make that milestone truly memorable! Want to **book a free consultation**?",
    product_launch: "🚀 A product launch done right can change everything! We handle stage design, tech setup, media coverage support, guest management, and the full brand experience. Let's make your launch unforgettable — **say 'open booking'** to get started!",
    award_night:    "🏆 Award nights are our specialty! Red carpet setups, grand stage design, sound, MC coordination, trophies, and premium catering — we handle every detail to make your honorees feel like superstars.",
    outdoor:        "🌿 We absolutely love outdoor events! Garden parties, beach setups, open-air concerts, rooftop soirées — we provide tents, flooring, lighting, power, and everything to make nature your perfect venue.",
    decoration:     "🎨 Our decoration team is second to none! Think stunning floral arrangements, thematic backdrops, table settings, balloon art, fabric draping, and custom lighting. Every detail aligned with your vision. Want to discuss a theme?",
    catering:       "🍽️ We offer full catering packages — buffet food, food stations, cocktail bars, local bar stations, professional waiters, and trained ushers. Just tell us your guest count and preferred menu style, and we'll tailor the perfect package!",
    process:        "✅ Here's how working with Joezarah works:\n\n1️⃣ **Consult** – Reach out & share your vision\n2️⃣ **Quote** – We send a tailored proposal & pricing\n3️⃣ **Plan** – We design every detail together\n4️⃣ **Execute** – Our team handles everything on the day\n5️⃣ **Deliver** – You enjoy; we make it legendary! 🌟\n\nReady to begin? Click **Book Now** or say **'open booking'**!",
    team:           "👥 Joezarah is powered by a passionate team of event planners, experienced designers, skilled caterers, coordinators, and logistics experts who live and breathe events. Every project gets our full dedication and heart! 💛",
    social:         "📲 Connect with us on social media!\n\n📸 **Instagram:** @joezarah_events\n👍 **Facebook:** @joezarah_events\n🎵 **TikTok:** @joezarah_events\n\nTag us after your event — we love sharing the magic! 💛",
    location:       "📍 We're headquartered in **Accra, Tema — Ghana**, and we operate across **Africa**. Whether your event is local or cross-border, we bring the same world-class execution to every stage.",
    thanks:         "You're so welcome! 😊 That's exactly what we're here for. Is there anything else I can help you with — planning details, pricing, or booking? Just ask!",
    bye:            "Goodbye for now! 👋 It was a pleasure chatting with you. Whenever you're ready to plan your next event, **Joezarah** will be right here. Have a wonderful day! 💛",
    fallback:       "That's a great question! 😊 I'm **Lovelace**, Joezarah's AI assistant. For more help:\n• Browse the pages using the navigation\n• Use the **Contact** page\n• Call: **0557117379 / 0530518473**\n• WhatsApp: **0557117379**\n\nIs there a specific service I can tell you about?",
  };

  const getResponse = msg => responses[matchIntent(msg)] || responses.fallback;

  const addMessage = (text, role) => {
    const msg    = document.createElement('div');
    msg.className = `chat-msg ${role}`;
    const bubble  = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.innerHTML = text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\n/g, '<br>');
    msg.appendChild(bubble);
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
  };

  const showTyping = () => {
    const t = document.createElement('div');
    t.className = 'chat-msg bot';
    t.id = 'typingIndicator';
    t.innerHTML = '<div class="chat-typing"><span></span><span></span><span></span></div>';
    body.appendChild(t);
    body.scrollTop = body.scrollHeight;
  };
  const removeTyping = () => document.getElementById('typingIndicator')?.remove();

  const sendMessage = async text => {
    if (!text.trim()) return;
    addMessage(text, 'user');
    input.value = '';
    showTyping();
    await delay(800 + Math.random() * 600);
    removeTyping();

    /* — Smart actions — */
    if (/open booking/i.test(text)) {
      addMessage('Opening the booking form now! 📅', 'bot');
      setTimeout(openModal, 500);
      return;
    }
    if (/see gallery|show.*gallery/i.test(text)) {
      addMessage('Heading to the gallery! 📸', 'bot');
      const galleryEl = document.getElementById('gallery');
      if (galleryEl) {
        galleryEl.scrollIntoView({ behavior: 'smooth' });
      } else {
        setTimeout(() => { window.location.href = 'gallery.html'; }, 600);
      }
      return;
    }
    if (/contact.*section|go.*contact|scroll.*contact/i.test(text)) {
      addMessage('Taking you to the contact section! 📬', 'bot');
      const contactEl = document.getElementById('contact');
      if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' });
      else setTimeout(() => { window.location.href = 'contact.html'; }, 600);
      return;
    }

    addMessage(getResponse(text), 'bot');
  };

  /* — Toggle open/close — */
  fab.addEventListener('click', () => {
    isOpen = !isOpen;
    win.classList.toggle('open', isOpen);
    chatIcon.style.display     = isOpen ? 'none'  : 'block';
    chatCloseIcon.style.display = isOpen ? 'block' : 'none';
  });
  minimize?.addEventListener('click', () => {
    isOpen = false;
    win.classList.remove('open');
    chatIcon.style.display      = 'block';
    chatCloseIcon.style.display = 'none';
  });

  sendBtn?.addEventListener('click', () => sendMessage(input.value));
  input?.addEventListener('keydown', e => { if (e.key === 'Enter') sendMessage(input.value); });
  document.querySelectorAll('.qbtn').forEach(b => b.addEventListener('click', () => sendMessage(b.dataset.msg)));
}
