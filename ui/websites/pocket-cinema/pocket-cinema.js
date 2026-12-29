(() => {
  const dialog = document.getElementById('reserve')
  const openBtn = document.getElementById('open-reserve')
  const closeBtn = document.getElementById('close-reserve')
  const mapEl = document.getElementById('seat-map')
  const summaryEl = document.getElementById('seat-summary')
  const confirmBtn = document.getElementById('confirm-seats')
  const ticketEl = document.getElementById('ticket-note')
  const showBtns = [...document.querySelectorAll('.show')]

  const rows = ['A', 'B', 'C', 'D']
  const taken = new Set(['A3', 'A4', 'B5', 'B6', 'C2', 'D7'])
  const selected = new Set()
  const PRICE = 12
  let activeFilm = 'In the Mood for Love'
  let activeTime = 'Tonight · 19:30'

  function renderSeats() {
    mapEl.innerHTML = ''
    rows.forEach(row => {
      const line = document.createElement('div')
      line.className = 'seat-row'
      for (let col = 1; col <= 8; col++) {
        if (col === 5) {
          const gap = document.createElement('span')
          gap.className = 'aisle'
          line.append(gap)
        }
        const id = row + col
        const btn = document.createElement('button')
        btn.type = 'button'
        btn.className = 'seat'
        btn.textContent = id
        btn.disabled = taken.has(id)
        btn.setAttribute('aria-pressed', String(selected.has(id)))
        btn.setAttribute('aria-label', `Seat ${id}${taken.has(id) ? ' (taken)' : ''}`)
        btn.onclick = () => {
          if (selected.has(id)) selected.delete(id)
          else selected.add(id)
          ticketEl.hidden = true
          renderSeats()
          updateSummary()
        }
        line.append(btn)
      }
      mapEl.append(line)
    })
  }

  function updateSummary() {
    const list = [...selected].sort()
    if (!list.length) {
      summaryEl.textContent = 'No seats selected'
      confirmBtn.disabled = true
      return
    }
    summaryEl.textContent = `${list.join(', ')} · $${list.length * PRICE}`
    confirmBtn.disabled = false
  }

  showBtns.forEach(btn => {
    btn.onclick = () => {
      showBtns.forEach(b => {
        const on = b === btn
        b.classList.toggle('active', on)
        b.setAttribute('aria-checked', String(on))
      })
      activeFilm = btn.dataset.film
      activeTime = btn.dataset.time
      ticketEl.hidden = true
    }
  })

  confirmBtn.onclick = () => {
    const list = [...selected].sort()
    if (!list.length) return
    const code = 'PC-' + Math.random().toString(36).slice(2, 6).toUpperCase()
    ticketEl.textContent = `Held ${list.join(', ')} for ${activeFilm} (${activeTime}). Code: ${code}.`
    ticketEl.hidden = false
  }

  openBtn.onclick = () => {
    ticketEl.hidden = true
    renderSeats()
    updateSummary()
    dialog.showModal()
  }
  closeBtn.onclick = () => dialog.close()
  dialog.onclick = e => {
    if (e.target === dialog) dialog.close()
  }
})()
