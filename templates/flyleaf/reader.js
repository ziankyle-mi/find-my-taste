const get = id => document.getElementById(id)
const passage = get('passage')
const progress = get('progress')
const play = get('play')
const playLabel = get('play-label')
const remaining = get('remaining')
const counter = get('counter')
const book = get('book')
const file = get('file')
const sample = get('sample')
const paceButtons = Array.from(document.querySelectorAll('.pace button'))
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

const sampleTitle = 'Letter to a neighbor'
const samplePages = [
  'I kept your letter in the fold of my map.',
  'By spring, the blue ink had run.',
  'Your address became a river.',
  'I followed it to the edge of the paper.'
]

let pages = samplePages.slice()
let page = 0
let wpm = 145
let playing = false
let timer = null
let railAnim = null
let dragDepth = 0
let touchStartX = null

const pad = n => String(n).padStart(String(Math.max(10, pages.length)).length, '0')
const wordCount = text => (text.match(/\S+/g) || []).length
const durationFor = text => Math.max(1500, Math.round(wordCount(text) * 60000 / wpm))

function formatRemaining() {
  const wordsLeft = pages.slice(page).reduce((sum, line) => sum + wordCount(line), 0)
  const seconds = Math.max(1, Math.round(wordsLeft * 60 / wpm))
  if (seconds < 60) return '~' + seconds + 's left'
  const minutes = Math.ceil(seconds / 60)
  return '~' + minutes + ' min left'
}

function stopTimers() {
  clearTimeout(timer)
  timer = null
  if (railAnim) {
    railAnim.cancel()
    railAnim = null
  }
}

function render(direction = 0) {
  stopTimers()
  const total = pages.length
  const end = (page + 1) / total

  passage.textContent = pages[page]
  if (direction && !reduced.matches) {
    passage.animate(
      [
        { opacity: 0, transform: `translateY(${direction > 0 ? 8 : -8}px)` },
        { opacity: 1, transform: 'none' }
      ],
      { duration: 240, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
    )
  }

  get('prev').disabled = page === 0
  get('next').disabled = page === total - 1
  counter.value = `${pad(page + 1)} / ${pad(total)}`
  remaining.textContent = playing || page < total - 1 ? formatRemaining() : 'End'

  play.setAttribute('aria-pressed', String(playing))
  playLabel.textContent = playing
    ? 'Pause'
    : page === total - 1
      ? 'Restart'
      : page > 0
        ? 'Continue'
        : 'Read slowly'

  paceButtons.forEach(btn => {
    btn.setAttribute('aria-pressed', String(Number(btn.dataset.wpm) === wpm))
  })

  if (playing) {
    const ms = durationFor(pages[page])
    const startScale = total <= 1 ? 0 : page / total
    if (!reduced.matches) {
      progress.style.transform = `scaleX(${end})`
      railAnim = progress.animate(
        [
          { transform: `scaleX(${startScale})` },
          { transform: `scaleX(${end})` }
        ],
        { duration: ms, easing: 'linear' }
      )
    } else {
      progress.style.transform = `scaleX(${end})`
    }
    timer = setTimeout(() => {
      if (page >= total - 1) {
        playing = false
        render(0)
      } else {
        page += 1
        render(1)
      }
    }, ms)
  } else {
    progress.style.transform = `scaleX(${end})`
  }
}

function paginate(raw) {
  const chunks = []
  const paragraphs = raw.replace(/\r\n?/g, '\n').split(/\n+/)
  for (const para of paragraphs) {
    const clean = para.trim()
    if (!clean) continue
    const sentences = clean.split(/(?<=[.!?…])\s+/)
    for (const sentence of sentences) {
      const words = sentence.trim().split(/\s+/).filter(Boolean)
      if (!words.length) continue
      for (let i = 0; i < words.length; i += 10) {
        chunks.push(words.slice(i, i + 10).join(' '))
      }
    }
  }
  return chunks
}

async function loadFile(picked) {
  if (!picked) return
  try {
    const text = (await picked.text()).trim()
    const nextPages = paginate(text)
    if (!nextPages.length) throw new Error('Empty file')
    playing = false
    pages = nextPages
    page = 0
    book.classList.remove('error')
    book.textContent = picked.name
    sample.hidden = false
    render(1)
  } catch {
    book.classList.add('error')
    book.textContent = 'Could not read that file. Choose a plain .txt file.'
  } finally {
    file.value = ''
  }
}

play.onclick = () => {
  if (!playing && page === pages.length - 1) page = 0
  playing = !playing
  render(0)
}

paceButtons.forEach(btn => {
  btn.onclick = () => {
    wpm = Number(btn.dataset.wpm)
    render(0)
  }
})

get('prev').onclick = () => {
  if (page <= 0) return
  page -= 1
  render(-1)
}
get('next').onclick = () => {
  if (page >= pages.length - 1) return
  page += 1
  render(1)
}

get('open').onclick = () => file.click()
file.onchange = () => loadFile(file.files[0])

sample.onclick = () => {
  playing = false
  pages = samplePages.slice()
  page = 0
  book.classList.remove('error')
  book.textContent = sampleTitle
  sample.hidden = true
  render(-1)
}

document.addEventListener('keydown', e => {
  if (e.metaKey || e.ctrlKey || e.altKey) return
  if (e.key === 'ArrowLeft') {
    e.preventDefault()
    get('prev').click()
  } else if (e.key === 'ArrowRight') {
    e.preventDefault()
    get('next').click()
  } else if (e.key === 'Home') {
    e.preventDefault()
    if (page !== 0) { page = 0; render(-1) }
  } else if (e.key === 'End') {
    e.preventDefault()
    if (page !== pages.length - 1) { page = pages.length - 1; render(1) }
  } else if (e.key === ' ' && !e.target.closest('button, a, input, select')) {
    e.preventDefault()
    play.click()
  }
})

const main = document.querySelector('main')
main.addEventListener('touchstart', e => {
  touchStartX = e.touches.length === 1 ? e.touches[0].clientX : null
}, { passive: true })
main.addEventListener('touchend', e => {
  if (touchStartX === null || e.changedTouches.length !== 1) return
  const dx = e.changedTouches[0].clientX - touchStartX
  touchStartX = null
  if (Math.abs(dx) < 48) return
  if (dx < 0) get('next').click()
  else get('prev').click()
}, { passive: true })

document.addEventListener('dragenter', e => {
  if (!e.dataTransfer?.types.includes('Files')) return
  dragDepth += 1
  document.body.classList.add('dropping')
})
document.addEventListener('dragover', e => {
  if (!e.dataTransfer?.types.includes('Files')) return
  e.preventDefault()
})
document.addEventListener('dragleave', () => {
  dragDepth = Math.max(0, dragDepth - 1)
  if (dragDepth === 0) document.body.classList.remove('dropping')
})
document.addEventListener('drop', e => {
  if (!e.dataTransfer?.files.length) return
  e.preventDefault()
  dragDepth = 0
  document.body.classList.remove('dropping')
  loadFile(e.dataTransfer.files[0])
})

render(0)
