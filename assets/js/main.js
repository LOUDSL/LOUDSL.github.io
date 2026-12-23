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
    'pkg.label': 'Unsere Pakete',
    'pkg.title': 'Alles dabei. Einfach buchen.',
    'pkg.sub': 'Komplette Setups — abgestimmt auf deine Eventgröße. Oder stell dir dein eigenes Paket zusammen.',
    'pkg.loud.desc': 'Hauspartys & Geburtstage bis 50 Personen — drinnen, wo die JBL Lichter für Stimmung sorgen',
    'pkg.louder.desc': 'Garten- & Outdoor-Events bis 100 Personen — kein Strom nötig, überall einsetzbar',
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
    'del.label': 'Lieferung & Aufbau',
    'del.title': 'Wir kommen zu dir.',
    'del.f1': 'Wien — €49 Flatrate, alle Bezirke',
    'del.f2': 'Niederösterreich — Preis nach Entfernung',
    'del.f3': 'Aufbau & Soundcheck auf Wunsch ab €99',
    'del.f4': 'Buchung bis 18:00 Uhr = Lieferung nächsten Tag',
    'del.f5': 'Abholung nach dem Event inklusive',
    'del.cta': '💬 Lieferung anfragen',
    'rev.label': 'Kundenstimmen',
    'rev.title': 'Was unsere Kunden sagen',
    'cov.label': 'Einsatzgebiet',
    'cov.title': 'Wien & ganz NÖ',
    'cov.sub': 'Wir liefern in alle Bezirke Wiens und in ganz Niederösterreich. Abholung kostenlos an unserem Standort in Wien 5.',
    'cov.cta': 'Jetzt Equipment buchen →',
    'faq.label': 'Häufige Fragen',
    'premium.title': 'Großes Event geplant?',
    'premium.sub': 'Firmenfeiern, Hochzeiten, Outdoor-Events — schreib uns und wir erstellen ein individuelles Angebot.',
    'premium.cta': '✉️ Anfrage per E-Mail',
    'footer.tagline': 'Party Equipment mieten in Wien und Niederösterreich. Einfach, schnell, professionell.',
    'footer.wa': '💬 WhatsApp uns',
    'ps.badge': 'Saubere Energie · Überall',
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
    'pkg.label': 'Our packages',
    'pkg.title': 'Everything included. Just book.',
    'pkg.sub': 'Complete setups tailored to your event size. Or build your own package.',
    'pkg.loud.desc': 'House parties & birthdays up to 50 people — indoors, where the JBL lights set the mood',
    'pkg.louder.desc': 'Garden & outdoor events up to 100 people — no power needed, works anywhere',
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
    'del.label': 'Delivery & Setup',
    'del.title': 'We come to you.',
    'del.f1': 'Vienna — €49 flat rate, all districts',
    'del.f2': 'Lower Austria — price by distance',
    'del.f3': 'Setup & soundcheck available from €99',
    'del.f4': 'Book by 6pm = delivery next day',
    'del.f5': 'Collection after your event included',
    'del.cta': '💬 Request delivery',
    'rev.label': 'Reviews',
    'rev.title': 'What our customers say',
    'cov.label': 'Coverage',
    'cov.title': 'Vienna & all of Lower Austria',
    'cov.sub': 'We deliver to all Vienna districts and all of Lower Austria. Free pickup at our location in Vienna 5.',
    'cov.cta': 'Book equipment now →',
    'faq.label': 'FAQ',
    'premium.title': 'Planning a big event?',
    'premium.sub': 'Corporate events, weddings, large outdoor events — we\'ll put together a custom proposal for you.',
    'premium.cta': '✉️ Send an enquiry',
    'footer.tagline': 'Party equipment rental in Vienna and Lower Austria. Simple, fast, professional.',
    'footer.wa': '💬 WhatsApp us',
    'ps.badge': 'Clean Energy · Anywhere',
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
  document.body.style.overflow = '';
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
   CAROUSEL (horizontal, looping)
   Mouse: click and drag. Touch: swipe. The track follows the pointer
   while dragging; on release it snaps to the nearest slide, or to the
   next one if dragged far enough or flicked. Page scrolling is untouched.
   Looping: a copy of the last slide sits before the first and a copy of
   the first after the last; after moving onto a copy the track jumps,
   unseen, to the real slide.
   Autoplay: advances every AUTOPLAY_MS unless someone is hovering,
   dragging or has focus in it; any input restarts the wait. Off when
   off-screen, in a background tab, or for reduced-motion users.
   ══════════════════════════ */
(function () {
  var root = document.getElementById('carousel');
  if (!root) return;
  var viewport = root.querySelector('.carousel-viewport');
  var track = root.querySelector('.carousel-track');
  var dotsWrap = root.querySelector('.carousel-dots');
  var slides = Array.prototype.filter.call(track.children, function (el) {
    return el.tagName === 'SECTION' && getComputedStyle(el).display !== 'none';
  });
  if (slides.length < 2) return;

  var count = slides.length;
  var DRAG_START_PX = 6;      // movement before a press becomes a drag
  var SNAP_FRACTION = 0.15;   // drag this share of the width to change slide
  var FLICK_SPEED = 0.45;     // or flick faster than this (px per ms)
  var SLIDE_MS = 600;         // matches the track transition in style.css
  var AUTOPLAY_MS = 4000;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  root.classList.add('is-enabled');

  // Edge copies for the loop: inert, invisible to assistive tech, no duplicate ids.
  function makeCopy(slide) {
    var c = slide.cloneNode(true);
    c.removeAttribute('id');
    c.querySelectorAll('[id]').forEach(function (el) { el.removeAttribute('id'); });
    c.querySelectorAll('.booqable-product').forEach(function (el) { el.remove(); });
    c.setAttribute('aria-hidden', 'true');
    c.setAttribute('inert', '');
    c.classList.add('is-loop-copy');
    return c;
  }
  track.insertBefore(makeCopy(slides[count - 1]), slides[0]);
  slides[count - 1].after(makeCopy(slides[0]));

  // pos counts visible panels: 0 = copy of last, 1..count = real slides, count+1 = copy of first
  var pos = 1;
  var settleTimer = null;

  function setOffset(offset, animate) {
    track.style.transition = animate && !reduceMotion ? '' : 'none';
    track.style.transform = 'translateX(' + (-100 * offset) + '%)';
  }
  function realIndex(p) { return ((p - 1) % count + count) % count; }

  function markActive() {
    var current = realIndex(pos);
    slides.forEach(function (s, k) { s.setAttribute('aria-hidden', k === current ? 'false' : 'true'); });
    dots.forEach(function (d, k) {
      d.classList.toggle('is-active', k === current);
      if (k === current) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
  }

  // If resting on an edge copy, jump to the real slide it copies, without animation.
  function settle() {
    clearTimeout(settleTimer);
    if (pos === 0 || pos === count + 1) {
      pos = pos === 0 ? count : 1;
      setOffset(pos, false);
      void track.offsetWidth;                  // apply the jump before any later animation
    }
  }

  function moveTo(p) {
    settle();
    pos = Math.max(0, Math.min(count + 1, p));
    setOffset(pos, true);
    markActive();
    clearTimeout(settleTimer);
    settleTimer = setTimeout(settle, reduceMotion ? 0 : SLIDE_MS + 50);
  }
  function next() { moveTo(pos + 1); }
  function prev() { moveTo(pos - 1); }

  var dots = slides.map(function (slide, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'carousel-dot';
    slide.setAttribute('aria-roledescription', 'slide');
    var h = slide.querySelector('h2');
    b.setAttribute('aria-label', h ? h.textContent.replace(/\s+/g, ' ').replace('→', '').trim() : 'Bereich ' + (i + 1));
    b.addEventListener('click', function () { moveTo(i + 1); userInput(); });
    dotsWrap.appendChild(b);
    return b;
  });

  // ── Autoplay ──
  var hovering = false, focused = false, onScreen = true, autoTimer = null;
  function canAutoplay() {
    return !reduceMotion && !hovering && !focused && !press && onScreen && !document.hidden;
  }
  function schedule() {
    clearTimeout(autoTimer);
    if (reduceMotion) return;
    autoTimer = setTimeout(function () {
      if (canAutoplay()) next();
      schedule();
    }, AUTOPLAY_MS);
  }
  function userInput() { schedule(); }       // any input restarts the full wait

  viewport.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') hovering = true; });
  viewport.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { hovering = false; userInput(); } });
  root.addEventListener('focusin', function () { focused = true; });
  root.addEventListener('focusout', function (e) { if (!root.contains(e.relatedTarget)) { focused = false; userInput(); } });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      onScreen = entries[0].isIntersecting;
      if (onScreen) userInput();
    }, { threshold: 0.4 }).observe(root);
  }

  // ── Drag / swipe ──
  var press = null;           // { id, x, y, dragging, samples }
  var suppressClick = false;

  viewport.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest('.carousel-dot')) return;
    settle();
    press = { id: e.pointerId, x: e.clientX, y: e.clientY, dragging: false, samples: [{ x: e.clientX, t: e.timeStamp }] };
    userInput();
  });

  viewport.addEventListener('pointermove', function (e) {
    if (!press || e.pointerId !== press.id) return;
    var dx = e.clientX - press.x;
    var dy = e.clientY - press.y;
    if (!press.dragging) {
      if (Math.abs(dx) < DRAG_START_PX) return;
      if (Math.abs(dy) > Math.abs(dx)) { press = null; return; } // vertical intent: leave it to the page
      press.dragging = true;
      horizontalInput();                     // a sideways drag: end the first-view hint
      root.classList.add('is-dragging');
      try { viewport.setPointerCapture(e.pointerId); } catch (err) {}
    }
    e.preventDefault();
    press.samples.push({ x: e.clientX, t: e.timeStamp });
    if (press.samples.length > 6) press.samples.shift();
    var offset = pos - dx / viewport.offsetWidth;
    setOffset(Math.max(0, Math.min(count + 1, offset)), false);
  });

  function endPress(e, cancelled) {
    if (!press || e.pointerId !== press.id) return;
    var p = press;
    press = null;
    userInput();
    if (!p.dragging) return;
    root.classList.remove('is-dragging');
    suppressClick = true;                     // a drag must not also open a link
    setTimeout(function () { suppressClick = false; }, 0);
    if (cancelled) { moveTo(pos); return; }
    var dx = e.clientX - p.x;
    var first = p.samples[0], last = p.samples[p.samples.length - 1];
    var v = (last.x - first.x) / Math.max(1, last.t - first.t);
    if (dx < -viewport.offsetWidth * SNAP_FRACTION || v < -FLICK_SPEED) next();
    else if (dx > viewport.offsetWidth * SNAP_FRACTION || v > FLICK_SPEED) prev();
    else moveTo(pos);
  }
  viewport.addEventListener('pointerup', function (e) { endPress(e, false); });
  viewport.addEventListener('pointercancel', function (e) { endPress(e, true); });

  viewport.addEventListener('click', function (e) {
    if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; }
  }, true);
  track.addEventListener('dragstart', function (e) { e.preventDefault(); });

  // ── Keyboard ──
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { next(); userInput(); e.preventDefault(); }
    else if (e.key === 'ArrowLeft') { prev(); userInput(); e.preventDefault(); }
  });
  // Tabbing to a link on an off-screen slide brings that slide in.
  track.addEventListener('focusin', function (e) {
    viewport.scrollLeft = 0;                  // undo the browser's own scroll-into-view
    var i = slides.findIndex(function (s) { return s.contains(e.target); });
    if (i !== -1 && realIndex(pos) !== i) moveTo(i + 1);
  });

  // ── First-view hint ──
  // The first time the carousel reaches the middle of the screen, it bobs
  // left once to show a sliver of the next slide, then settles. Once per visit;
  // skipped if the visitor has already moved it, and for reduced motion.
  // Only sideways input counts: a vertical swipe or a wheel scroll over the
  // carousel neither prevents nor interrupts the bob.
  var interacted = false;
  var hintAnim = null;
  function horizontalInput() {
    interacted = true;
    if (hintAnim) { hintAnim.cancel(); hintAnim = null; }
  }
  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') horizontalInput();
  });
  dotsWrap.addEventListener('click', horizontalInput);
  if (!reduceMotion && 'IntersectionObserver' in window && track.animate) {
    var hintIO = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting) return;
      hintIO.disconnect();
      if (interacted) return;
      setTimeout(function () {
        if (interacted || (press && press.dragging)) return;
        settle();
        var at = function (o) { return 'translateX(' + (-100 * o) + '%)'; };
        var hint = hintAnim = track.animate([
          { transform: at(pos),        easing: 'cubic-bezier(0.3, 0, 0.2, 1)' },
          { transform: at(pos + 0.12), easing: 'cubic-bezier(0.5, 0, 0.3, 1)', offset: 0.45 },
          { transform: at(pos) }
        ], { duration: 1000 });
        hint.onfinish = function () { hintAnim = null; userInput(); };
        userInput();                         // autoplay waits a full 4s after the bob
      }, 350);
    }, { rootMargin: '-40% 0px -40% 0px' }); // a band across the middle of the screen
    hintIO.observe(root);
  }

  setOffset(pos, false);
  markActive();
  schedule();
})();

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
   CSS turns the grid into a snap-scrolling strip at <=900px. This adds
   the dots and the same one-time hint bob as the main carousel: the first
   time the strip crosses the middle of the screen, the packages shift left
   to show a sliver of the next one. Only sideways input (a horizontal
   swipe, i.e. the strip actually scrolling, or a dot) ends or prevents it;
   vertical page scrolling does not.
   ══════════════════════════ */
(function () {
  var grid = document.querySelector('.packages-grid');
  if (!grid) return;
  var cards = Array.prototype.slice.call(grid.children).filter(function (c) {
    return getComputedStyle(c).display !== 'none';   // skip collapsed cards
  });
  if (cards.length < 2) return;
  var mq = window.matchMedia('(max-width: 900px)');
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
      horizontalInput();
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
    Array.prototype.forEach.call(dots.children, function (d, i) {
      d.classList.toggle('is-active', i === best);
    });
  }

  // ── First-view hint ──
  var interacted = false, anims = null;
  function horizontalInput() {
    interacted = true;
    if (anims) { anims.forEach(function (a) { a.cancel(); }); anims = null; }
  }
  var lastLeft = grid.scrollLeft;
  grid.addEventListener('scroll', function () {
    if (grid.scrollLeft !== lastLeft) { lastLeft = grid.scrollLeft; horizontalInput(); }
    markActive();
  }, { passive: true });
  // a sideways finger movement ends the bob at once, before the strip scrolls
  var touch = null;
  grid.addEventListener('touchstart', function (e) {
    touch = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, { passive: true });
  grid.addEventListener('touchmove', function (e) {
    if (!touch) return;
    var dx = e.touches[0].clientX - touch.x, dy = e.touches[0].clientY - touch.y;
    if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) { horizontalInput(); touch = null; }
  }, { passive: true });

  if (!reduceMotion && 'IntersectionObserver' in window && grid.animate) {
    var io = new IntersectionObserver(function (entries) {
      if (!entries[0].isIntersecting || !mq.matches) return;
      io.disconnect();
      if (interacted) return;
      setTimeout(function () {
        if (interacted || !mq.matches) return;
        var shift = -0.12 * cards[0].offsetWidth;
        anims = cards.map(function (card) {
          return card.animate([
            { transform: 'translateX(0)', easing: 'cubic-bezier(0.3, 0, 0.2, 1)' },
            { transform: 'translateX(' + shift + 'px)', easing: 'cubic-bezier(0.5, 0, 0.3, 1)', offset: 0.45 },
            { transform: 'translateX(0)' }
          ], { duration: 1000 });
        });
        anims[0].onfinish = function () { anims = null; };
      }, 350);
    }, { rootMargin: '-40% 0px -40% 0px' });
    io.observe(grid);
  }

  markActive();
})();
