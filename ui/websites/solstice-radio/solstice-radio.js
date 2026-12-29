(() => {
  const listenBtn = document.getElementById('listen-btn')
  const navListen = document.getElementById('nav-listen')
  const nowEl = document.getElementById('now-playing')
  const trackLabel = document.getElementById('track-label')
  const trackTime = document.getElementById('track-time')
  const archiveDlg = document.getElementById('archive')
  const aboutDlg = document.getElementById('about')
  const mixBtns = [...document.querySelectorAll('.mix')]

  let ctx = null
  let master = null
  let oscs = []
  let playing = false
  let elapsed = 0
  let timer = 0
  let currentMix = 'Afternoon Light'
  let chord = [220, 261.63, 329.63, 392]

  function fmt(sec) {
    return String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0')
  }

  function startAudio() {
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return
    if (!ctx) ctx = new AudioCtx()
    if (ctx.state === 'suspended') ctx.resume()
    stopOscs()
    master = ctx.createGain()
    master.gain.setValueAtTime(0.001, ctx.currentTime)
    master.gain.exponentialRampToValueAtTime(0.06, ctx.currentTime + 1.2)
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 540
    filter.connect(master)
    master.connect(ctx.destination)
    oscs = chord.map((freq, i) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.type = i % 2 === 0 ? 'sine' : 'triangle'
      osc.frequency.value = freq / (i === 0 ? 2 : 1)
      gain.gain.value = 0.25 / (i + 1)
      osc.connect(gain)
      gain.connect(filter)
      osc.start()
      return osc
    })
  }

  function stopOscs() {
    if (master && ctx) {
      const m = master
      const old = oscs
      m.gain.cancelScheduledValues(ctx.currentTime)
      m.gain.setValueAtTime(Math.max(0.001, m.gain.value), ctx.currentTime)
      m.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.35)
      setTimeout(() => old.forEach(o => { try { o.stop() } catch {} }), 400)
    }
    oscs = []
    master = null
  }

  function togglePlay() {
    playing = !playing
    listenBtn.setAttribute('aria-pressed', String(playing))
    listenBtn.textContent = playing ? 'Pause stream' : 'Listen live'
    nowEl.hidden = !playing
    trackLabel.textContent = currentMix
    if (playing) {
      startAudio()
      clearInterval(timer)
      timer = setInterval(() => {
        elapsed += 1
        trackTime.textContent = fmt(elapsed)
      }, 1000)
    } else {
      stopOscs()
      clearInterval(timer)
    }
  }

  listenBtn.onclick = togglePlay
  navListen.onclick = togglePlay
  document.getElementById('nav-archive').onclick = () => archiveDlg.showModal()
  document.getElementById('nav-about').onclick = () => aboutDlg.showModal()
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.onclick = () => btn.closest('dialog').close()
  })
  ;[archiveDlg, aboutDlg].forEach(d => {
    d.onclick = e => { if (e.target === d) d.close() }
  })

  mixBtns.forEach(btn => {
    btn.onclick = () => {
      mixBtns.forEach(b => b.classList.toggle('active', b === btn))
      currentMix = btn.dataset.mix
      chord = btn.dataset.chord.split(',').map(Number)
      trackLabel.textContent = currentMix
      elapsed = 0
      trackTime.textContent = '00:00'
      if (playing) startAudio()
      else togglePlay()
      archiveDlg.close()
    }
  })
})()
