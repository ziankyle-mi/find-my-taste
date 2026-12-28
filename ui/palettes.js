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
  }
]

const paletteGroups = ['Dark UI', 'Editorial Light', 'Print & Poster', 'Sanzo Wada']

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

function paletteRow(palette, onPreview) {
  const row = document.createElement('article')
  row.className = 'palette-row'

  const strip = element('button', '')
  strip.className = 'palette-strip'
  strip.setAttribute('aria-label', 'Preview ' + palette.name)
  for (const s of palette.swatches) {
    const chip = element('i', '')
    chip.style.background = s.hex
    strip.append(chip)
  }
  strip.onclick = onPreview

  const intro = element('div', '')
  const hexes = palette.swatches.map(s => s.hex).join(' · ')
  intro.append(
    element('h3', palette.name),
    element('p', palette.note),
    element('small', palette.group + ' · ' + palette.origin + ' · ' + hexes)
  )
  intro.onclick = onPreview

  const copy = element('button', 'Copy CSS')
  copy.className = 'palette-copy'
  copy.setAttribute('aria-live', 'polite')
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
    reset = setTimeout(() => { copy.textContent = 'Copy CSS' }, 1800)
  }

  row.append(strip, intro, copy)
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
