/* ============================================================================
   STILLWATER TEMPLATE CONFIG
   Edit SITE_DATA below to personalize the persona, works, labs, notes, and Q&A.
   ============================================================================ */
const SITE_DATA = {
  person: {
    name: 'Ziankyle Piangco',
    wordmark: 'ZIANKYLE PIANGCO',
    role: 'Creative developer & interface designer',
    email: 'hello@ziankyle.studio',
    location: 'Manila / Remote',
    bio: 'I design and build tactile web apps, audio instruments, and editorial studio websites. My work blends Swiss restraint with playful interactive craft so digital products feel physical, fast, and alive without unnecessary clutter.'
  },
  moods: [
    { id: 'twilight', label: 'Twilight' },
    { id: 'mist', label: 'Coastal mist' },
    { id: 'midnight', label: 'Midnight' }
  ],
  ribbonStops: [
    { id: 'about', label: 'About', summary: 'Crafting tactile web software, design systems, and flagship sites.', x: 74, y: 12, action: 'scroll:#bio', icon: 'finder' },
    { id: 'studio', label: 'Harbor Lab', summary: 'Independent studio turning sketches into fast interactive builds.', x: 29, y: 29, action: 'open:studio', icon: 'studio' },
    { id: 'tide', label: 'Tide FM', summary: 'Offline browser synth loops inspired by coastal weather.', x: 70, y: 46, action: 'toggle:audio', icon: 'tide' },
    { id: 'aftertaste', label: 'Aftertaste', summary: 'Curated archive of quiet typography, palettes, and templates.', x: 28, y: 63, action: 'scroll:#work', icon: 'brand' },
    { id: 'ai', label: 'AI & Craft', summary: 'Applied AI interfaces, custom tools, and crisp frontends.', x: 72, y: 79, action: 'open:ai', icon: 'sunburst' },
    { id: 'contact', label: 'Contact', summary: 'Direct line for prototypes, products, or studio sites.', x: 38, y: 93, action: 'open:contact', icon: 'mail' }
  ],
  notes: [
    { author: 'Clara Mendez', role: 'Kestrel Marine', text: 'Our dispatchers switched from three spreadsheets to one calm map view in a single afternoon.' },
    { author: 'Kenji Sato', role: 'Monad Audio', text: 'Ziankyle cares about how a knob responds to a trackpad drag the way instrument makers care about hardware.' },
    { author: 'Nadia Okafor', role: 'Taller Norte', text: 'Zero bloated templates. Every photograph had room to breathe and the archive loads instantaneously.' },
    { author: 'Samir Patel', role: 'Lumen Press', text: 'The color separation preview turned an intimidating print spec into something our authors love playing with.' },
    { author: 'Elena Brooks', role: 'Verbena', text: 'Simple structure, sharp typography, and our seasonal seed drops finally felt like walking into the greenhouse.' },
    { author: 'Devon Park', role: 'Meridian', text: 'Thoughtful engineering from first sketch to final build. Nothing extra, nothing fragile.' }
  ],
  milestones: [
    { title: 'Interactive web', text: 'Flagship websites, tactile UI systems, and custom browser tools.', icon: 'spark' },
    { title: 'Aftertaste', text: 'Curated private design vault of templates, palettes, and motion.', icon: 'clock' },
    { title: 'Tide FM', text: 'Generative offline ambient audio built directly with Web Audio.', icon: 'wave' },
    { title: 'Applied AI', text: 'Practical creative workflows, interfaces, and agentic tools.', icon: 'code' },
    { title: 'Worldwide', text: 'Collaborating directly with founders and studios remotely.', icon: 'pin' }
  ],
  works: [
    {
      slug: 'kestrel',
      title: 'Kestrel',
      year: '2026',
      client: 'Kestrel Coastal Ferry',
      disc: '#183454',
      tilt: '-3deg',
      image: 'work-kestrel.webp',
      short: 'Live ferry dispatch and marine weather table for four island crossings.',
      detail: 'Built a single-screen dispatch web app replacing legacy PDF schedules and radio spreadsheets. Operators inspect harbor tide curves, crossing delays, and vessel assignments with zero page reloads.',
      craft: 'Vanilla JS, custom SVG nautical chart, tabular numeric layout, offline fallback cache.'
    },
    {
      slug: 'verbena',
      title: 'Verbena',
      year: '2025',
      client: 'Verbena Botanical Goods',
      disc: '#234234',
      tilt: '3deg',
      image: 'work-verbena.svg',
      short: 'Seasonal seed catalog and ceramic vessel storefront built around daylight photography.',
      detail: 'An editorial shop designed to feel like a quiet conservatory notebook. Visitors filter by frost zone and sunlight hours without noisy popups or cluttered badges.',
      craft: 'Responsive picture pipelines, minimal cart drawer, accessible keyboard filtering.'
    },
    {
      slug: 'monad',
      title: 'Monad Synth',
      year: '2026',
      client: 'Monad Instruments',
      disc: '#5a2822',
      tilt: '-2.6deg',
      image: 'work-monad.svg',
      short: 'Browser-native polyphonic synthesizer with live oscilloscope and patch recall.',
      detail: 'Designed and engineered a tactile Web Audio workstation inspired by Braun control panels. Every rotary control supports fine-grain vertical drag, keyboard stepping, and MIDI learn.',
      craft: 'Web Audio AudioWorklet, 60fps Canvas oscilloscope, URL-hash patch sharing.'
    },
    {
      slug: 'taller-norte',
      title: 'Taller Norte',
      year: '2025',
      client: 'Taller Norte Architecture',
      disc: '#dfd8ca',
      tilt: '2.8deg',
      image: 'work-taller.webp',
      short: 'Architectural monograph archive showcasing twelve timber and concrete houses.',
      detail: 'Created an unhurried photographic index for a coastal architecture studio. Drawings and finished rooms pair cleanly along a strict baseline grid.',
      craft: 'Fluid typography, instant keyboard navigation, zero-CLS image loading.'
    },
    {
      slug: 'meridian',
      title: 'Meridian',
      year: '2025',
      client: 'Pacific Acoustic Archive',
      disc: '#1d3e47',
      tilt: '-3deg',
      image: 'work-meridian.svg',
      short: 'Interactive coastal field-recording atlas with 48 spatial ambient stations.',
      detail: 'A dark cartographic archive letting listeners explore foghorns, tide pools, and harbors along the coast through clean contour vectors and waveform scrubbing.',
      craft: 'Canvas contour rendering, Web Audio crossfade engine, mobile bottom-sheet player.'
    },
    {
      slug: 'lumen-press',
      title: 'Lumen Press',
      year: '2024',
      client: 'Lumen Art Books',
      disc: '#21407a',
      tilt: '2.5deg',
      image: 'work-lumen.svg',
      short: 'Independent risograph publisher site with interactive two-ink edition previews.',
      detail: 'Built a crisp digital catalog for small-run art books where collectors can inspect paper stock, edition counts, and two-tone ink overprints before ordering.',
      craft: 'CSS blend-mode ink previews, lean static build, sub-second first paint.'
    }
  ],
  labs: [
    {
      slug: 'harbor-lab',
      title: 'Harbor Lab',
      disc: '#dfd8ca',
      tilt: '-4.5deg',
      theme: 'theme-lab',
      glyph: 'Z',
      screenTitle: 'Harbor Lab',
      screenSub: 'Direct studio work. Focused two-week prototypes to full product launches.',
      short: 'Independent software practice for custom web tools and flagship product sites.',
      action: 'open:studio'
    },
    {
      slug: 'tide-fm',
      title: 'Tide FM',
      disc: '#1e2436',
      tilt: '4deg',
      theme: 'theme-tide',
      glyph: '~',
      screenTitle: 'Tide FM',
      screenSub: 'Three live Web Audio coastal tape loops running directly in your browser.',
      short: 'An offline generative ambient radio player docked right inside the workspace.',
      action: 'toggle:audio'
    },
    {
      slug: 'pocket-field',
      title: 'Aftertaste Vault',
      disc: '#d89b4d',
      tilt: '-3.5deg',
      theme: 'theme-field',
      glyph: 'A',
      screenTitle: 'Aftertaste',
      screenSub: 'Curated studies in typography, palettes, micro-interactions, and standalone sites.',
      short: 'Personal design library and creative sandbox collected over years of building.',
      action: 'scroll:#guides'
    }
  ],
  faq: [
    { q: 'What do you build?', a: 'Custom web applications, interactive brand websites, design systems, and browser-based audio or canvas tools.' },
    { q: 'Do you handle design and code?', a: 'Yes. Most projects start with layout and interaction sketches and finish as clean, production-ready frontend code.' },
    { q: 'What stack do you prefer?', a: 'Modern HTML, CSS, and TypeScript or vanilla JS for speed and longevity, plus React or Svelte when app state calls for it.' },
    { q: 'How long does a build take?', a: 'Focused studio sites and interactive prototypes typically ship in two to four weeks. Larger web apps run in weekly milestones.' },
    { q: 'Can you work with an existing team?', a: 'Gladly. I regularly pair with founders, art directors, and backend engineers to lead the interface layer.' },
    { q: 'How do we get started?', a: 'Send a short note describing what you are making, your rough timeline, and any links or references.' }
  ],
  guides: [
    {
      slug: 'water-reflection',
      title: 'Realtime canvas reflections',
      short: 'Rendering crisp horizon typography ripples with horizontal scanline sine waves at 60fps.',
      body: 'Instead of heavy WebGL shaders, a lightweight 2D offscreen canvas renders your display title once, flips it vertically, and copies 2-pixel slices with phase-shifted sine offsets. Pausing via IntersectionObserver keeps idle CPU near zero.'
    },
    {
      slug: 'calm-os-chrome',
      title: 'Designing tactile OS chrome',
      short: 'Why frosted glass, honest borders, and bottom-sheet mobile morphs feel grounded.',
      body: 'Desktop metaphors break down when crammed onto a 390px phone screen. Morphing floating windows into bottom sheets with grab handles and swapping the menu bar into a compact status strip preserves the metaphor without tiny targets.'
    },
    {
      slug: 'offline-web-audio',
      title: 'Zero-asset ambient audio',
      short: 'Synthesizing warm coastal chord drones and soft surf noise using native Web Audio nodes.',
      body: 'Filtered pink noise modulated by a slow 0.08 Hz sine LFO creates convincing distant surf, while detuned triangle oscillators through a low-pass filter generate a warm tape chord that weighs under 2 KB of JavaScript.'
    },
    {
      slug: 'three-size-type',
      title: 'Disciplined three-size typography',
      short: 'Holding every page below the hero to three deliberate type sizes plus color and weight.',
      body: 'Inventing a new font size for every card blurs hierarchy. Fixing a display section size, a subheading size, and one consistent body scale forces whitespace, alignment, and contrast to do real structural work.'
    },
    {
      slug: 'accessible-windows',
      title: 'Keyboard-first floating windows',
      short: 'Focus restoration, Escape dismissal, and clean ARIA roles for draggable dialogs.',
      body: 'Every floating window remembers the exact button that opened it, moves focus into the dialog frame on open, supports Escape to dismiss, and restores focus cleanly so keyboard visitors never lose their place.'
    },
    {
      slug: 'lean-bundles',
      title: 'Shipping zero-build templates',
      short: 'Keeping interactive sites self-contained with local WOFF2 fonts and static assets.',
      body: 'When a portfolio template has no bundler lock-in and zero external CDN requests, you can unzip it five years from now, open index.html, and every font, sound, and interaction still works.'
    }
  ],
  repos: [
    { name: 'ripple-surface', desc: 'Zero-dependency 2D Canvas water reflection effect with reduced-motion static fallback.', cmd: 'git clone https://example.com/ziankyle/ripple-surface' },
    { name: 'tide-synth-web', desc: 'Tiny Web Audio ambient chord and coastal surf generator for focus tools and radio pages.', cmd: 'git clone https://example.com/ziankyle/tide-synth-web' },
    { name: 'sheet-window-ui', desc: 'Accessible floating desktop window that morphs into a touch-friendly mobile bottom sheet.', cmd: 'git clone https://example.com/ziankyle/sheet-window-ui' }
  ],
  consoleAnswers: [
    { match: /what|do|build|service/i, q: 'What do you build?', a: 'I design and code tactile web apps, audio instruments, and editorial studio sites. Everything is built for speed, clarity, and long-term maintainability.' },
    { match: /stack|tech|tool|code|ai/i, q: 'What tools do you use?', a: 'Semantic HTML, modern CSS, vanilla JS or TypeScript, Canvas, Web Audio, and applied AI tooling. When a product needs shared state, I reach for lean frameworks.' },
    { match: /avail|book|hire|time/i, q: 'Are you available?', a: 'Open for select collaborations and interactive builds. Send a brief note through the Contact sheet or email hello@ziankyle.studio.' },
    { match: /cost|price|rate|budget/i, q: 'How do you price work?', a: 'Fixed-scope milestones for defined sites and prototypes, or weekly studio blocks for ongoing product engineering.' },
    { match: /template|stillwater|edit/i, q: 'How do I customize this?', a: 'Open stillwater.js and edit the SITE_DATA object at the top. Replace cove-hero.webp and the six work-* preview files with your own visuals.' },
    { match: /music|audio|tide|sound/i, q: 'What is Tide FM?', a: 'Tide FM is an offline ambient synthesizer tucked into the Dock. Click the play button above the Dock to listen to three generated coastal soundscapes.' }
  ],
  stations: [
    { name: 'Low Tide', subtitle: 'Ziankyle · Tide FM', notes: [174.61, 220.0, 261.63, 329.63], filterHz: 460 },
    { name: 'Harbor Fog', subtitle: 'Ziankyle · Tape 02', notes: [146.83, 220.0, 261.63, 349.23], filterHz: 390 },
    { name: 'Night Beacon', subtitle: 'Ziankyle · Tape 03', notes: [130.81, 196.0, 246.94, 293.66], filterHz: 520 }
  ]
};

/* ============================================================================
   High-Craft macOS-Grade Dock & Ribbon Squircle SVG Artwork
   (Full 64x64 bespoke vector app icons with depth, warmth, and cohesion)
   ============================================================================ */
function dockIconSvg(kind) {
  const art = {
    // 1. Finder: glossy warm ivory tile + layered macOS sky-blue folder
    finder: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="df-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fbfaf6"/><stop offset="100%" stop-color="#ebe7dc"/></linearGradient>
        <linearGradient id="df-back" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#5da8fb"/><stop offset="100%" stop-color="#3781e0"/></linearGradient>
        <linearGradient id="df-front" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#87c5ff"/><stop offset="100%" stop-color="#4893ee"/></linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#df-bg)"/>
      <path d="M12 20.5C12 18 14 16 16.5 16H26.8C28.2 16 29.4 16.7 30.3 17.8L32.4 20.2H47.5C50 20.2 52 22.2 52 24.7V44.5C52 47 50 49 47.5 49H16.5C14 49 12 47 12 44.5V20.5Z" fill="url(#df-back)"/>
      <rect x="12" y="23.5" width="40" height="25.5" rx="4.5" fill="url(#df-front)"/>
      <path d="M14.5 24.5H49.5" stroke="#ffffff" stroke-opacity="0.55" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,

    // 2. Studio: warm parchment tile + bold sculptural persimmon-orange 'Z' mark
    studio: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="ds-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f7f1e3"/><stop offset="100%" stop-color="#e9dfd0"/></linearGradient>
        <linearGradient id="ds-mark" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ff6b35"/><stop offset="100%" stop-color="#d84315"/></linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#ds-bg)"/>
      <path d="M16 16.5C16 14.6 17.6 13 19.5 13H45C47.5 13 48.8 15.9 47.2 17.8L29.5 39.2H44.5C46.7 39.2 48.5 41 48.5 43.2V46.5C48.5 48.4 46.9 50 45 50H19C16.4 50 15.1 46.9 16.8 45L34.4 23.8H19.5C17.6 23.8 16 22.2 16 20.3V16.5Z" fill="url(#ds-mark)"/>
      <circle cx="44.5" cy="44.6" r="2.6" fill="#fff6e8" opacity="0.85"/>
    </svg>`,

    // 3. Tide FM: ivory squircle + bold organic obsidian cloud-wave silhouette
    tide: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="dt-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#faf8f2"/><stop offset="100%" stop-color="#ece8dd"/></linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#dt-bg)"/>
      <path d="M23 47.5C16.4 47.5 12 42.4 13.4 36C11.4 31.6 14 25.4 19.4 24C21.6 16.8 30.8 13.5 37.2 17.8C43.2 15.4 50.4 20.2 50 26.8C54.6 29.8 54 37.6 48.8 40.6C48 45.2 43.4 48.2 38.4 47.4C35.2 49.6 29.2 49.6 26.4 47.4C25.2 47.5 24.1 47.5 23 47.5Z" fill="#16171d"/>
      <path d="M23 34.5C26 30.5 29.5 30.5 32 34.5C34.5 38.5 38 38.5 41 34.5" fill="none" stroke="#f0a354" stroke-width="3" stroke-linecap="round"/>
    </svg>`,

    // 4. Aftertaste / Editorial Brand Wordmark tile (like KIYO)
    brand: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="db-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="100%" stop-color="#f2efe8"/></linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#db-bg)"/>
      <g transform="rotate(-10 32 32)">
        <text x="32" y="38.5" text-anchor="middle" fill="#151618" font-family="Kalam, cursive" font-size="22" font-weight="700" letter-spacing="0.5">ZIAN</text>
        <path d="M13 43.5 Q32 40.2 51 43.2" fill="none" stroke="#e05a2b" stroke-width="2.4" stroke-linecap="round"/>
      </g>
    </svg>`,

    // 5. AI & Creative Systems: warm ivory squircle + sculptural terracotta 10-ray starburst
    sunburst: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="da-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f9f5eb"/><stop offset="100%" stop-color="#ece5d6"/></linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#da-bg)"/>
      <g transform="translate(32 32)" stroke="#d9673c" stroke-width="4.4" stroke-linecap="round">
        <line x1="0" y1="-20" x2="0" y2="20"/>
        <line x1="-20" y1="0" x2="20" y2="0"/>
        <line x1="-14.2" y1="-14.2" x2="14.2" y2="14.2"/>
        <line x1="14.2" y1="-14.2" x2="-14.2" y2="14.2"/>
        <line x1="-7.6" y1="-18.4" x2="7.6" y2="18.4"/>
        <line x1="18.4" y1="-7.6" x2="-18.4" y2="7.6"/>
        <line x1="-18.4" y1="-7.6" x2="18.4" y2="7.6"/>
        <line x1="7.6" y1="-18.4" x2="-7.6" y2="18.4"/>
      </g>
      <circle cx="32" cy="32" r="5" fill="#d9673c"/>
    </svg>`,

    // 6. Terminal / Ask Me: deep glossy obsidian squircle + bold crisp >_ prompt
    terminal: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="dm-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#27282b"/><stop offset="100%" stop-color="#0e0f11"/></linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#dm-bg)"/>
      <path d="M16 21 L29 31.5 L16 42" fill="none" stroke="#fff9ee" stroke-width="5.2" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M32 42 H48" fill="none" stroke="#f0a354" stroke-width="5.2" stroke-linecap="round"/>
    </svg>`,

    // 7. Visual Reel / Gallery: vibrant chromatic sunset gradient + crisp white camera frame
    reel: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <radialGradient id="dr-bg" cx="24%" cy="94%" r="120%">
          <stop offset="0%" stop-color="#ffd56b"/>
          <stop offset="28%" stop-color="#fb7d24"/>
          <stop offset="58%" stop-color="#d82b74"/>
          <stop offset="86%" stop-color="#7c37c7"/>
          <stop offset="100%" stop-color="#485bd9"/>
        </radialGradient>
      </defs>
      <rect width="64" height="64" fill="url(#dr-bg)"/>
      <rect x="14.5" y="14.5" width="35" height="35" rx="10" fill="none" stroke="#ffffff" stroke-width="3.6"/>
      <circle cx="32" cy="32" r="8.6" fill="none" stroke="#ffffff" stroke-width="3.6"/>
      <circle cx="42.5" cy="21.5" r="2.5" fill="#ffffff"/>
    </svg>`,

    // 8. Contact: crisp warm ivory squircle + bold architectural paper plane
    mail: `<svg viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <linearGradient id="dc-bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fcfaf5"/><stop offset="100%" stop-color="#eeeae0"/></linearGradient>
      </defs>
      <rect width="64" height="64" fill="url(#dc-bg)"/>
      <path d="M12 29.5 L50.5 14.5 L38.5 50.5 L29.2 35.4 L12 29.5 Z" fill="none" stroke="#17191c" stroke-width="3.4" stroke-linejoin="round"/>
      <path d="M50.5 14.5 L29.2 35.4" fill="none" stroke="#17191c" stroke-width="3.2" stroke-linecap="round"/>
    </svg>`
  };
  return art[kind] || art.finder;
}

function orbitIconSvg(kind, size = 22) {
  const icons = {
    clock: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg>`,
    spark: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v18M3 12h18M5.8 5.8l12.4 12.4M18.2 5.8 5.8 18.2"/></svg>`,
    wave: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 14c2.4-4 4.8-4 7.2 0s4.8 4 7.2 0 2.4-2.4 3.6-.8"/><path d="M5 9.5c2-2.8 4-2.8 6 0s4 2.8 6 0" opacity="0.6"/></svg>`,
    code: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13.5 6l-3 12"/></svg>`,
    pin: `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s6.5-5.7 6.5-11a6.5 6.5 0 1 0-13 0c0 5.3 6.5 11 6.5 11Z"/><circle cx="12" cy="10" r="2.2"/></svg>`
  };
  return icons[kind] || icons.spark;
}

/* ============================================================================
   App State & Utilities
   ============================================================================ */
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const state = {
  moodIdx: 0,
  activeWindow: null,
  lastTrigger: null,
  finderSection: 'work',
  finderSelected: 0,
  finderQuery: '',
  stationIdx: 0,
  audioPlaying: false
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function announce(msg) {
  const el = $('#live-status');
  if (!el) return;
  el.textContent = '';
  requestAnimationFrame(() => { el.textContent = msg; });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function copyText(text, label = 'Copied to clipboard') {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => announce(label)).catch(() => {});
  } else {
    announce(label);
  }
}

/* ============================================================================
   Render Dynamic Page Content from SITE_DATA
   ============================================================================ */
function renderContent() {
  // Ribbon stops (reusing our high-craft squircle SVGs)
  const stopsEl = $('#ribbon-stops');
  stopsEl.innerHTML = SITE_DATA.ribbonStops.map((s) => `
    <li class="ribbon-stop" style="left:${s.x}%;top:${s.y}%">
      <button type="button" class="stop-btn" data-action="${s.action}">
        <span class="stop-icon">${dockIconSvg(s.icon)}</span>
        <span class="stop-plaque">
          <strong>${escapeHtml(s.label)}</strong>
          <span>${escapeHtml(s.summary)}</span>
        </span>
      </button>
    </li>
  `).join('');

  // Community Notes
  $('#notes-grid').innerHTML = SITE_DATA.notes.map((n) => `
    <li class="note-card">
      <div class="note-head">
        <span class="note-author">${escapeHtml(n.author)}</span>
        <span class="note-role">${escapeHtml(n.role)}</span>
      </div>
      <p>${escapeHtml(n.text)}</p>
    </li>
  `).join('');

  // Bio
  $('#bio-copy').textContent = SITE_DATA.person.bio;

  // Radial Orbit Milestones (5 stops at -90, -18, 54, 126, 198 deg)
  const angles = [-90, -18, 54, 126, 198];
  const radius = 258;
  $('#orbit-list').innerHTML = SITE_DATA.milestones.map((m, i) => {
    const rad = (angles[i] * Math.PI) / 180;
    const ox = Math.round(Math.cos(rad) * radius);
    const oy = Math.round(Math.sin(rad) * radius);
    return `
      <li class="orbit-item" style="--ox:${ox}px;--oy:${oy}px">
        <span class="orbit-ring" aria-hidden="true">${orbitIconSvg(m.icon, 22)}</span>
        <h3>${escapeHtml(m.title)}</h3>
        <p>${escapeHtml(m.text)}</p>
      </li>
    `;
  }).join('');

  // Selected Work Zigzag Discs
  $('#work-grid').innerHTML = SITE_DATA.works.map((w) => `
    <li class="work-card">
      <button type="button" class="disc-trigger" data-open-project="${w.slug}">
        <span class="work-disc" style="--disc-bg:${w.disc}">
          <img class="work-shot" style="--tilt:${w.tilt}" src="${w.image}" alt="${escapeHtml(w.title)} interface preview" loading="lazy" decoding="async">
        </span>
        <h3>${escapeHtml(w.title)}</h3>
        <p>${escapeHtml(w.short)} <span class="inline-action">Inspect</span></p>
      </button>
    </li>
  `).join('');

  // Independent Labs CSS Phone Frames
  $('#labs-grid').innerHTML = SITE_DATA.labs.map((lab) => `
    <li class="work-card">
      <button type="button" class="disc-trigger" data-action="${lab.action}">
        <span class="phone-disc" style="--disc-bg:${lab.disc}">
          <span class="phone-frame" style="--tilt:${lab.tilt}" aria-hidden="true">
            <span class="phone-screen ${lab.theme}">
              <span class="phone-island"></span>
              <span class="phone-glyph">${escapeHtml(lab.glyph)}</span>
              <span class="phone-copy">
                <strong>${escapeHtml(lab.screenTitle)}</strong>
                <span>${escapeHtml(lab.screenSub)}</span>
              </span>
              <span class="phone-meter"></span>
            </span>
          </span>
        </span>
        <h3>${escapeHtml(lab.title)}</h3>
        <p>${escapeHtml(lab.short)}</p>
      </button>
    </li>
  `).join('');

  // Questions
  $('#faq-grid').innerHTML = SITE_DATA.faq.map((item) => `
    <li>
      <h3>${escapeHtml(item.q)}</h3>
      <p>${escapeHtml(item.a)}</p>
    </li>
  `).join('');

  // Field Notes
  $('#guides-grid').innerHTML = SITE_DATA.guides.map((g) => `
    <li>
      <button type="button" class="guide-btn" data-open-guide="${g.slug}">
        <h3>${escapeHtml(g.title)}</h3>
        <p>${escapeHtml(g.short)}</p>
      </button>
    </li>
  `).join('');

  // Open Source Repos
  $('#repos-grid').innerHTML = SITE_DATA.repos.map((r) => `
    <li class="repo-card">
      <h3>${escapeHtml(r.name)}</h3>
      <p>${escapeHtml(r.desc)}</p>
      <div class="repo-actions">
        <button type="button" class="text-link-btn" data-copy="${escapeHtml(r.cmd)}">Copy clone command</button>
      </div>
    </li>
  `).join('');

  // Closing Contact Links
  $('#contact-links').innerHTML = `
    <a href="mailto:${SITE_DATA.person.email}">${SITE_DATA.person.email}</a>
    <button type="button" data-action="copy-email">Copy email</button>
    <button type="button" data-action="open:contact">Open contact sheet</button>
    <button type="button" data-action="open:console">Ask a question</button>
    <button type="button" data-action="open:finder">Browse Finder</button>
  `;

  // 8 High-Craft macOS Dock Applications (matching Marcos's curated visual rhythm)
  const dockApps = [
    { id: 'finder', label: 'Finder', icon: 'finder', action: 'open:finder', desktopOnly: true },
    { id: 'studio', label: 'Harbor Lab', icon: 'studio', action: 'open:studio' },
    { id: 'audio', label: 'Tide FM', icon: 'tide', action: 'toggle:audio' },
    { id: 'brand', label: 'Aftertaste', icon: 'brand', action: 'scroll:#work' },
    { id: 'ai', label: 'AI & Craft', icon: 'sunburst', action: 'open:ai' },
    { id: 'console', label: 'Ask me', icon: 'terminal', action: 'open:console' },
    { id: 'reel', label: 'Visual reel', icon: 'reel', action: 'scroll:#labs' },
    { id: 'contact', label: 'Contact', icon: 'mail', action: 'open:contact' }
  ];

  $('#dock').innerHTML = dockApps.map((app) => `
    <button
      type="button"
      class="dock-btn${app.desktopOnly ? ' desktop-only' : ''}"
      data-dock-id="${app.id}"
      data-label="${escapeHtml(app.label)}"
      data-action="${app.action}"
      aria-label="${escapeHtml(app.label)}"
    >
      <span class="dock-tile">${dockIconSvg(app.icon)}</span>
    </button>
  `).join('');
}

/* ============================================================================
   Living Cursor Companion & Desktop Type-Anywhere Sky Overlay
   ============================================================================ */
function initCursorCompanion() {
  const sprite = $('#cursor-sprite');
  if (!sprite || reducedMotion.matches) return;

  let tx = window.innerWidth * 0.48;
  let ty = window.innerHeight * 0.62;
  let cx = tx;
  let cy = ty;
  let awake = false;
  let moveTimer = null;

  document.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || window.innerWidth <= 960) return;
    tx = e.clientX + 18;
    ty = e.clientY + 14;
    if (!awake) {
      awake = true;
      cx = tx - 24;
      cy = ty - 24;
      sprite.classList.add('awake');
    }
    sprite.classList.add('moving');
    clearTimeout(moveTimer);
    moveTimer = setTimeout(() => sprite.classList.remove('moving'), 160);
  }, { passive: true });

  document.addEventListener('pointerleave', () => {
    sprite.classList.remove('awake');
    awake = false;
  });

  function tick() {
    if (awake && !reducedMotion.matches) {
      const dx = tx - cx;
      const dy = ty - cy;
      cx += dx * 0.085;
      cy += dy * 0.085;
      const tilt = Math.max(-16, Math.min(16, dx * 0.22));
      const flip = dx < -2 ? -1 : 1;
      sprite.style.transform = `translate3d(${cx.toFixed(1)}px, ${cy.toFixed(1)}px, 0) scaleX(${flip}) rotate(${(tilt * flip).toFixed(1)}deg)`;
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initSkyTyping() {
  const overlay = $('#sky-typing');
  if (!overlay) return;
  let buffer = '';
  let fadeTimer = null;

  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (state.activeWindow) return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    if (e.key === 'Backspace' && buffer.length) {
      buffer = buffer.slice(0, -1);
    } else if (e.key === 'Enter' && buffer.trim()) {
      const query = buffer.trim();
      buffer = '';
      overlay.classList.remove('show');
      openConsole(query);
      return;
    } else if (e.key.length === 1 && !e.repeat) {
      buffer = (buffer + e.key).slice(-28);
    } else {
      return;
    }

    overlay.textContent = buffer;
    overlay.classList.toggle('show', buffer.length > 0);
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(() => {
      buffer = '';
      overlay.classList.remove('show');
    }, 2400);
  });
}

/* ============================================================================
   Live Clock, Menu Bar Dropdowns & Atmosphere Switcher
   ============================================================================ */
function initClock() {
  const desktopEl = $('#desktop-clock');
  const iosEl = $('#ios-clock');
  const update = () => {
    const now = new Date();
    const day = now.toLocaleDateString('en-US', { weekday: 'short', day: 'numeric', month: 'short' });
    const time = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    desktopEl.textContent = `${day} ${time}`;
    iosEl.textContent = time;
  };
  update();
  setInterval(update, 20000);
}

function closeAllMenus() {
  $$('.menu-trigger').forEach((btn) => {
    btn.setAttribute('aria-expanded', 'false');
    const drop = document.getElementById(btn.getAttribute('aria-controls'));
    if (drop) drop.hidden = true;
  });
}

function setMood(moodId) {
  const idx = SITE_DATA.moods.findIndex((m) => m.id === moodId);
  state.moodIdx = idx >= 0 ? idx : 0;
  const mood = SITE_DATA.moods[state.moodIdx];
  document.documentElement.dataset.mood = mood.id;
  $('#mood-label').textContent = mood.label;
  announce(`Sky atmosphere set to ${mood.label}`);
}

function initMenus() {
  $$('.menu-trigger').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = btn.getAttribute('aria-expanded') === 'true';
      closeAllMenus();
      if (!wasOpen) {
        btn.setAttribute('aria-expanded', 'true');
        const drop = document.getElementById(btn.getAttribute('aria-controls'));
        if (drop) drop.hidden = false;
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.os-menus')) closeAllMenus();
  });

  $('#mood-toggle').addEventListener('click', () => {
    const next = SITE_DATA.moods[(state.moodIdx + 1) % SITE_DATA.moods.length];
    setMood(next.id);
  });

  $('#brand-mark').addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });

  $('#bar-audio-btn').addEventListener('click', () => toggleAudioPill());
}

/* ============================================================================
   Liquid Water-Ripple Reflection Engine (Multi-Harmonic Scanlines)
   ============================================================================ */
function initWaterRipple() {
  const canvas = $('#ripple-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const off = document.createElement('canvas');
  const offCtx = off.getContext('2d');
  let rafId = 0;
  let inView = true;

  function buildSource() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(320, Math.round(rect.width * dpr));
    const h = Math.max(92, Math.round(rect.height * dpr));
    canvas.width = w;
    canvas.height = h;
    off.width = w;
    off.height = h;

    offCtx.clearRect(0, 0, w, h);
    offCtx.save();
    offCtx.translate(w / 2, h * 0.1);
    offCtx.scale(1, -0.92);
    offCtx.rotate(-0.04);

    const fontPx = Math.min(w * 0.088, h * 0.72);
    offCtx.font = `700 ${fontPx}px Kalam, cursive, sans-serif`;
    offCtx.textAlign = 'center';
    offCtx.textBaseline = 'top';
    offCtx.fillStyle = 'rgba(255, 253, 240, 0.92)';
    offCtx.fillText(SITE_DATA.person.wordmark, 0, -fontPx * 0.9);
    offCtx.restore();
  }

  function drawFrame(ts) {
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);
    const t = ts * 0.0022;
    const slice = 2;

    for (let y = 0; y < h; y += slice) {
      const progress = y / h;
      const amp = reducedMotion.matches ? 0 : (2.2 + progress * 15.5);
      const wave =
        Math.sin(y * 0.16 + t * 2.6) * amp +
        Math.cos(y * 0.075 - t * 1.55) * (amp * 0.52) +
        Math.sin(y * 0.29 + t * 3.8) * (amp * 0.2);
      const shimmer = 0.72 * (1 - progress * 0.92) * (0.9 + 0.1 * Math.sin(y * 0.22 - t * 3));
      ctx.globalAlpha = Math.max(0, shimmer);
      ctx.drawImage(off, 0, y, w, slice, wave, y, w, slice);
    }
    ctx.globalAlpha = 1;

    if (!reducedMotion.matches && inView) {
      rafId = requestAnimationFrame(drawFrame);
    }
  }

  const start = () => {
    cancelAnimationFrame(rafId);
    buildSource();
    drawFrame(performance.now());
  };

  if ('IntersectionObserver' in window) {
    new IntersectionObserver((entries) => {
      inView = entries[0].isIntersecting;
      if (inView && !reducedMotion.matches) {
        cancelAnimationFrame(rafId);
        rafId = requestAnimationFrame(drawFrame);
      }
    }, { threshold: 0.05 }).observe(canvas);
  }

  window.addEventListener('resize', start);
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(start);
  } else {
    start();
  }
}

/* ============================================================================
   Scroll Dimming & Ribbon Stop Wipe Reveals
   ============================================================================ */
function initScrollEffects() {
  const dim = $('#cove-dim');
  const stage = $('#stage');
  let ticking = false;

  const syncScroll = () => {
    ticking = false;
    const ratio = Math.min(1, Math.max(0, window.scrollY / Math.max(600, stage.offsetHeight * 0.68)));
    dim.style.opacity = ratio.toFixed(3);
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(syncScroll);
    }
  }, { passive: true });
  syncScroll();

  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.22 });
    $$('.ribbon-stop').forEach((stop) => io.observe(stop));
  } else {
    $$('.ribbon-stop').forEach((stop) => stop.classList.add('revealed'));
  }

  $('#start-cta').addEventListener('click', () => {
    const target = $('#ribbon-stage');
    target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
  });
}

/* ============================================================================
   Original 20% Feature: Draggable Interactive Sticky Note
   ============================================================================ */
function initStickyNote() {
  const note = $('#sticky-note');
  const handle = $('#sticky-handle');
  const input = $('#sticky-input');
  const reset = $('#sticky-reset');
  if (!note || !handle || !input) return;

  const defaultText = input.value;
  try {
    const saved = sessionStorage.getItem('stillwater-note');
    if (saved !== null) input.value = saved;
  } catch {}

  input.addEventListener('input', () => {
    try { sessionStorage.setItem('stillwater-note', input.value); } catch {}
  });

  reset.addEventListener('click', () => {
    input.value = defaultText;
    note.style.left = '';
    note.style.top = '';
    try { sessionStorage.removeItem('stillwater-note'); } catch {}
    announce('Desk note reset');
  });

  let drag = null;
  handle.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button')) return;
    handle.setPointerCapture(e.pointerId);
    const rect = note.getBoundingClientRect();
    const parentRect = note.offsetParent.getBoundingClientRect();
    drag = {
      dx: e.clientX - rect.left,
      dy: e.clientY - rect.top,
      pLeft: parentRect.left,
      pTop: parentRect.top,
      pW: parentRect.width,
      pH: parentRect.height,
      w: rect.width,
      h: rect.height
    };
    note.classList.add('dragging');
  });

  handle.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const x = Math.max(12, Math.min(drag.pW - drag.w - 12, e.clientX - drag.pLeft - drag.dx));
    const y = Math.max(42, Math.min(drag.pH - drag.h - 24, e.clientY - drag.pTop - drag.dy));
    note.style.left = `${x}px`;
    note.style.top = `${y}px`;
  });

  const endDrag = () => {
    if (!drag) return;
    drag = null;
    note.classList.remove('dragging');
  };
  handle.addEventListener('pointerup', endDrag);
  handle.addEventListener('pointercancel', endDrag);
}

/* ============================================================================
   Dock Fish-Eye Magnification
   ============================================================================ */
function initDock() {
  const dock = $('#dock');
  const tooltip = $('#dock-tooltip');
  const buttons = $$('.dock-btn', dock);

  dock.addEventListener('pointermove', (e) => {
    if (window.innerWidth <= 720 || reducedMotion.matches) return;
    buttons.forEach((btn) => {
      const rect = btn.getBoundingClientRect();
      const center = rect.left + rect.width / 2;
      const dist = Math.abs(e.clientX - center);
      const boost = Math.max(0, 1 - dist / 155);
      const scale = 1 + boost * 0.36;
      btn.style.setProperty('--scale', scale.toFixed(3));
    });
  });

  dock.addEventListener('pointerleave', () => {
    buttons.forEach((btn) => btn.style.setProperty('--scale', '1'));
    tooltip.classList.remove('visible');
  });

  buttons.forEach((btn) => {
    btn.addEventListener('pointerenter', () => {
      if (window.innerWidth <= 720) return;
      tooltip.textContent = btn.dataset.label;
      tooltip.classList.add('visible');
    });
    btn.addEventListener('focus', () => {
      tooltip.textContent = btn.dataset.label;
      tooltip.classList.add('visible');
    });
    btn.addEventListener('blur', () => tooltip.classList.remove('visible'));
  });
}

/* ============================================================================
   Offline Web Audio Ambient Synthesizer (Tide FM)
   ============================================================================ */
const tideAudio = (() => {
  let ctx = null;
  let master = null;
  let oscs = [];
  let surfNode = null;
  let progressTimer = null;
  let progress = 22;

  function stopNodes() {
    oscs.forEach((o) => { try { o.stop(); } catch {} });
    oscs = [];
    if (surfNode) {
      try { surfNode.stop(); } catch {}
      surfNode = null;
    }
  }

  function startStation(station) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!ctx) {
      ctx = new AudioCtx();
      master = ctx.createGain();
      master.gain.value = 0.001;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    stopNodes();

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = station.filterHz;
    filter.connect(master);

    station.notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      osc.detune.value = (i - 1.5) * 4.5;
      gain.gain.value = 0.09 / station.notes.length;
      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      oscs.push(osc);
    });

    const bufLen = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, bufLen, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < bufLen; i++) {
      const white = Math.random() * 2 - 1;
      data[i] = (last + 0.02 * white) / 1.02;
      last = data[i];
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;

    const surfFilter = ctx.createBiquadFilter();
    surfFilter.type = 'bandpass';
    surfFilter.frequency.value = 320;
    surfFilter.Q.value = 0.7;

    const surfGain = ctx.createGain();
    surfGain.gain.value = 0.055;
    noise.connect(surfFilter);
    surfFilter.connect(surfGain);
    surfGain.connect(master);
    noise.start();
    surfNode = noise;

    master.gain.cancelScheduledValues(ctx.currentTime);
    master.gain.linearRampToValueAtTime(0.45, ctx.currentTime + 0.6);
  }

  function pause() {
    if (ctx && master) {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 0.35);
      setTimeout(stopNodes, 380);
    }
    clearInterval(progressTimer);
  }

  function syncUI() {
    const pill = $('#audio-pill');
    const playBtn = $('#audio-play');
    const st = SITE_DATA.stations[state.stationIdx];
    $('#audio-track').textContent = st.name;
    $('#audio-station').textContent = st.subtitle;
    pill.classList.toggle('playing', state.audioPlaying);
    $('.icon-play', playBtn).toggleAttribute('hidden', state.audioPlaying);
    $('.icon-pause', playBtn).toggleAttribute('hidden', !state.audioPlaying);
    const playLabel = $('#audio-play-label', playBtn);
    if (playLabel) playLabel.textContent = state.audioPlaying ? 'Pause ambient audio' : 'Play ambient audio';
    const dockBtn = $('[data-dock-id="audio"]');
    if (dockBtn) dockBtn.dataset.active = String(!pill.hidden);
  }

  function togglePlay() {
    state.audioPlaying = !state.audioPlaying;
    if (state.audioPlaying) {
      try { startStation(SITE_DATA.stations[state.stationIdx]); } catch {}
      clearInterval(progressTimer);
      progressTimer = setInterval(() => {
        progress = (progress + 1.4) % 100;
        $('#audio-progress-bar').style.width = `${progress}%`;
      }, 450);
    } else {
      try { pause(); } catch {}
    }
    syncUI();
  }

  function nextStation() {
    state.stationIdx = (state.stationIdx + 1) % SITE_DATA.stations.length;
    progress = 8;
    $('#audio-progress-bar').style.width = `${progress}%`;
    if (state.audioPlaying) {
      try { startStation(SITE_DATA.stations[state.stationIdx]); } catch {}
    }
    syncUI();
  }

  function init() {
    // Keep floating pill open by default on desktop like Marcos's living Dock; tucked on mobile until tapped
    const pill = $('#audio-pill');
    if (window.innerWidth <= 720) pill.hidden = true;

    $('#audio-play').addEventListener('click', togglePlay);
    $('#audio-next').addEventListener('click', nextStation);
    $('#audio-close').addEventListener('click', () => {
      if (state.audioPlaying) togglePlay();
      pill.hidden = true;
      syncUI();
    });
    syncUI();
  }

  return { init, syncUI };
})();

function toggleAudioPill() {
  const pill = $('#audio-pill');
  pill.hidden = !pill.hidden;
  tideAudio.syncUI();
  if (!pill.hidden) $('#audio-play').focus();
}

/* ============================================================================
   Floating Window Manager (macOS Draggable -> iOS Bottom Sheet)
   ============================================================================ */
function updateDockIndicators(activeId) {
  $$('.dock-btn').forEach((btn) => {
    if (btn.dataset.dockId === 'audio') return;
    btn.dataset.active = String(btn.dataset.dockId === activeId);
  });
}

function closeWindow() {
  const layer = $('#window-layer');
  if (layer.hidden) return;
  layer.hidden = true;
  state.activeWindow = null;
  $('#active-app').textContent = SITE_DATA.person.name;
  updateDockIndicators(null);
  if (state.lastTrigger && typeof state.lastTrigger.focus === 'function') {
    state.lastTrigger.focus();
  }
}

function openWindow({ id, title, theme = 'paper', dockId = null, html, onMount }) {
  const layer = $('#window-layer');
  const win = $('#os-window');
  const body = $('#win-body');

  if (document.activeElement && !layer.contains(document.activeElement)) {
    state.lastTrigger = document.activeElement;
  }

  state.activeWindow = id;
  win.dataset.theme = theme;
  win.style.transform = '';
  $('#win-title').textContent = title;
  $('#active-app').textContent = title;
  body.innerHTML = html;

  layer.hidden = false;
  win.classList.remove('opening');
  void win.offsetWidth;
  win.classList.add('opening');

  updateDockIndicators(dockId);
  if (typeof onMount === 'function') onMount(body);
  win.focus();
}

/* --- Window: Finder (3-Column Browser) --- */
function getFinderCatalog() {
  return {
    about: [
      { title: 'About.md', meta: 'Markdown', text: SITE_DATA.person.bio, actionLabel: 'Open contact', action: 'open:contact' },
      { title: 'Milestones.txt', meta: 'Index', text: SITE_DATA.milestones.map((m) => `${m.title}: ${m.text}`).join(' '), actionLabel: 'Jump to milestones', action: 'scroll:#orbit' }
    ],
    work: SITE_DATA.works.map((w) => ({
      title: w.title,
      meta: w.year,
      image: w.image,
      text: w.detail,
      actionLabel: 'Open project',
      projectSlug: w.slug
    })),
    guides: SITE_DATA.guides.map((g) => ({
      title: g.title,
      meta: 'Note',
      text: g.body,
      actionLabel: 'Read full note',
      guideSlug: g.slug
    })),
    repos: SITE_DATA.repos.map((r) => ({
      title: r.name,
      meta: 'Git',
      text: `${r.desc} Command: ${r.cmd}`,
      actionLabel: 'Copy clone command',
      copy: r.cmd
    }))
  };
}

function openFinder(section = 'work') {
  state.finderSection = section;
  state.finderSelected = 0;
  state.finderQuery = '';

  openWindow({
    id: 'finder',
    title: 'Finder',
    theme: 'finder',
    dockId: 'finder',
    html: `
      <div class="finder-shell">
        <div class="finder-side" role="tablist" aria-label="Finder folders">
          <button type="button" data-fsec="work">Selected work</button>
          <button type="button" data-fsec="guides">Field notes</button>
          <button type="button" data-fsec="repos">Open source</button>
          <button type="button" data-fsec="about">About</button>
        </div>
        <div class="finder-list-col">
          <div class="finder-search">
            <label for="finder-filter" class="visually-hidden">Filter files</label>
            <input id="finder-filter" type="search" placeholder="Filter files...">
          </div>
          <ul class="finder-items" id="finder-items"></ul>
        </div>
        <div class="finder-preview" id="finder-preview"></div>
      </div>
    `,
    onMount: (root) => {
      const catalog = getFinderCatalog();
      const renderFinder = () => {
        $$('[data-fsec]', root).forEach((btn) => {
          btn.setAttribute('aria-current', String(btn.dataset.fsec === state.finderSection));
        });
        const items = (catalog[state.finderSection] || []).filter((item) =>
          item.title.toLowerCase().includes(state.finderQuery.toLowerCase()) ||
          item.text.toLowerCase().includes(state.finderQuery.toLowerCase())
        );
        if (state.finderSelected >= items.length) state.finderSelected = 0;

        const listEl = $('#finder-items', root);
        listEl.innerHTML = items.length
          ? items.map((item, idx) => `
              <li>
                <button type="button" data-fidx="${idx}" aria-selected="${idx === state.finderSelected}">
                  <span>${escapeHtml(item.title)}</span>
                  <small>${escapeHtml(item.meta)}</small>
                </button>
              </li>
            `).join('')
          : '<li><span style="padding:10px;display:block;color:#666">No matching files.</span></li>';

        const active = items[state.finderSelected];
        const prevEl = $('#finder-preview', root);
        if (!active) {
          prevEl.innerHTML = '<p>Select an item to preview.</p>';
          return;
        }
        prevEl.innerHTML = `
          ${active.image ? `<img src="${active.image}" alt="${escapeHtml(active.title)} preview">` : ''}
          <h3>${escapeHtml(active.title)}</h3>
          <p>${escapeHtml(active.text)}</p>
          <button type="button" class="os-primary-btn" id="finder-open-btn">${escapeHtml(active.actionLabel)}</button>
        `;

        $('#finder-open-btn', root).addEventListener('click', () => {
          if (active.projectSlug) openProject(active.projectSlug);
          else if (active.guideSlug) openGuide(active.guideSlug);
          else if (active.copy) copyText(active.copy, `Copied ${active.title} command`);
          else if (active.action) handleAction(active.action);
        });

        $$('[data-fidx]', root).forEach((btn) => {
          btn.addEventListener('click', () => {
            state.finderSelected = Number(btn.dataset.fidx);
            renderFinder();
          });
        });
      };

      $$('[data-fsec]', root).forEach((btn) => {
        btn.addEventListener('click', () => {
          state.finderSection = btn.dataset.fsec;
          state.finderSelected = 0;
          renderFinder();
        });
      });

      $('#finder-filter', root).addEventListener('input', (e) => {
        state.finderQuery = e.target.value;
        state.finderSelected = 0;
        renderFinder();
      });

      renderFinder();
    }
  });
}

/* --- Window: Studio (Harbor Lab) --- */
function openStudio() {
  openWindow({
    id: 'studio',
    title: 'Harbor Lab',
    theme: 'studio',
    dockId: 'studio',
    html: `
      <div class="studio-body">
        <div class="studio-top">
          <div class="emblem-stage" aria-hidden="true">
            <div class="emblem-3d">Z</div>
          </div>
          <div class="studio-copy">
            <h3>Small studio, sharp craft.</h3>
            <p>Direct collaboration with founders and creative teams building tactile web apps, interactive product sites, and custom studio tools. Pick any work below to inspect.</p>
          </div>
        </div>
        <div class="studio-thumbs">
          ${SITE_DATA.works.map((w) => `
            <button type="button" class="studio-thumb" data-open-project="${w.slug}">
              <img src="${w.image}" alt="${escapeHtml(w.title)} thumbnail">
              <span>${escapeHtml(w.title)}</span>
            </button>
          `).join('')}
        </div>
        <div class="sheet-actions">
          <button type="button" class="paper-btn" data-action="open:contact">Start a project</button>
          <button type="button" class="paper-btn secondary" data-action="open:console">Ask a quick question</button>
        </div>
      </div>
    `
  });
}

/* --- Window: AI & Creative Stack --- */
function openAiStack() {
  openWindow({
    id: 'ai',
    title: 'AI & Craft',
    theme: 'paper',
    dockId: 'ai',
    html: `
      <div class="sheet-pad">
        <h3>Applied AI and tactile software.</h3>
        <p>I pair practical AI workflows with disciplined frontend engineering so teams ship faster without losing human taste or visual restraint.</p>
        <ul class="sheet-list">
          <li><strong>Interactive interfaces</strong><span>Custom canvas, Web Audio, and fluid micro-interactions built in lean vanilla JS or TypeScript.</span></li>
          <li><strong>Applied AI prototypes</strong><span>Fast working demos, agentic tooling, and structured UI around language and media models.</span></li>
          <li><strong>Design systems</strong><span>Accessible tokens, responsive component sheets, and clean documentation teams actually enjoy using.</span></li>
          <li><strong>Offline-first craft</strong><span>Zero-bloat static exports, local WOFF2 typography, and sub-second first paint.</span></li>
        </ul>
        <div class="sheet-actions">
          <button type="button" class="paper-btn" data-action="open:console">Ask in terminal</button>
          <button type="button" class="paper-btn secondary" data-action="open:contact">Start a conversation</button>
        </div>
      </div>
    `
  });
}

/* --- Window: Ask Me Console --- */
function openConsole(initialQuery = '') {
  openWindow({
    id: 'console',
    title: 'Ask me',
    theme: 'console',
    dockId: 'console',
    html: `
      <div class="console-body">
        <div class="console-prompts">
          ${SITE_DATA.consoleAnswers.map((item, i) => `
            <button type="button" class="prompt-btn" data-qidx="${i}">${escapeHtml(item.q)}</button>
          `).join('')}
        </div>
        <div class="console-log" id="console-log" aria-live="polite">
          <div class="console-line-a">Ask anything about Ziankyle's work, stack, availability, or customizing Stillwater. Pick a prompt above or type below.</div>
        </div>
        <form class="console-form" id="console-form">
          <span class="console-caret" aria-hidden="true">&gt;</span>
          <label for="console-input" class="visually-hidden">Type a question</label>
          <input id="console-input" type="text" placeholder="Type a question and press Enter..." autocomplete="off">
          <button type="submit" class="console-send">Ask</button>
        </form>
      </div>
    `,
    onMount: (root) => {
      const log = $('#console-log', root);
      const input = $('#console-input', root);
      let streamTimer = null;

      const reply = (question, answer) => {
        clearInterval(streamTimer);
        const qEl = document.createElement('div');
        qEl.className = 'console-line-q';
        qEl.textContent = `> ${question}`;

        const aEl = document.createElement('div');
        aEl.className = 'console-line-a';
        log.append(qEl, aEl);

        if (reducedMotion.matches) {
          aEl.textContent = answer;
          log.scrollTop = log.scrollHeight;
          return;
        }

        let i = 0;
        streamTimer = setInterval(() => {
          i += 3;
          aEl.textContent = answer.slice(0, i);
          log.scrollTop = log.scrollHeight;
          if (i >= answer.length) clearInterval(streamTimer);
        }, 18);
      };

      const submitText = (text) => {
        const found = SITE_DATA.consoleAnswers.find((entry) => entry.match.test(text));
        const fallback = `Good question. The fastest way to dig into "${text}" is a direct note to ${SITE_DATA.person.email}.`;
        reply(text, found ? found.a : fallback);
      };

      $$('[data-qidx]', root).forEach((btn) => {
        btn.addEventListener('click', () => {
          const item = SITE_DATA.consoleAnswers[Number(btn.dataset.qidx)];
          reply(item.q, item.a);
        });
      });

      $('#console-form', root).addEventListener('submit', (e) => {
        e.preventDefault();
        const text = input.value.trim();
        if (!text) return;
        input.value = '';
        submitText(text);
      });

      if (initialQuery) submitText(initialQuery);
    }
  });
}

/* --- Window: Project Detail --- */
function openProject(slug) {
  const idx = SITE_DATA.works.findIndex((w) => w.slug === slug);
  const work = SITE_DATA.works[idx] || SITE_DATA.works[0];
  const nextWork = SITE_DATA.works[(idx + 1) % SITE_DATA.works.length];

  openWindow({
    id: `project-${work.slug}`,
    title: work.title,
    theme: 'paper',
    dockId: 'brand',
    html: `
      <div class="sheet-pad">
        <img class="project-hero-img" src="${work.image}" alt="${escapeHtml(work.title)} full preview">
        <div class="sheet-meta">${escapeHtml(work.client)} · ${escapeHtml(work.year)}</div>
        <h3>${escapeHtml(work.title)}</h3>
        <p>${escapeHtml(work.detail)}</p>
        <p class="sheet-meta">Craft: ${escapeHtml(work.craft)}</p>
        <div class="sheet-actions">
          <button type="button" class="paper-btn" data-open-project="${nextWork.slug}">Next: ${escapeHtml(nextWork.title)} →</button>
          <button type="button" class="paper-btn secondary" data-action="open:contact">Inquire about similar work</button>
        </div>
      </div>
    `
  });
}

/* --- Window: Field Note Reader --- */
function openGuide(slug) {
  const guide = SITE_DATA.guides.find((g) => g.slug === slug) || SITE_DATA.guides[0];
  openWindow({
    id: `guide-${guide.slug}`,
    title: 'Field note',
    theme: 'paper',
    dockId: 'finder',
    html: `
      <div class="sheet-pad">
        <h3>${escapeHtml(guide.title)}</h3>
        <p>${escapeHtml(guide.short)}</p>
        <p>${escapeHtml(guide.body)}</p>
        <div class="sheet-actions">
          <button type="button" class="paper-btn secondary" data-action="open:finder:guides">All field notes</button>
        </div>
      </div>
    `
  });
}

/* --- Window: Contact Sheet --- */
function openContact() {
  openWindow({
    id: 'contact',
    title: 'Contact',
    theme: 'paper',
    dockId: 'contact',
    html: `
      <div class="sheet-pad">
        <h3>Write directly.</h3>
        <p>Available for focused web products, interactive studio sites, and browser-based creative tools. Based in ${escapeHtml(SITE_DATA.person.location)}.</p>
        <p class="sheet-meta">Email: ${escapeHtml(SITE_DATA.person.email)}</p>
        <div class="sheet-actions">
          <a class="paper-btn" href="mailto:${SITE_DATA.person.email}">Compose email</a>
          <button type="button" class="paper-btn secondary" id="copy-email-btn">Copy email address</button>
        </div>
      </div>
    `,
    onMount: (root) => {
      const btn = $('#copy-email-btn', root);
      btn.addEventListener('click', () => {
        copyText(SITE_DATA.person.email, 'Email copied');
        btn.textContent = 'Copied email';
        setTimeout(() => { btn.textContent = 'Copy email address'; }, 1800);
      });
    }
  });
}

function initWindowChrome() {
  const win = $('#os-window');
  const titlebar = $('#win-titlebar');

  $('#win-close').addEventListener('click', closeWindow);
  $('#sheet-close').addEventListener('click', closeWindow);
  $('#sheet-scrim').addEventListener('click', closeWindow);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllMenus();
      closeWindow();
    }
  });

  // Desktop window dragging via titlebar
  let drag = null;
  let offset = { x: 0, y: 0 };

  titlebar.addEventListener('pointerdown', (e) => {
    if (window.innerWidth <= 720 || e.target.closest('button')) return;
    titlebar.setPointerCapture(e.pointerId);
    const currentTransform = win.style.transform;
    const match = /translate\((-?\d+(?:\.\d+)?)px,\s*(-?\d+(?:\.\d+)?)px\)/.exec(currentTransform);
    offset = match ? { x: parseFloat(match[1]), y: parseFloat(match[2]) } : { x: 0, y: 0 };
    drag = { sx: e.clientX, sy: e.clientY, ox: offset.x, oy: offset.y };
  });

  titlebar.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const nx = drag.ox + (e.clientX - drag.sx);
    const ny = drag.oy + (e.clientY - drag.sy);
    win.style.transform = `translate(${nx}px, ${ny}px)`;
  });

  const endDrag = () => { drag = null; };
  titlebar.addEventListener('pointerup', endDrag);
  titlebar.addEventListener('pointercancel', endDrag);
}

/* ============================================================================
   Central Action Router
   ============================================================================ */
function handleAction(action) {
  closeAllMenus();
  if (!action) return;

  if (action === 'open:finder') return openFinder('work');
  if (action === 'open:finder:guides') return openFinder('guides');
  if (action === 'open:studio') return openStudio();
  if (action === 'open:ai') return openAiStack();
  if (action === 'open:console') return openConsole();
  if (action === 'open:contact') return openContact();
  if (action === 'toggle:audio') return toggleAudioPill();
  if (action === 'copy-email') return copyText(SITE_DATA.person.email, 'Email copied');
  if (action === 'reset-note') {
    const reset = $('#sticky-reset');
    if (reset) reset.click();
    return;
  }
  if (action.startsWith('mood:')) {
    return setMood(action.slice(5));
  }
  if (action.startsWith('scroll:')) {
    closeWindow();
    const target = $(action.slice(7));
    if (target) target.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'start' });
  }
}

function initActionDelegation() {
  document.addEventListener('click', (e) => {
    const projectBtn = e.target.closest('[data-open-project]');
    if (projectBtn) return openProject(projectBtn.dataset.openProject);

    const guideBtn = e.target.closest('[data-open-guide]');
    if (guideBtn) return openGuide(guideBtn.dataset.openGuide);

    const finderBtn = e.target.closest('[data-open-finder]');
    if (finderBtn) return openFinder(finderBtn.dataset.openFinder);

    const copyBtn = e.target.closest('[data-copy]');
    if (copyBtn) {
      copyText(copyBtn.dataset.copy, 'Command copied');
      const prev = copyBtn.textContent;
      copyBtn.textContent = 'Copied';
      setTimeout(() => { copyBtn.textContent = prev; }, 1600);
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (actionEl) handleAction(actionEl.dataset.action);
  });
}

/* ============================================================================
   Boot
   ============================================================================ */
renderContent();
initClock();
initMenus();
initWaterRipple();
initScrollEffects();
initStickyNote();
initDock();
initCursorCompanion();
initSkyTyping();
tideAudio.init();
initWindowChrome();
initActionDelegation();
