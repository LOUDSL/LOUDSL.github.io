/* ═══════════════════════════════════════════
   partyloud.at — main.js
   Handles: language toggle · FAQ · hamburger menu · chatbot
   ═══════════════════════════════════════════ */

/* ── TRANSLATIONS ── */
const translations = {
  de: {
    'nav.range': 'Range',
    'nav.packages': 'Pakete',
    'nav.book': 'Jetzt buchen',
    'hero.pill': 'Zentral in Wien — einfach erreichbar',
    'hero.sub': 'Sound, Licht & Effekte mieten — einfach online buchen & zentral in Wien abholen.',
    'hero.cta': 'Pakete ansehen',
    'hero.trust': 'Keine Kaution · Abholung Wien · Sofort verfügbar',
    'hero.brands': 'Vertraut von',
    'trust.1.title': 'Keine Kaution',
    'trust.1.sub': 'Einfach buchen & loslegen',
    'trust.2.title': 'Lieferung ab €49',
    'trust.2.sub': 'Aufbau & Soundcheck ab €99',
    'trust.3.title': 'Online buchen',
    'trust.3.sub': 'Package, Pay, Play',
    'trust.4.title': 'Kostenlose Abholung',
    'trust.4.sub': 'Zentral in Wien — einfach erreichbar',
    'pkg.title': 'Unsere Pakete',
    'pkg.loud.desc': '2× JBL PartyBox Stage 320 und 2× Lautsprecher-Ständer.',
    'pkg.louder.desc': '2× Soundboks 4 und 2× Lautsprecher-Ständer.',
    'pkg.addon.desc': 'Mach mehr aus deinem Paket — einfach dazubuchen',
    'range.title': 'Was planst du?',
    'range.1.sub': 'Drinnen · bis 50 Personen',
    'range.1': 'Hausparty',
    'range.2.sub': 'Draußen · kein Strom nötig · bis 100 Personen',
    'range.2': 'Gartenparty',
    'range.3.sub': 'PA · Monitore · Extra Equipment',
    'range.3': 'DJ Setup',
    'range.4.sub': 'Hochzeit · Firmenfeier · Großevent',
    'range.4': 'Individuell anfragen',
    'del.title': 'Wir kommen zu dir.',
    'del.f1': 'Wien — €49 Flatrate, alle Bezirke',
    'del.f2': 'Niederösterreich — Preis nach Entfernung',
    'del.f3': 'Aufbau & Soundcheck auf Wunsch ab €99',
    'del.f4': 'Buchung bis 18:00 Uhr = Lieferung nächsten Tag',
    'del.f5': 'Abholung nach dem Event inklusive',
    'del.cta': '💬 Lieferung anfragen',
    'rev.title': 'Was unsere Kunden sagen',
    'cov.title': 'Wien & ganz NÖ',
    'cov.sub': 'Wir liefern in alle Bezirke Wiens und in ganz Niederösterreich. Abholung kostenlos an unserem Standort in Wien 5.',
    'cov.cta': 'Jetzt Equipment buchen →',
    'premium.cta': '✉️ Anfrage per E-Mail',
    'footer.tagline': 'Party Equipment mieten in Wien und Niederösterreich. Einfach, schnell, professionell.',
    'ps.title': 'POWER OHNE GRENZEN',
    'ps.desc': 'Keine Generatoren, kein Lärm, kein Diesel. Unsere Fossibot F2400 Powerstationen liefern saubere, portable Energie — für jede Location und jeden Anlass.',
    'ps.card1.title': 'Lautsprecher',
    'ps.card1.desc': 'Aktiv-Speaker & PA-Anlagen — stundenlang, kein Strom nötig',
    'ps.card2.title': 'Licht & Effekte',
    'ps.card2.desc': 'Laserbar, Nebel & LEDs — überall ohne Stromanschluss',
    'ps.card3.title': 'DJ Equipment',
    'ps.card3.desc': 'Controller, Mixer & Monitore — volle Performance im Freien',
    'ps.card4.title': 'Filming & Content',
    'ps.card4.desc': 'Kameras, Drohnen & Laptops — ideal für Drehtage on location',
    'ps.cta': '📅 Jetzt buchen',
    'ps.spec1': 'Ausgangsleistung',
    'ps.spec2': 'Kapazität',
    'ps.spec3': '100% sauber',
    'ps.spec3.sub': 'Kein Generator · Kein Lärm',
    'ps.spec4': 'Alle Gerätetypen',
    'booking.label': 'Direkt online buchen',
    'booking.title': 'Alle Geräte. Verfügbarkeit prüfen.',
    'booking.sub': 'Wähle dein Equipment, prüfe die Verfügbarkeit und buche direkt — ohne Umwege.',
    'pk.badge': '⚡ Neu — Exklusiv bei LOUD',
    'pk.desc': 'Donauinsel, Prater, Rooftop — 100% batteriebetrieben, kein Strom nötig, überall einsetzbar.',
    'pk.included': 'Was dabei ist — alles inklusive',
    'pk.item1.desc': '126dB · 40h Akku · Wetterfest',
    'pk.item2.desc': 'Profi Lichtshow · Plug & Play',
    'pk.item3.desc': '2400W · Versorgt alles stundenlang',
    'pk.item4.desc': 'Optimal ausgerichtet · Stabil',
    'pk.item5.desc': 'Gartenwagen · Kein Generator',
    'pk.for': 'Perfekt für:',
    'rev.google': '⭐ 5.0 · 12 Bewertungen auf Google',
    'rev.all': 'Alle Bewertungen auf Google ansehen →',
    'faq.1.q': 'Brauche ich technisches Wissen?',
    'faq.1.a': 'Kurz gesagt: nein. Unsere Systeme sind so einfach wie möglich gehalten — vor allem die Akku-Lautsprecher, die einfach per Bluetooth verbunden werden. Bei komplexeren Setups schicken wir dir vor der Abholung eine PDF-Anleitung mit Aufbau und Troubleshooting, damit du für alles gewappnet bist.',
    'faq.2.q': 'Gibt es eine Kaution oder einen Selbstbehalt?',
    'faq.2.a': 'Keine Kaution — du hinterlegst nichts im Voraus. Das Equipment ist vollversichert. Bei normaler Nutzung entstehen keinerlei Kosten. Nur bei grober Fahrlässigkeit greift ein Selbstbehalt von €150 — deutlich weniger als bei anderen Anbietern. Für nur €9 kannst du diesen beim Checkout auf €0 reduzieren.',
    'faq.3.q': 'Kann ich auch kurzfristig buchen?',
    'faq.3.a': 'Ja — du kannst theoretisch eine Stunde im Voraus buchen, solange das Equipment verfügbar ist. Bei Abholbuchungen kein Problem. Bei Lieferungen unter 24h im Voraus melden wir uns sofort und finden gemeinsam eine Lösung.',
    'faq.4.q': 'Wie funktioniert die Lieferung?',
    'faq.4.a': 'Lieferung & Abholung nach dem Event kostet €49 Flatrate in ganz Wien. Aufbau & Soundcheck gibt\'s ab €99 on top. Buchung bis 18:00 Uhr = Lieferung am nächsten Tag garantiert.',
    'faq.5.q': 'Liefert ihr auch außerhalb von Wien?',
    'faq.5.a': 'Ja — wir liefern innerhalb von 99km ab der Wiener Stadtgrenze, also ganz Niederösterreich. Den Lieferaufpreis kannst du direkt beim Checkout hinzufügen. Für größere Distanzen einfach anfragen.',
    'faq.6.q': 'Kann ich eigene Musik abspielen?',
    'faq.6.a': 'Absolut — fast alle unsere Speaker verbinden sich per Bluetooth, AUX oder USB. DJ-Controller oder Mixer anschließen geht auch — gib uns nach der Buchung kurz Bescheid welches Kabel du brauchst und wir legen\'s dazu.',
    'faq.7.q': 'Was passiert wenn etwas kaputt geht?',
    'faq.7.a': 'Passiert — kein Drama. Das Equipment ist versichert. Wichtig: meld dich sofort bei uns, damit wir schnell reagieren können. Bei normalen Gebrauchsspuren entstehen keine Kosten — der €150 Selbstbehalt greift nur bei grober Fahrlässigkeit.',
    'faq.8.q': 'Kann ich mein Paket anpassen?',
    'faq.8.a': 'Ja — beim Checkout kannst du direkt Extra-Equipment dazubuchen. Auf unserer Produktseite siehst du alles im Sortiment. Wenn du etwas Bestimmtes suchst, schick uns kurz eine WhatsApp oder Email — wir antworten schnell.',
    'footer.contact': 'Kontakt',
    'chatbot.greeting': 'Hey! 👋 Welche Art von Event planst du?',
    'chatbot.placeholder': 'Schreib eine Nachricht…',
    'chatbot.title': 'Bassi 🎵',
    'chatbot.subtitle': 'Online · Antwortet sofort',
    'chatbot.error': 'Ups, da ist was schiefgegangen. Schreib uns direkt auf WhatsApp! 💬',
  },
  en: {
    'nav.range': 'Range',
    'nav.packages': 'Packages',
    'nav.book': 'Book now',
    'hero.pill': 'Central Vienna — easy pickup',
    'hero.sub': 'Rent sound, lighting & effects — book online in minutes, pick up in central Vienna.',
    'hero.cta': 'See packages',
    'hero.trust': 'No deposit · Free pickup Vienna · Available now',
    'hero.brands': 'Trusted by',
    'trust.1.title': 'No deposit',
    'trust.1.sub': 'Just book and go',
    'trust.2.title': 'Delivery from €49',
    'trust.2.sub': 'Setup & soundcheck from €99',
    'trust.3.title': 'Book online',
    'trust.3.sub': 'Package, Pay, Play',
    'trust.4.title': 'Free pickup',
    'trust.4.sub': 'Central Vienna — easy to reach',
    'pkg.title': 'Our packages',
    'pkg.loud.desc': '2× JBL PartyBox Stage 320 and 2× speaker stands.',
    'pkg.louder.desc': '2× Soundboks 4 and 2× speaker stands.',
    'pkg.addon.desc': 'Upgrade your package — add what you need',
    'range.title': 'What are you planning?',
    'range.1.sub': 'Indoors · up to 50 people',
    'range.1': 'House party',
    'range.2.sub': 'Outdoors · no power needed · up to 100 people',
    'range.2': 'Garden party',
    'range.3.sub': 'PA · Monitors · Extra gear',
    'range.3': 'DJ Setup',
    'range.4.sub': 'Wedding · Corporate · Large event',
    'range.4': 'Get a custom quote',
    'del.title': 'We come to you.',
    'del.f1': 'Vienna — €49 flat rate, all districts',
    'del.f2': 'Lower Austria — price by distance',
    'del.f3': 'Setup & soundcheck available from €99',
    'del.f4': 'Book by 6pm = delivery next day',
    'del.f5': 'Collection after your event included',
    'del.cta': '💬 Request delivery',
    'rev.title': 'What our customers say',
    'cov.title': 'Vienna & all of Lower Austria',
    'cov.sub': 'We deliver to all Vienna districts and all of Lower Austria. Free pickup at our location in Vienna 5.',
    'cov.cta': 'Book equipment now →',
    'premium.cta': '✉️ Send an enquiry',
    'footer.tagline': 'Party equipment rental in Vienna and Lower Austria. Simple, fast, professional.',
    'ps.title': 'POWER WITHOUT LIMITS',
    'ps.desc': 'No generators, no noise, no diesel. Our Fossibot F2400 power stations deliver clean, portable energy — for any location and any occasion.',
    'ps.card1.title': 'Speakers',
    'ps.card1.desc': 'Active speakers & PA systems — hours of runtime, no mains needed',
    'ps.card2.title': 'Lights & Effects',
    'ps.card2.desc': 'Laser bar, fog machine & LEDs — anywhere, no power outlet required',
    'ps.card3.title': 'DJ Equipment',
    'ps.card3.desc': 'Controllers, mixers & monitors — full DJ performance outdoors',
    'ps.card4.title': 'Filming & Content',
    'ps.card4.desc': 'Cameras, drones & laptops — perfect for shoot days on location',
    'ps.cta': '📅 Book now',
    'ps.spec1': 'Output power',
    'ps.spec2': 'Capacity',
    'ps.spec3': '100% clean',
    'ps.spec3.sub': 'No generator · No noise',
    'ps.spec4': 'All device types',
    'booking.label': 'Book directly online',
    'booking.title': 'All equipment. Check availability.',
    'booking.sub': 'Browse equipment, check availability and book directly — no back and forth.',
    'pk.badge': '⚡ New — Exclusive to LOUD',
    'pk.desc': 'Donauinsel, Prater, rooftops — 100% battery powered, no mains needed, usable anywhere.',
    'pk.included': "What's included — everything",
    'pk.item1.desc': '126dB · 40h battery · Weatherproof',
    'pk.item2.desc': 'Pro light show · Plug & Play',
    'pk.item3.desc': '2400W · Powers everything for hours',
    'pk.item4.desc': 'Optimally positioned · Stable',
    'pk.item5.desc': 'Garden trolley · No generator',
    'pk.for': 'Perfect for:',
    'rev.google': '⭐ 5.0 · 12 reviews on Google',
    'rev.all': 'See all reviews on Google →',
    'faq.1.q': 'Do I need technical knowledge?',
    'faq.1.a': 'Short answer: no. Our systems are kept as simple as possible — especially the battery speakers, which just connect via Bluetooth. For more complex setups we send you a PDF guide with setup instructions and troubleshooting before pickup, so you\'re prepared for everything.',
    'faq.2.q': 'Is there a deposit or excess?',
    'faq.2.a': 'No deposit — you don\'t put anything down upfront. The equipment is fully insured. For normal use there are no costs whatsoever. Only in cases of gross negligence does an excess of €150 apply — far less than other providers. For just €9 you can reduce this to €0 at checkout.',
    'faq.3.q': 'Can I book last minute?',
    'faq.3.a': 'Yes — in theory you can book an hour in advance, as long as the equipment is available. For pickup bookings no problem at all. For deliveries with less than 24h notice we\'ll get in touch immediately and find a solution together.',
    'faq.4.q': 'How does delivery work?',
    'faq.4.a': 'Delivery & collection after your event costs €49 flat rate across all of Vienna. Setup & soundcheck is available from €99 on top. Book by 6pm = delivery next day guaranteed.',
    'faq.5.q': 'Do you deliver outside Vienna?',
    'faq.5.a': 'Yes — we deliver within 99km of the Vienna city boundary, covering all of Lower Austria. You can add the delivery surcharge directly at checkout. For longer distances just get in touch.',
    'faq.6.q': 'Can I play my own music?',
    'faq.6.a': 'Absolutely — almost all our speakers connect via Bluetooth, AUX or USB. Connecting a DJ controller or mixer works too — just let us know after booking which cable you need and we\'ll include it.',
    'faq.7.q': 'What happens if something breaks?',
    'faq.7.a': 'It happens — no drama. The equipment is insured. Important: let us know immediately so we can react quickly. Normal wear and tear has no costs — the €150 excess only applies in cases of gross negligence.',
    'faq.8.q': 'Can I customise my package?',
    'faq.8.a': 'Yes — at checkout you can add extra equipment directly. On our product page you can see everything we carry. If you\'re looking for something specific, send us a quick WhatsApp or email — we respond fast.',
    'footer.contact': 'Contact',
    'chatbot.greeting': 'Hey! 👋 What kind of event are you planning?',
    'chatbot.placeholder': 'Write a message…',
    'chatbot.title': 'Bassi 🎵',
    'chatbot.subtitle': 'Online · Replies instantly',
    'chatbot.error': 'Something went wrong. Message us directly on WhatsApp! 💬',
  }
};

let currentLang = 'de';

function setLang(lang) {
  currentLang = lang;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[lang][key]) el.textContent = translations[lang][key];
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[lang][key]) el.placeholder = translations[lang][key];
  });
  localStorage.setItem('loud-lang', lang);

  if (window.chatbot) window.chatbot.updateLang(lang);
}

/* ── FAQ ACCORDION ── */
function initFAQ() {
  document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => item.classList.toggle('open'));
  });
}

/* ── HAMBURGER MENU ── */
function initHamburger() {
  const btn = document.getElementById('hamburger');
  const overlay = document.getElementById('nav-overlay');
  if (!btn || !overlay) return;

  btn.addEventListener('click', () => {
    const isOpen = overlay.classList.toggle('open');
    btn.classList.toggle('open', isOpen);
    btn.setAttribute('aria-expanded', isOpen);
    overlay.setAttribute('aria-hidden', !isOpen);
    if (isOpen) {
      clearTimeout(menuActiveTimer);
      document.body.classList.add('menu-active');
    } else {
      endMenuActiveAfterSlide(overlay);
    }
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  overlay.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeHamburger);
  });
}

function closeHamburger() {
  const btn = document.getElementById('hamburger');
  const overlay = document.getElementById('nav-overlay');
  if (!overlay) return;
  overlay.classList.remove('open');
  btn && btn.classList.remove('open');
  btn && btn.setAttribute('aria-expanded', 'false');
  overlay.setAttribute('aria-hidden', 'true');
  endMenuActiveAfterSlide(overlay);
  document.body.style.overflow = '';
}

// .menu-active stays on until the overlay has slid fully closed, so it
// stays above the chat bubble and Booqable launcher for the whole slide.
var menuActiveTimer = null;
function endMenuActiveAfterSlide(overlay) {
  clearTimeout(menuActiveTimer);
  var done = function () {
    clearTimeout(menuActiveTimer);
    overlay.removeEventListener('transitionend', onEnd);
    if (!overlay.classList.contains('open')) document.body.classList.remove('menu-active');
  };
  var onEnd = function (e) { if (e.target === overlay && e.propertyName === 'transform') done(); };
  overlay.addEventListener('transitionend', onEnd);
  menuActiveTimer = setTimeout(done, 500);   // fallback if transitionend never fires
}

/* ── AGB MODAL ── */
function openAGB(e) {
  e && e.preventDefault();
  const modal = document.getElementById('agb-modal');
  if (modal) { modal.classList.add('open'); document.body.style.overflow = 'hidden'; }
}
function closeAGB() {
  const modal = document.getElementById('agb-modal');
  if (modal) { modal.classList.remove('open'); document.body.style.overflow = ''; }
}

/* ── CHATBOT ── */
class Chatbot {
  constructor() {
    this.isOpen = false;
    this.history = []; // {role, content} pairs for API
    this.lang = currentLang;
    this.busy = false;
    this.render();
    this.attachEvents();
  }

  render() {
    const el = document.createElement('div');
    el.id = 'chatbot-root';
    el.innerHTML = `
      <button class="chatbot-trigger" id="chatbot-trigger" aria-label="Chat öffnen">💬</button>
      <div class="chatbot-window" id="chatbot-window" role="dialog" aria-label="Party Assistent">
        <div class="chatbot-header">
          <div class="chatbot-avatar">🎉</div>
          <div class="chatbot-title">
            <strong id="cb-title" data-i18n="chatbot.title">${translations[this.lang]['chatbot.title']}</strong>
            <span id="cb-subtitle" data-i18n="chatbot.subtitle">${translations[this.lang]['chatbot.subtitle']}</span>
          </div>
          <button class="chatbot-close" id="chatbot-close" aria-label="Schließen">✕</button>
        </div>
        <div class="chatbot-messages" id="chatbot-messages"></div>
        <div class="chatbot-input-area">
          <input type="text" class="chatbot-input" id="chatbot-input"
            placeholder="${translations[this.lang]['chatbot.placeholder']}"
            data-i18n-placeholder="chatbot.placeholder"
            autocomplete="off" maxlength="400">
          <button class="chatbot-send" id="chatbot-send" aria-label="Senden">↑</button>
        </div>
      </div>
    `;
    document.body.appendChild(el);
  }

  attachEvents() {
    document.getElementById('chatbot-trigger').addEventListener('click', () => this.open());
    document.getElementById('chatbot-close').addEventListener('click', () => this.close());

    const input = document.getElementById('chatbot-input');
    const send = document.getElementById('chatbot-send');

    send.addEventListener('click', () => this.submitInput());
    input.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); this.submitInput(); } });
  }

  open() {
    this.isOpen = true;
    document.getElementById('chatbot-trigger').classList.add('hidden');
    document.getElementById('chatbot-window').classList.add('open');
    document.getElementById('chatbot-input').focus();
    if (this.history.length === 0) this.addGreeting();
    PopupGuard.sync();
  }

  close() {
    this.isOpen = false;
    document.getElementById('chatbot-trigger').classList.remove('hidden');
    document.getElementById('chatbot-window').classList.remove('open');
    PopupGuard.sync();
  }

  addGreeting() {
    const greeting = translations[this.lang]['chatbot.greeting'];
    this.addMessage('bot', greeting);
    this.history.push({ role: 'assistant', content: greeting });
  }

  addMessage(role, text) {
    const msgs = document.getElementById('chatbot-messages');
    const div = document.createElement('div');
    div.className = `chat-msg ${role}`;
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  showTyping() {
    const msgs = document.getElementById('chatbot-messages');
    const div = document.createElement('div');
    div.className = 'chatbot-typing';
    div.id = 'chatbot-typing';
    div.innerHTML = '<span></span><span></span><span></span>';
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  hideTyping() {
    const t = document.getElementById('chatbot-typing');
    if (t) t.remove();
  }

  setBusy(busy) {
    this.busy = busy;
    const send = document.getElementById('chatbot-send');
    const input = document.getElementById('chatbot-input');
    if (send) send.disabled = busy;
    if (input) input.disabled = busy;
  }

  submitInput() {
    if (this.busy) return;
    const input = document.getElementById('chatbot-input');
    const text = input.value.trim();
    if (!text) return;
    input.value = '';
    this.addMessage('user', text);
    this.history.push({ role: 'user', content: text });
    this.sendToAPI();
  }

  async sendToAPI() {
    this.setBusy(true);
    this.showTyping();
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: this.history, language: this.lang })
      });
      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      const reply = data.response || translations[this.lang]['chatbot.error'];
      this.hideTyping();
      this.addMessage('bot', reply);
      this.history.push({ role: 'assistant', content: reply });
    } catch {
      this.hideTyping();
      this.addMessage('bot', translations[this.lang]['chatbot.error']);
    } finally {
      this.setBusy(false);
    }
  }

  updateLang(lang) {
    this.lang = lang;
    const titleEl = document.getElementById('cb-title');
    const subtitleEl = document.getElementById('cb-subtitle');
    const inputEl = document.getElementById('chatbot-input');
    if (titleEl) titleEl.textContent = translations[lang]['chatbot.title'];
    if (subtitleEl) subtitleEl.textContent = translations[lang]['chatbot.subtitle'];
    if (inputEl) inputEl.placeholder = translations[lang]['chatbot.placeholder'];
  }
}

/* ── HERO VIDEO — slow-mo loop between clip start and end ── */
function initHeroVideo() {
  const video = document.getElementById('hero-video');
  if (!video) return;

  const CLIP_START  = 3;   // seconds into the raw file
  const CLIP_END    = 11;  // seconds into the raw file
  const PLAY_RATE   = 0.4; // 0.4× = slow motion

  function startClip() {
    video.currentTime = CLIP_START;
    video.playbackRate = PLAY_RATE;
    video.play().catch(() => {}); // silently handle autoplay blocks
  }

  video.addEventListener('loadedmetadata', startClip);

  video.addEventListener('timeupdate', () => {
    if (video.currentTime >= CLIP_END) {
      video.currentTime = CLIP_START;
    }
  });

  // Fallback: if metadata already loaded (cached)
  if (video.readyState >= 1) startClip();
}


/* ── POPUP GUARD (mobile) ──
   Makes the chatbot and the Booqable booking popup mutually exclusive on
   mobile. Booqable injects its own elements (cart button, cart/checkout
   panel) at the end of <body>, so they are detected rather than referenced:
   any top-level body child whose tag/id/class mentions "booqable" (or an
   iframe loaded from booqable) is tagged with [data-bq-ui]. Our own
   .booqable-product / .booqable-datepicker placeholders live inside page
   sections, so they are never top-level and never tagged.
   - Chat open      → body.chat-modal-open hides all Booqable UI (CSS).
   - Booqable panel → closes the chat and hides its launcher (body.bq-modal-open). */
const PopupGuard = {
  mq: window.matchMedia('(max-width: 900px)'),
  scheduled: false,

  isBooqableNode(el) {
    if (el.id === 'chatbot-root' || el.matches('script,style,link,noscript,template')) return false;
    if (el.tagName === 'IFRAME' && /booqable/i.test(el.src || '')) return true;
    const cls = typeof el.className === 'string' ? el.className : (el.getAttribute('class') || '');
    return /booqable/i.test(`${el.tagName} ${el.id} ${cls}`);
  },

  tagRoots() {
    const roots = [];
    for (const el of document.body.children) {
      if (this.isBooqableNode(el)) {
        if (!el.hasAttribute('data-bq-ui')) el.setAttribute('data-bq-ui', '');
        roots.push(el);
      }
    }
    return roots;
  },

  // A Booqable popup counts as open when one of its visible elements covers
  // at least half the viewport (a floating cart button never does).
  booqablePopupOpen(roots) {
    const vw = window.innerWidth, vh = window.innerHeight;
    const big = el => {
      const r = el.getBoundingClientRect();
      const w = Math.max(0, Math.min(r.right, vw) - Math.max(r.left, 0));
      const h = Math.max(0, Math.min(r.bottom, vh) - Math.max(r.top, 0));
      if (w * h < vw * vh * 0.5) return false;
      const cs = getComputedStyle(el);
      return cs.display !== 'none' && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.05 && cs.pointerEvents !== 'none';
    };
    return roots.some(root => {
      if (big(root)) return true;
      const scope = root.shadowRoot || root;
      return [...scope.querySelectorAll('*')].some(big);
    });
  },

  sync() {
    const body = document.body;
    const roots = this.tagRoots();
    const mobile = this.mq.matches;
    const chatOpen = !!(window.chatbot && window.chatbot.isOpen);

    // Chat takes priority while open: Booqable UI is hidden, so it can't be
    // measured as "open" — only check Booqable when the chat is closed.
    const bqOpen = mobile && !chatOpen && this.booqablePopupOpen(roots);

    body.classList.toggle('chat-modal-open', mobile && chatOpen);
    body.classList.toggle('bq-modal-open', bqOpen);

    // Lock page scroll behind the full-screen chat on mobile.
    if (mobile && chatOpen) {
      if (!this.lockedScroll) { body.style.overflow = 'hidden'; this.lockedScroll = true; }
    }
    else if (this.lockedScroll) { body.style.overflow = ''; this.lockedScroll = false; }
  },

  schedule() {
    if (this.scheduled) return;
    this.scheduled = true;
    requestAnimationFrame(() => { this.scheduled = false; this.sync(); });
  },

  init() {
    // Booqable opens its popup from its own code; watch the DOM for it.
    new MutationObserver(() => this.schedule()).observe(document.body, {
      childList: true, subtree: true, attributes: true,
      attributeFilter: ['class', 'style', 'open', 'hidden', 'aria-hidden'],
    });
    // Booqable popups open on a click/tap; re-check after its handlers run.
    document.addEventListener('click', () => setTimeout(() => this.schedule(), 50), true);
    this.mq.addEventListener('change', () => this.sync());
    window.addEventListener('resize', () => this.schedule());
    this.sync();
  },
};

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  // Language auto-detect
  const saved = localStorage.getItem('loud-lang');
  const browser = navigator.language?.startsWith('de') ? 'de' : 'en';
  setLang(saved || browser);

  initHeroVideo();
  initFAQ();
  initHamburger();

  // AGB modal backdrop close
  const agbModal = document.getElementById('agb-modal');
  if (agbModal) {
    agbModal.addEventListener('click', e => { if (e.target === agbModal) closeAGB(); });
  }

  // Chatbot
  window.chatbot = new Chatbot();
  PopupGuard.init();
});

/* ══════════════════════════
   HERO — trusted brands reel
   Shows one logo at a time; every few seconds the current one slides
   out to the left as the next slides in from the right, looping.
   ══════════════════════════ */
(function () {
  var reel = document.querySelector('.hero-brands-reel');
  if (!reel) return;
  var logos = reel.querySelectorAll('img');
  if (logos.length < 2) return;
  var INTERVAL_MS = 2500;
  var i = 0;
  setInterval(function () {
    if (document.hidden) return;
    var out = logos[i];
    i = (i + 1) % logos.length;
    var next = logos[i];
    out.classList.remove('is-active');
    out.classList.add('is-leaving');
    next.classList.remove('is-leaving');
    next.classList.add('is-active');
    // once it has slid out, park it back on the right, unseen, ready to come in again
    setTimeout(function () { if (!out.classList.contains('is-active')) out.classList.remove('is-leaving'); }, 700);
  }, INTERVAL_MS);
})();

/* ══════════════════════════
   TEXTURE — keep the tiled concrete continuous across sections.
   Each .texture section offsets its tiling by its own page position,
   so stacked sections read as one wall instead of restarting the tile.
   ══════════════════════════ */
(function () {
  var sections = document.querySelectorAll('.texture');
  if (!sections.length) return;
  function align() {
    sections.forEach(function (el) {
      var y = el.getBoundingClientRect().top + window.scrollY;
      el.style.setProperty('--tex-y', Math.round(y) + 'px');
    });
  }
  window.addEventListener('load', align);
  window.addEventListener('resize', align);
  // content above can change height (language switch, late-loading widgets)
  if (window.ResizeObserver) new ResizeObserver(align).observe(document.body);
  align();
})();

/* ══════════════════════════
   COVERAGE — location tags marquee
   Duplicates the tag list once so the strip can scroll -50% and wrap
   seamlessly; speed is constant whatever the number of tags.
   ══════════════════════════ */
(function () {
  var wrap = document.querySelector('.coverage-marquee');
  if (!wrap) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var list = wrap.querySelector('.coverage-tags');
  var SPEED_PX_PER_S = 24.5;   // 35 - 30%
  Array.prototype.slice.call(list.children).forEach(function (tag) {
    var c = tag.cloneNode(true);
    c.setAttribute('aria-hidden', 'true');
    list.appendChild(c);
  });
  wrap.classList.add('is-marquee');
  function setSpeed() {
    var oneSet = list.scrollWidth / 2;
    list.style.setProperty('--marquee-dur', Math.max(10, oneSet / SPEED_PX_PER_S) + 's');
  }
  setSpeed();
  window.addEventListener('load', setSpeed);   // web fonts can change tag widths
})();


/* ══════════════════════════
   PACKAGES — mobile carousel
   CSS turns the grid into a snap-scrolling strip at <=900px, with the
   next package already in view. This adds the dots.
   ══════════════════════════ */
(function () {
  var grid = document.querySelector('.packages-grid');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.children).filter(function (c) {
    return getComputedStyle(c).display !== 'none';   // skip collapsed cards
  });
  if (cards.length < 2) return;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var dots = document.createElement('div');
  dots.className = 'pkg-dots';
  dots.setAttribute('aria-hidden', 'true');   // swipe / tab is the real control
  cards.forEach(function (card, i) {
    var d = document.createElement('button');
    d.type = 'button';
    d.className = 'carousel-dot';
    d.tabIndex = -1;
    d.addEventListener('click', function () {
      grid.scrollTo({ left: card.offsetLeft - grid.offsetLeft - 20, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
    dots.appendChild(d);
  });
  grid.parentNode.insertBefore(dots, grid.nextSibling);

  function markActive() {
    var best = 0, bestDist = Infinity;
    cards.forEach(function (card, i) {
      var dist = Math.abs(card.getBoundingClientRect().left - grid.getBoundingClientRect().left - 20);
      if (dist < bestDist) { bestDist = dist; best = i; }
    });
    // scrolled to the end: the last entry can't reach the left edge
    if (grid.scrollLeft >= grid.scrollWidth - grid.clientWidth - 2) best = cards.length - 1;
    Array.prototype.forEach.call(dots.children, function (d, i) {
      d.classList.toggle('is-active', i === best);
    });
  }

  grid.addEventListener('scroll', markActive, { passive: true });

  // Package photos and add-on tiles are booking links: each opens its
  // Booqable product (the hidden widget named in data-bq).
  Array.prototype.forEach.call(document.querySelectorAll('[data-bq]'), function (el) {
    function book() {
      var b = document.querySelector('#' + el.dataset.bq + ' button, #' + el.dataset.bq + ' a');
      if (b) b.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window }));
    }
    el.addEventListener('click', book);
    el.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); book(); }
    });
  });

  markActive();
})();


/* ══════════════════════════
   REVIEWS — mobile carousel
   At <=900px the review cards and mini reviews move into a swipeable
   strip of slots, each slightly narrower than the screen so the next one
   peeks in. Every slot is as tall as the tallest single review; shorter
   reviews are stacked into one slot while they fit. Above 900px the
   reviews go back to their grid.
   ══════════════════════════ */
(function () {
  var section = document.getElementById('reviews');
  if (!section) return;
  var grid = section.querySelector('.reviews-grid');
  if (!grid) return;
  var items = Array.prototype.slice.call(section.querySelectorAll('.review-card, .review-mini'));
  if (items.length < 2) return;
  var homes = items.map(function (el) { return { el: el, parent: el.parentNode, next: el.nextSibling }; });
  var mq = window.matchMedia('(max-width: 900px)');
  var GAP = 12;
  var strip = null;

  function restoreHomes() {
    for (var i = homes.length - 1; i >= 0; i--) {
      var h = homes[i];
      h.parent.insertBefore(h.el, h.next && h.next.parentNode === h.parent ? h.next : null);
    }
  }

  function teardown() {
    if (!strip) return;
    restoreHomes();
    strip.parentNode.removeChild(strip);
    strip = null;
    section.classList.remove('has-rev-carousel');
  }

  function build() {
    teardown();
    strip = document.createElement('div');
    strip.className = 'rev-carousel';
    strip.setAttribute('aria-label', 'Kundenstimmen');
    grid.parentNode.insertBefore(strip, grid);
    section.classList.add('has-rev-carousel');

    // measure every review at slot width
    var probe = document.createElement('div');
    probe.className = 'rev-slot';
    strip.appendChild(probe);
    var heights = items.map(function (el) {
      probe.appendChild(el);
      return el.getBoundingClientRect().height;
    });
    var slotH = Math.max.apply(null, heights);
    strip.removeChild(probe);

    // greedy packing in original order
    var cur = null, used = 0;
    items.forEach(function (el, i) {
      var need = heights[i] + (cur && cur.childNodes.length ? GAP : 0);
      if (!cur || used + need > slotH + 0.5) {
        cur = document.createElement('div');
        cur.className = 'rev-slot';
        cur.style.height = slotH + 'px';
        strip.appendChild(cur);
        used = heights[i];
      } else {
        used += need;
      }
      cur.appendChild(el);
    });
  }

  function sync() { if (mq.matches) build(); else teardown(); }
  var lastW = window.innerWidth, rT = null;
  window.addEventListener('resize', function () {
    if (window.innerWidth === lastW) return;     // ignore mobile URL-bar height changes
    lastW = window.innerWidth;
    clearTimeout(rT);
    rT = setTimeout(sync, 200);
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (strip) build(); });
  sync();
})();


/* ══════════════════════════
   SLIDES — file cabinet
   The four speaker sections share a constant total height: one section is
   "pulled out" to its full height while the others rest at a smaller
   size, like files in a cabinet. Which one is pulled out depends on which
   section's resting top edge is nearest a line 20% down the screen (zones
   back to back); before the first and after the last, they share the
   space evenly. Shares ease toward their targets at the same rate, so the
   total never changes.

   Performance: nothing is resized. Every section keeps its full height
   and sits absolutely in a fixed-height container; the script only sets
   transforms (each section's offset, and its text's vertical centring),
   so a frame is compositor work with no layout or forced reflow. All
   measurements are cached and only redone on resize.
   ══════════════════════════ */
(function () {
  var stack = document.querySelector('.slides-stack');
  var slides = stack ? Array.prototype.slice.call(stack.querySelectorAll(':scope > section.slide')) : [];
  if (slides.length < 2) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;  // keep full size, stacked normally

  var MARK = 0.5;                    // trigger line, as a share of the screen height from the top
  var TAU = 140;                     // ms: how quickly shares catch up with their targets
  var root = document.documentElement;
  var links = slides.map(function (s) { return s.querySelector('.slide-link, .slide-head'); });
  var linkTop = [], linkH = [];
  var n = slides.length;
  var MAX = 0, MIN = 0, EVEN = 0, stackTop = 0, vh = 0;
  var current = [], shown = [];
  var openIdx = -1, raf = null, last = 0;

  root.classList.add('slides-anim');

  function measure() {
    MAX = slides[0].offsetHeight;                       // full height (from CSS)
    var rest = parseFloat(getComputedStyle(slides[0]).getPropertyValue('--slide-rest'));
    var need = 0;                                       // never smaller than a title needs
    links.forEach(function (l, i) {
      linkTop[i] = l ? l.offsetTop : 0;                 // where it sits at full height
      linkH[i] = l ? l.offsetHeight : 0;
      if (l) need = Math.max(need, l.offsetHeight);
    });
    MIN = Math.max(rest > 0 ? rest : Math.round(MAX / 2), need);
    EVEN = (MAX + MIN * (n - 1)) / n;
    stack.style.height = (MAX + MIN * (n - 1)) + 'px';   // the constant total
    stackTop = stack.getBoundingClientRect().top + window.scrollY;
    vh = window.innerHeight;
    var a = activeIndex(window.scrollY);
    current = slides.map(function (_, i) { return target(i, a); });   // start settled
    shown = [];
    markOpen(a);
    apply();
  }

  // The scroll range from the stack's top reaching the trigger line to its
  // bottom reaching it is split into n equal zones, so every section stays
  // open for the same amount of scrolling (EVEN px each, the average share).
  function activeIndex(scrollY) {
    var d = scrollY + vh * MARK - stackTop;    // trigger line, in stack coordinates
    var i = Math.floor(d / EVEN);
    return i >= 0 && i < n ? i : -1;
  }
  function target(i, a) { return a < 0 ? EVEN : (i === a ? MAX : MIN); }

  function markOpen(a) {
    if (a === openIdx) return;
    openIdx = a;
    slides.forEach(function (s, i) { s.classList.toggle('is-open', i === a); });
  }

  // Each section starts where the visible part of the one above ends and
  // covers the rest of it; its text is shifted to the middle of its own
  // visible part. Only changed values are written.
  function apply() {
    var y = 0;
    for (var i = 0; i < n; i++) {
      var h = current[i];
      // text: centred in the visible part when closed, back at its own
      // place (centred, or the packages heading at the top) when open
      var t = MAX > MIN ? Math.min(1, Math.max(0, (h - MIN) / (MAX - MIN))) : 1;
      var closedTop = (MIN - linkH[i]) / 2;
      var shift = closedTop + t * (linkTop[i] - closedTop) - linkTop[i];
      var off = Math.round(y * 2) / 2, txt = Math.round(shift * 2) / 2;
      var key = off + '|' + txt;
      if (shown[i] !== key) {
        shown[i] = key;
        slides[i].style.transform = 'translate3d(0,' + off + 'px,0)';
        if (links[i]) links[i].style.transform = 'translate3d(0,' + txt + 'px,0)';
      }
      y += h;
    }
  }

  function frame(t) {
    var dt = last ? Math.min(64, t - last) : 16;
    last = t;
    var a = activeIndex(window.scrollY);
    markOpen(a);
    var k = 1 - Math.exp(-dt / TAU), moving = false;
    for (var i = 0; i < n; i++) {
      var goal = target(i, a), diff = goal - current[i];
      if (Math.abs(diff) < 0.25) { current[i] = goal; continue; }
      current[i] += diff * k;
      moving = true;
    }
    apply();
    if (moving) raf = requestAnimationFrame(frame);
    else { raf = null; last = 0; }
  }
  function request() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }

  window.addEventListener('scroll', request, { passive: true });
  var lastW = window.innerWidth, rt = null;
  window.addEventListener('resize', function () {
    clearTimeout(rt);
    rt = setTimeout(function () {
      if (window.innerWidth !== lastW) { lastW = window.innerWidth; measure(); }
      else { vh = window.innerHeight; stackTop = stack.getBoundingClientRect().top + window.scrollY; request(); }   // mobile URL bar
    }, 150);
  });
  window.addEventListener('load', measure);              // content above may change height as it loads
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  measure();
})();


/* ══════════════════════════
   BOOQABLE POPUP — pure black background
   Booqable builds its product popup itself and styles it with its own
   classes, so it is found rather than named: inside anything Booqable
   adds (class/id mentioning "booqable", or tagged [data-bq-ui], shadow
   roots included), any large white box is the popup panel. It gets a pure
   black background inline; inside it, white wrappers turn transparent and dark
   text turns white. Form fields and buttons are left as Booqable draws them.
   ══════════════════════════ */
(function () {
  var ROOTS = '[class*="booqable"], [id*="booqable"], [data-bq-ui], .booqable-quickview-inner';
  function collect(root, out) {
    root.querySelectorAll(ROOTS).forEach(function (el) {
      if (el.closest('.booqable-product, .booqable-datepicker')) return;   // our hidden placeholders
      out.push(el);
    });
    root.querySelectorAll('*').forEach(function (el) { if (el.shadowRoot) collect(el.shadowRoot, out); });
    return out;
  }
  function rgb(c) { var m = c.match(/rgba?\(([\d.]+), ([\d.]+), ([\d.]+)(?:, ([\d.]+))?\)/); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null; }
  function isWhiteBg(c) { var v = rgb(c); return v && v[3] > 0.9 && v[0] > 240 && v[1] > 240 && v[2] > 240; }
  // light grey or see-through white, as behind the bundle items' thumbnails
  function isFadedLight(c) { var v = rgb(c); return v && v[3] > 0 && Math.max(v[0], v[1], v[2]) - Math.min(v[0], v[1], v[2]) < 30 && (v[0] + v[1] + v[2]) / 3 > 150; }
  function isDarkText(c) { var v = rgb(c); return v && (0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]) < 110; }
  function skip(el) { return el.closest('input, select, textarea, button, [role="button"], img, picture'); }
  function darken(panel) {
    var s = panel.style;
    s.setProperty('background', '#000', 'important');
    s.setProperty('color', '#fff', 'important');
    panel.setAttribute('data-bq-dark', '');
  }
  function apply() {
    collect(document, []).forEach(function (root) {
      [root].concat(Array.prototype.slice.call(root.querySelectorAll('*'))).forEach(function (el) {
        if (skip(el)) return;
        var cs = getComputedStyle(el);
        var panel = el.closest('[data-bq-dark]');
        if (!panel) {
          var r = el.getBoundingClientRect();
          if ((el.matches('.booqable-quickview-inner') || isWhiteBg(cs.backgroundColor)) && r.width >= 300 && r.height >= 200) darken(el);
          return;
        }
        if (el === panel) return;
        if (isWhiteBg(cs.backgroundColor) || isFadedLight(cs.backgroundColor)) el.style.setProperty('background-color', 'transparent', 'important');
        if (el.closest('.bq-bundle-contents')) {   // the bundle list's white fade
          el.style.setProperty('background-image', 'none', 'important');
          el.style.setProperty('background-color', 'transparent', 'important');
        }
        if (isDarkText(cs.color)) el.style.setProperty('color', '#fff', 'important');
      });
    });
  }
  var queued = false;
  new MutationObserver(function () {
    if (queued) return;
    queued = true;
    requestAnimationFrame(function () { queued = false; apply(); });
  }).observe(document.body, { childList: true, subtree: true });
})();
