/* Curated open-source, print, and historical color systems. */
const palettes = [
  {
    id: 'vesper',
    name: 'Vesper',
    group: 'Dark UI',
    origin: 'Rauno Freiberg · MIT',
    note: 'Near-pitch black void with crisp white ink and warm amber accents for quiet dark tools.',
    swatches: [
      {role: 'Ground', name: 'Void', hex: '#101010'},
      {role: 'Surface', name: 'Obsidian', hex: '#1C1C1C'},
      {role: 'Ink', name: 'Pure Ink', hex: '#FFFFFF'},
      {role: 'Muted', name: 'Graphite', hex: '#707070'},
      {role: 'Accent', name: 'Amber', hex: '#FFC799'}
    ]
  },
  {
    id: 'flexoki-dark',
    name: 'Flexoki Dark',
    group: 'Dark UI',
    origin: 'Steph Ango · MIT',
    note: 'Inky analog dark theme balanced for long reading, writing, and calm interfaces.',
    swatches: [
      {role: 'Ground', name: 'Black', hex: '#100F0F'},
      {role: 'Surface', name: 'Base 950', hex: '#1C1B1A'},
      {role: 'Ink', name: 'Base 200', hex: '#CECDC3'},
      {role: 'Muted', name: 'Base 500', hex: '#878580'},
      {role: 'Accent', name: 'Yellow 400', hex: '#D0A215'}
    ]
  },
  {
    id: 'kanagawa-wave',
    name: 'Kanagawa Wave',
    group: 'Dark UI',
    origin: 'Hokusai / rebelot · MIT',
    note: 'Deep sumi-ink darks paired with warm Fuji parchment and samurai red.',
    swatches: [
      {role: 'Ground', name: 'Sumi Ink', hex: '#1F1F28'},
      {role: 'Surface', name: 'Wave Dark', hex: '#2A2A37'},
      {role: 'Ink', name: 'Fuji White', hex: '#DCD7BA'},
      {role: 'Muted', name: 'Old Ash', hex: '#727169'},
      {role: 'Accent', name: 'Samurai Red', hex: '#C34043'}
    ]
  },
  {
    id: 'rose-pine',
    name: 'Rosé Pine',
    group: 'Dark UI',
    origin: 'Rosé Pine · MIT',
    note: 'Muted midnight indigo void with soft rose and cool mist accents.',
    swatches: [
      {role: 'Ground', name: 'Base', hex: '#191724'},
      {role: 'Surface', name: 'Surface', hex: '#1F1D2E'},
      {role: 'Ink', name: 'Text', hex: '#E0DEF4'},
      {role: 'Muted', name: 'Muted', hex: '#6E6A86'},
      {role: 'Accent', name: 'Rose', hex: '#EBBCBA'}
    ]
  },
  {
    id: 'gruvbox-hard',
    name: 'Gruvbox Hard',
    group: 'Dark UI',
    origin: 'morhetz · MIT',
    note: 'Retro-warm charcoal dark surface with parchment ink and signal orange.',
    swatches: [
      {role: 'Ground', name: 'Dark0 Hard', hex: '#1D2021'},
      {role: 'Surface', name: 'Dark0', hex: '#282828'},
      {role: 'Ink', name: 'Light0', hex: '#EBDBB2'},
      {role: 'Muted', name: 'Gray', hex: '#928374'},
      {role: 'Accent', name: 'Orange', hex: '#FE8019'}
    ]
  },
  {
    id: 'flexoki-paper',
    name: 'Flexoki Paper',
    group: 'Editorial Light',
    origin: 'Steph Ango · MIT',
    note: 'Warm archival paper and deep fountain-pen ink tuned for essays, wikis, and calm apps.',
    swatches: [
      {role: 'Ground', name: 'Paper', hex: '#FFFCF0'},
      {role: 'Surface', name: 'Base 50', hex: '#F2F0E5'},
      {role: 'Ink', name: 'Black', hex: '#100F0F'},
      {role: 'Muted', name: 'Base 600', hex: '#6F6E69'},
      {role: 'Accent', name: 'Red 600', hex: '#AF3029'}
    ]
  },
  {
    id: 'braun-studio',
    name: 'Braun Studio',
    group: 'Editorial Light',
    origin: 'Dieter Rams · Industrial',
    note: 'Near-achromatic housing off-white with charcoal lettering and one functional orange accent.',
    swatches: [
      {role: 'Ground', name: 'Housing', hex: '#F0EDE5'},
      {role: 'Surface', name: 'Panel', hex: '#E4E0D6'},
      {role: 'Ink', name: 'Warm Black', hex: '#1A1A18'},
      {role: 'Muted', name: 'Braun Grey', hex: '#767570'},
      {role: 'Accent', name: 'Braun Orange', hex: '#EA9E1C'}
    ]
  },
  {
    id: 'kobo-stone',
    name: 'Kobo Stone',
    group: 'Editorial Light',
    origin: 'Archival Print',
    note: 'Chalky stone stock with dark charcoal type and quiet forest pine for portfolios.',
    swatches: [
      {role: 'Ground', name: 'Stone', hex: '#F6F4EE'},
      {role: 'Surface', name: 'Linen', hex: '#EBE7DD'},
      {role: 'Ink', name: 'Charcoal', hex: '#151513'},
      {role: 'Muted', name: 'Ash', hex: '#6F6C64'},
      {role: 'Accent', name: 'Pine', hex: '#2D4A3E'}
    ]
  },
  {
    id: 'alabaster-ink',
    name: 'Alabaster Ink',
    group: 'Editorial Light',
    origin: 'Exhibition Monograph',
    note: 'Crisp museum monograph paper paired with heavy black ink and blueprint cobalt.',
    swatches: [
      {role: 'Ground', name: 'Alabaster', hex: '#FAF9F5'},
      {role: 'Surface', name: 'Gallery', hex: '#EFEDE6'},
      {role: 'Ink', name: 'Carbon', hex: '#161614'},
      {role: 'Muted', name: 'Lead', hex: '#6F6C65'},
      {role: 'Accent', name: 'Cobalt', hex: '#1E4B8F'}
    ]
  },
  {
    id: 'swiss-international',
    name: 'Swiss International',
    group: 'Print & Poster',
    origin: 'Zurich Poster Grid',
    note: 'Stark exhibition stock, tight grotesque black, and one disciplined Swiss vermilion strike.',
    swatches: [
      {role: 'Ground', name: 'Stock', hex: '#F7F5EF'},
      {role: 'Surface', name: 'Proof', hex: '#E8E4DA'},
      {role: 'Ink', name: 'Poster Ink', hex: '#141413'},
      {role: 'Muted', name: 'Rule Grey', hex: '#63615B'},
      {role: 'Accent', name: 'Swiss Red', hex: '#D42020'}
    ]
  },
  {
    id: 'aftertaste-obsidian',
    name: 'Aftertaste Obsidian',
    group: 'Print & Poster',
    origin: 'Find My Taste · House',
    note: 'Matte obsidian void, bone archival paper ink, and tactile ochre folder stock.',
    swatches: [
      {role: 'Ground', name: 'Obsidian', hex: '#0B0B0C'},
      {role: 'Surface', name: 'Slate', hex: '#141313'},
      {role: 'Ink', name: 'Paper', hex: '#F5F3ED'},
      {role: 'Muted', name: 'Stone', hex: '#A19F98'},
      {role: 'Accent', name: 'Ochre', hex: '#F4C41C'}
    ]
  },
  {
    id: 'liberty-3am',
    name: 'Liberty 3 AM',
    group: 'Print & Poster',
    origin: 'Nocturnal HUD',
    note: 'Cold wet asphalt darks warmed by distant sodium-vapor amber for late-night screens.',
    swatches: [
      {role: 'Ground', name: 'Asphalt', hex: '#0D0E10'},
      {role: 'Surface', name: 'Overpass', hex: '#17191C'},
      {role: 'Ink', name: 'Headlight', hex: '#E9E7E0'},
      {role: 'Muted', name: 'Fog', hex: '#888A8F'},
      {role: 'Accent', name: 'Sodium', hex: '#D9922B'}
    ]
  },
  {
    id: 'teenage-field',
    name: 'Teenage Field',
    group: 'Print & Poster',
    origin: 'Industrial Hardware',
    note: 'Bead-blasted aluminum grey with matte black printing and international safety orange.',
    swatches: [
      {role: 'Ground', name: 'Aluminum', hex: '#E8E7E2'},
      {role: 'Surface', name: 'Anodized', hex: '#D8D6CF'},
      {role: 'Ink', name: 'Chassis', hex: '#111110'},
      {role: 'Muted', name: 'Silkscreen', hex: '#686762'},
      {role: 'Accent', name: 'Signal Orange', hex: '#FF4D1C'}
    ]
  },
  {
    id: 'wada-02',
    name: 'Wada No. 02 · Tyrian & Citrus',
    group: 'Sanzo Wada',
    origin: 'Dictionary of Color · 1933',
    note: 'Deep Tyrian blue ground struck by warm yellow-orange from Sanzo Wada’s 1930s study.',
    swatches: [
      {role: 'Ground', name: 'Dark Tyrian', hex: '#12354E'},
      {role: 'Surface', name: 'Harbor', hex: '#1A4361'},
      {role: 'Ink', name: 'Warm Cream', hex: '#F4EFE2'},
      {role: 'Muted', name: 'Sea Mist', hex: '#9AB0BE'},
      {role: 'Accent', name: 'Yellow Orange', hex: '#F99D1B'}
    ]
  },
  {
    id: 'wada-06',
    name: 'Wada No. 06 · Indigo & Grenadine',
    group: 'Sanzo Wada',
    origin: 'Dictionary of Color · 1933',
    note: 'Deep indigo void paired with chalky grenadine pink and archival cream.',
    swatches: [
      {role: 'Ground', name: 'Deep Indigo', hex: '#051230'},
      {role: 'Surface', name: 'Night Ink', hex: '#0E1F45'},
      {role: 'Ink', name: 'Parchment', hex: '#F3EEE4'},
      {role: 'Muted', name: 'Slate', hex: '#94A0B8'},
      {role: 'Accent', name: 'Grenadine', hex: '#F48067'}
    ]
  },
  {
    id: 'wada-11',
    name: 'Wada No. 11 · Ivory & Mineral',
    group: 'Sanzo Wada',
    origin: 'Dictionary of Color · 1933',
    note: 'Architectural ivory buff and muted mineral slate for calm, understated web pages.',
    swatches: [
      {role: 'Ground', name: 'Ivory Tint', hex: '#F3EBDA'},
      {role: 'Surface', name: 'Ivory Buff', hex: '#EBD3A2'},
      {role: 'Ink', name: 'Mineral Ink', hex: '#1F2423'},
      {role: 'Muted', name: 'Slate Grey', hex: '#5D6966'},
      {role: 'Accent', name: 'Mineral', hex: '#5B7470'}
    ]
  },
  {
    id: 'wada-16',
    name: 'Wada No. 16 · King’s Blue & Vandyke',
    group: 'Sanzo Wada',
    origin: 'Dictionary of Color · 1933',
    note: 'Airy pale king’s blue balanced against deep historical Vandyke red.',
    swatches: [
      {role: 'Ground', name: 'Ice Wash', hex: '#ECF3F5'},
      {role: 'Surface', name: 'Pale King’s Blue', hex: '#A7D4E4'},
      {role: 'Ink', name: 'Umber Black', hex: '#1E1615'},
      {role: 'Muted', name: 'Warm Slate', hex: '#635957'},
      {role: 'Accent', name: 'Vandyke Red', hex: '#82241F'}
    ]
  },
  {
    id: 'wada-18',
    name: 'Wada No. 18 · Cypress & Cinnabar',
    group: 'Sanzo Wada',
    origin: 'Dictionary of Color · 1933',
    note: 'Deep nocturnal cypress and sage mist struck by mineral cinnabar from Wada’s 1933 study.',
    swatches: [
      {role: 'Ground', name: 'Deep Cypress', hex: '#19241B'},
      {role: 'Surface', name: 'Dark Moss', hex: '#2B3B2D'},
      {role: 'Ink', name: 'Ecru Paper', hex: '#F0EAD6'},
      {role: 'Muted', name: 'Sage Mist', hex: '#8FA088'},
      {role: 'Accent', name: 'Cinnabar', hex: '#E0563D'}
    ]
  },
  {
    id: 'wada-24',
    name: 'Wada No. 24 · Prussian & Sienna',
    group: 'Sanzo Wada',
    origin: 'Dictionary of Color · 1933',
    note: 'Warm buff paper anchored by deep Prussian ink and Meiji woodblock burnt sienna.',
    swatches: [
      {role: 'Ground', name: 'Cream Buff', hex: '#F4ECDB'},
      {role: 'Surface', name: 'Warm Ochre', hex: '#E2CFAA'},
      {role: 'Ink', name: 'Prussian Deep', hex: '#162436'},
      {role: 'Muted', name: 'Slate Blue', hex: '#5C6F80'},
      {role: 'Accent', name: 'Burnt Sienna', hex: '#B85A2A'}
    ]
  },
  {
    id: 'corbusier-59',
    name: 'Le Corbusier · Polychromie 59',
    group: 'Design Masters',
    origin: 'Le Corbusier · Salubra 1959',
    note: 'Architectural Blanc Pur and warm concrete grey punctuated by 4320A Rouge Vermillon.',
    swatches: [
      {role: 'Ground', name: 'Blanc Pur', hex: '#F2EDE4'},
      {role: 'Surface', name: 'Gris Clair 31', hex: '#DED7C9'},
      {role: 'Ink', name: 'Ombre Naturelle', hex: '#2E2B28'},
      {role: 'Muted', name: 'Terre d’Ombre', hex: '#6E6A63'},
      {role: 'Accent', name: 'Rouge Vermillon', hex: '#D94E34'}
    ]
  },
  {
    id: 'corbusier-outremer',
    name: 'Le Corbusier · Outremer 59',
    group: 'Design Masters',
    origin: 'Le Corbusier · Salubra 1959',
    note: 'Deep architectural ultramarine paired with chalky plaster white and 4320W Le Jaune Vif.',
    swatches: [
      {role: 'Ground', name: 'Outremer Deep', hex: '#1B2A4A'},
      {role: 'Surface', name: 'Outremer Moyen', hex: '#29406E'},
      {role: 'Ink', name: 'Blanc Pur', hex: '#F2EDE4'},
      {role: 'Muted', name: 'Bleu Céruléen', hex: '#93A8C7'},
      {role: 'Accent', name: 'Le Jaune Vif', hex: '#F2BB1E'}
    ]
  },
  {
    id: 'albers-homage',
    name: 'Josef Albers · Homage to the Square',
    group: 'Design Masters',
    origin: 'Josef Albers · 1950–1976',
    note: 'Luminous Naples ground, earthy Mars ochre and cadmium red tuned for chromatic relativity.',
    swatches: [
      {role: 'Ground', name: 'Naples Ground', hex: '#F7F2EC'},
      {role: 'Surface', name: 'Ochre Margin', hex: '#E5D2B5'},
      {role: 'Ink', name: 'Umber Ink', hex: '#2A1F19'},
      {role: 'Muted', name: 'Mars Ochre', hex: '#91662E'},
      {role: 'Accent', name: 'Cadmium Red', hex: '#C22B23'}
    ]
  },
  {
    id: 'albers-teal',
    name: 'Josef Albers · Study in Cool',
    group: 'Design Masters',
    origin: 'Josef Albers · Interaction of Color',
    note: 'Receding viridian and deep teal grounds that make luminous mint advance cleanly.',
    swatches: [
      {role: 'Ground', name: 'Deep Viridian', hex: '#122624'},
      {role: 'Surface', name: 'Deep Teal', hex: '#21423F'},
      {role: 'Ink', name: 'Optical White', hex: '#EAF4EE'},
      {role: 'Muted', name: 'Cobalt Green', hex: '#6EA59B'},
      {role: 'Accent', name: 'Luminous Mint', hex: '#83CFA8'}
    ]
  },
  {
    id: 'ikko-tanaka',
    name: 'Ikko Tanaka · Nihon Buyo',
    group: 'Design Masters',
    origin: 'Ikko Tanaka · Tokyo 1981',
    note: 'Modular Japanese print geometry built from warm washi, dense sumi and Kabuki vermilion.',
    swatches: [
      {role: 'Ground', name: 'Warm Washi', hex: '#EDE7DC'},
      {role: 'Surface', name: 'Rice Stock', hex: '#D9D0C1'},
      {role: 'Ink', name: 'Sumi Hair', hex: '#232120'},
      {role: 'Muted', name: 'Ash Ink', hex: '#5C5752'},
      {role: 'Accent', name: 'Kabuki Vermilion', hex: '#D9381E'}
    ]
  },
  {
    id: 'muller-brockmann',
    name: 'Müller-Brockmann · Musica Viva',
    group: 'Design Masters',
    origin: 'Josef Müller-Brockmann · 1958',
    note: 'Strict Zurich concert-poster paper, process black ink and one disciplined Tonhalle red strike.',
    swatches: [
      {role: 'Ground', name: 'Zurich Stock', hex: '#F4F4F0'},
      {role: 'Surface', name: 'Grid Tone', hex: '#E2E1DA'},
      {role: 'Ink', name: 'Process Black', hex: '#141414'},
      {role: 'Muted', name: 'Lead Grey', hex: '#666560'},
      {role: 'Accent', name: 'Tonhalle Red', hex: '#D92920'}
    ]
  },
  {
    id: 'vignelli-transit',
    name: 'Massimo Vignelli · Unimark 72',
    group: 'Design Masters',
    origin: 'Massimo Vignelli · NYC 1972',
    note: 'Subway tile off-white, Helvetica black and Unimark signal red built for instant wayfinding.',
    swatches: [
      {role: 'Ground', name: 'Station Tile', hex: '#F7F6F2'},
      {role: 'Surface', name: 'Mezzanine', hex: '#E4E3DD'},
      {role: 'Ink', name: 'Helvetica Black', hex: '#111111'},
      {role: 'Muted', name: 'Shuttle Grey', hex: '#6B6C6F'},
      {role: 'Accent', name: 'Line Red', hex: '#EE352E'}
    ]
  },
  {
    id: 'aicher-munich',
    name: 'Otl Aicher · Munich 72',
    group: 'Design Masters',
    origin: 'Otl Aicher · Ulm / Munich 1972',
    note: 'Daylight alpine white, cool silver sky and crisp Olympic blue stripped of heavy black contrast.',
    swatches: [
      {role: 'Ground', name: 'Alpine White', hex: '#F5F7F8'},
      {role: 'Surface', name: 'Silver Sky', hex: '#DCE6EC'},
      {role: 'Ink', name: 'Rotis Slate', hex: '#152028'},
      {role: 'Muted', name: 'Ulm Grey', hex: '#5E717E'},
      {role: 'Accent', name: 'Olympic Blue', hex: '#0077C2'}
    ]
  },
  {
    id: 'saul-bass',
    name: 'Saul Bass · Cut-Paper 59',
    group: 'Design Masters',
    origin: 'Saul Bass · Hollywood 1959',
    note: 'Stark theater black, warm newsprint card stock and vivid mid-century title-sequence vermilion.',
    swatches: [
      {role: 'Ground', name: 'Cinema Black', hex: '#161514'},
      {role: 'Surface', name: 'Screen Slate', hex: '#292623'},
      {role: 'Ink', name: 'Title Card', hex: '#F4EFE4'},
      {role: 'Muted', name: 'Newsprint', hex: '#9A9082'},
      {role: 'Accent', name: 'Vertigo Red', hex: '#E6482E'}
    ]
  },
  {
    id: 'barragan-gilardi',
    name: 'Luis Barragán · Casa Gilardi',
    group: 'Design Masters',
    origin: 'Luis Barragán · Mexico City 1976',
    note: 'Sun-bleached plaster, deep courtyard shadow and emotional Mexican terracotta red.',
    swatches: [
      {role: 'Ground', name: 'Sun Plaster', hex: '#F6EFE7'},
      {role: 'Surface', name: 'Adobe Stucco', hex: '#E7D9CB'},
      {role: 'Ink', name: 'Shadow Umber', hex: '#261E1B'},
      {role: 'Muted', name: 'Warm Earth', hex: '#75645B'},
      {role: 'Accent', name: 'Rojo Barragán', hex: '#BE4043'}
    ]
  },
  {
    id: 'kenya-hara',
    name: 'Kenya Hara · Emptiness',
    group: 'Design Masters',
    origin: 'Kenya Hara · Tokyo / MUJI',
    note: 'Extreme material restraint—bleached washi, raw kraft and one quiet cedar seal mark.',
    swatches: [
      {role: 'Ground', name: 'Bleached Washi', hex: '#F8F7F3'},
      {role: 'Surface', name: 'Raw Kraft', hex: '#EAE7DF'},
      {role: 'Ink', name: 'Graphite Ink', hex: '#1C1B19'},
      {role: 'Muted', name: 'Dry Clay', hex: '#7A766E'},
      {role: 'Accent', name: 'Cedar Seal', hex: '#8B3A2B'}
    ]
  }
]

const paletteGroups = ['Dark UI', 'Editorial Light', 'Print & Poster', 'Design Masters', 'Sanzo Wada']

function hexLuminance(hex) {
  const n = hex.replace('#', '')
  const rgb = [0, 2, 4].map(i => {
    const c = parseInt(n.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]
}

function contrastRatio(a, b) {
  const l1 = hexLuminance(a)
  const l2 = hexLuminance(b)
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05)
}

function paletteCss(palette) {
  const keys = ['bg', 'surface', 'ink', 'muted', 'accent']
  const lines = palette.swatches.map((s, i) => `  --${keys[i]}: ${s.hex}; /* ${s.name} */`)
  return `/* ${palette.name} — ${palette.origin} */\n:root {\n${lines.join('\n')}\n}`
}

// The prints use only the five colors in the selected palette. Shapes are drawn
// in a common 420 × 240 space so the gallery and the detail view match.
function palettePrint(palette){
  const [paper, panel, ink, grey, spot] = palette.swatches.map(s=>s.hex)
  const rect = (x,y,w,h,fill)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`
  const disc = (x,y,r,fill)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`
  const path = (d,fill)=>`<path d="${d}" fill="${fill}"/>`
  const repeat = (n,draw)=>Array.from({length:n},(_,i)=>draw(i)).join('')
  const arc = (x,y,r,w,stroke)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${stroke}" stroke-width="${w}"/>`
  const number = String(palettes.indexOf(palette)+1).padStart(2,'0')
  const art = {
    'vesper':()=>disc(308,117,90,spot)+disc(275,95,87,paper)+
      repeat(11,i=>rect(0,176+i*6,420,2+i*.35,paper))+rect(0,219,420,21,panel)+disc(389,46,2,ink),
    'flexoki-dark':()=>repeat(8,i=>`<g transform="translate(${210+i*18} ${148-i*4}) rotate(${-23+i*6})">`+
      rect(-45,-112,90,224,paper)+rect(-43,-110,86,220,[grey,panel,ink,spot][i%4])+'</g>'),
    'kanagawa-wave':()=>disc(319,69,51,spot)+path('M120 240 265 93 280 108 301 95 444 240Z',grey)+
      path('M217 141 265 93 280 108 301 95 346 141 301 120 276 136 254 121Z',ink)+
      path('M0 206 Q155 84 272 182 T450 148 V240 H0Z',panel)+path('M0 214 Q122 130 248 211 T420 187 V240 H0Z',paper),
    'rose-pine':()=>repeat(13,i=>arc(306,131,16+i*11,4,[grey,ink,spot][Math.floor(i/5)]))+disc(306,131,30,spot),
    'gruvbox-hard':()=>repeat(6,i=>path(`M${204+i*39} -20h28l-112 280h-28z`,[panel,grey,ink,spot,spot,spot][i])),
    'flexoki-paper':()=>rect(245,0,175,240,panel)+repeat(11,i=>rect(166+i*17,90-i*5,8,150+i*5,ink))+disc(357,66,40,spot),
    'braun-studio':()=>rect(200,0,220,240,panel)+repeat(120,i=>disc(230+i%12*14,36+Math.floor(i/12)*13,3,ink))+disc(376,199,21,spot),
    'kobo-stone':()=>rect(181,0,239,240,panel)+path('M222 240V117a84 84 0 0 1 168 0v123Z',spot)+
      path('M250 240V126a66 66 0 0 1 132 0v114Z',ink)+path('M305 240V148a41 41 0 0 1 82 0v92Z',paper),
    'alabaster-ink':()=>repeat(7,i=>`<g transform="rotate(${i*8-25} 319 114)">`+rect(222,61,190,116,i%2?ink:spot)+'</g>'),
    'swiss-international':()=>disc(322,28,115,spot)+disc(322,196,53,ink)+rect(0,141,420,2,ink),
    'aftertaste-obsidian':()=>repeat(5,i=>path(`M${191+i*14} ${67+i*24}h76l13-17h150v150H${191+i*14}Z`,[grey,ink,panel,paper,spot][i])),
    'liberty-3am':()=>disc(320,86,68,spot)+repeat(10,i=>rect(128+i*32,180-(i*41)%95,31,185,panel))+
      repeat(50,i=>rect(134+i%10*32,189-(i%10*41)%95+Math.floor(i/10)*12,12,3,i%7?grey:ink)),
    'teenage-field':()=>repeat(6,i=>arc(320,119,20+i*21,7,i%2?ink:grey))+disc(320,119,18,spot),
    'wada-02':()=>disc(316,129,96,spot)+path('M210 240 421 105V240Z',panel)+path('M200 240 421 165V240Z',ink),
    'wada-06':()=>repeat(6,i=>disc(304+68*Math.sin(i*Math.PI/3),121+68*Math.cos(i*Math.PI/3),42,spot))+disc(304,121,42,ink),
    'wada-11':()=>rect(190,0,230,240,panel)+disc(361,65,41,ink)+path('M110 240 279 39 442 240Z',spot)+path('M215 240 347 127 442 240Z',grey),
    'wada-16':()=>repeat(7,i=>arc(365,230,23+26*i,21,[panel,spot,ink][i%3])),
    'wada-18':()=>disc(318,220,132,panel)+disc(318,220,96,grey)+disc(318,220,62,spot)+disc(318,220,28,ink)+rect(186,218,234,22,paper),
    'wada-24':()=>rect(200,0,220,240,panel)+path('M170 240L248 118L332 162L420 74V240Z',grey)+path('M210 240L308 134L374 176L420 130V240Z',ink)+rect(200,192,220,18,spot),
    'corbusier-59':()=>rect(204,24,192,192,ink)+rect(210,30,84,54,panel)+rect(300,30,90,54,paper)+rect(210,90,54,120,spot)+rect(270,90,120,56,grey)+rect(270,152,58,58,panel)+rect(334,152,56,58,paper),
    'corbusier-outremer':()=>rect(202,0,218,240,panel)+rect(226,28,46,24,ink)+rect(294,40,22,66,spot)+rect(342,24,52,38,grey)+rect(220,92,52,52,grey)+rect(332,96,64,28,ink)+rect(236,166,74,40,spot)+rect(338,154,48,60,paper),
    'albers-homage':()=>rect(206,22,196,196,panel)+rect(230,52,148,148,grey)+rect(254,82,100,100,ink)+rect(278,112,52,52,spot),
    'albers-teal':()=>rect(198,28,104,184,panel)+rect(302,28,104,184,ink)+rect(232,94,36,52,spot)+rect(336,94,36,52,spot)+rect(198,196,208,16,grey),
    'ikko-tanaka':()=>rect(218,24,168,192,panel)+path('M218 24h168v72a84 84 0 0 1-168 0Z',ink)+disc(302,126,46,paper)+rect(256,126,92,90,grey)+path('M302 128l22 18-22 18-22-18Z',spot),
    'muller-brockmann':()=>repeat(6,i=>`<g transform="translate(${224+i*31} ${194-i*27}) rotate(45)">`+rect(-18-i*3,-18-i*3,36+i*6,36+i*6,[panel,grey,ink,ink,spot,ink][i])+'</g>'),
    'vignelli-transit':()=>path('M196 240V146L282 60H420',ink).replace('fill="','fill="none" stroke-width="14" stroke="')+path('M222 240V158L294 86H420',grey).replace('fill="','fill="none" stroke-width="14" stroke="')+path('M248 240V170L306 112H420',spot).replace('fill="','fill="none" stroke-width="14" stroke="')+disc(282,60,7,paper)+disc(354,86,7,paper)+disc(306,112,7,paper),
    'aicher-munich':()=>repeat(12,i=>`<g transform="rotate(${i*30} 312 120)">`+rect(312+22,115,62-(i%3)*14,10,[panel,grey,ink,spot][i%4])+'</g>')+disc(312,120,14,spot),
    'saul-bass':()=>path('M206 30L334 18L318 96L196 86Z',panel)+path('M272 78L406 62L392 154L258 140Z',spot)+path('M216 146L364 134L352 218L204 206Z',ink)+path('M298 112L356 106L348 164L290 158Z',grey),
    'barragan-gilardi':()=>rect(198,0,222,240,panel)+rect(236,0,58,240,spot)+path('M294 0L396 240H294Z',ink)+rect(356,0,24,240,paper)+rect(392,0,12,240,grey),
    'kenya-hara':()=>rect(210,0,210,146,panel)+rect(0,146,420,1.5,grey)+rect(334,116,30,30,spot)+rect(334,160,30,2,ink)
  }
  const print = element('span','')
  print.className = 'palette-print'
  print.setAttribute('aria-hidden','true')
  print.style.backgroundColor = paper
  print.style.color = ink
  print.innerHTML = `<svg viewBox="0 0 420 240" xmlns="http://www.w3.org/2000/svg">${art[palette.id]?.() || disc(320,120,90,spot)}</svg>`
  print.append(element('span',number),element('strong',palette.name.replace(/^Wada No\. \d+ · /,'')))
  print.setAttribute('data-print',palette.id)
  return print
}

function copyColor(button, label, value){
  let reset
  button.onclick = async () => {
    clearTimeout(reset)
    try {
      await navigator.clipboard.writeText(value)
      label.textContent = 'Copied'
    } catch {
      label.textContent = 'Retry'
    }
    reset = setTimeout(()=>{ label.textContent = value },1500)
  }
}

function paletteRow(palette, onPreview) {
  const row = element('article','')
  row.className = 'palette-row'
  const cover = element('button','')
  cover.className = 'palette-cover'
  cover.setAttribute('aria-label','Preview '+palette.name)
  cover.append(palettePrint(palette))
  cover.onclick = onPreview

  const strip = element('section','')
  strip.className = 'palette-strip'
  strip.setAttribute('aria-label','Copy a color')
  for(const s of palette.swatches){
    const chip = element('button','')
    chip.style.backgroundColor = s.hex
    chip.style.color = contrastRatio(s.hex,'#101010') >= contrastRatio(s.hex,'#ffffff') ? '#101010' : '#ffffff'
    chip.setAttribute('aria-label','Copy '+s.name+' '+s.hex)
    chip.title = s.role+' · '+s.name
    const value = element('span',s.hex)
    value.setAttribute('aria-live','polite')
    chip.append(value)
    copyColor(chip,value,s.hex)
    strip.append(chip)
  }
  const title = element('button',palette.name+' ↗')
  title.className = 'palette-title'
  title.onclick = onPreview
  const copy = element('button','Copy CSS')
  copy.className = 'palette-copy'
  copy.setAttribute('aria-live','polite')
  let reset
  copy.onclick = async () => {
    clearTimeout(reset)
    try {
      await navigator.clipboard.writeText(paletteCss(palette))
      copy.textContent = 'Copied'
    } catch {
      onPreview()
      return
    }
    reset = setTimeout(()=>{ copy.textContent = 'Copy CSS' },1800)
  }
  row.append(cover,strip,title,copy)
  return row
}

function renderPalettes(list, term, group) {
  const visible = []
  for (const palette of palettes) {
    if (group && palette.group !== group) continue
    const words = [
      palette.name, palette.group, palette.origin, palette.note, 'palettes color theme hex',
      ...palette.swatches.flatMap(s => [s.name, s.role, s.hex])
    ]
    if (words.join(' ').toLowerCase().includes(term)) visible.push(palette)
  }
  visible.forEach((palette, index) => {
    list.append(paletteRow(palette, () => {
      if (typeof openPalettePreview === 'function') openPalettePreview(visible, index)
    }))
  })
}
