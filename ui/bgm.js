// Quiet vault soundtrack: Jane! by The Long Faces.
// Uses an optional local track in .private/ (GET /api/bgm) first, then the official YouTube IFrame API.
const BGM_BASE_VOLUME = 0.48
const BGM_FADE_IN_SEC = 1.6
const BGM_FADE_OUT_SEC = 14
const BGM_STOP_BEFORE_END_SEC = 1.2
const BGM_YT_IDS = ['fyvJ2wCTpas', 'DHJW2PzKeZQ']

function bgmFadeGain(currentTime, duration, baseVolume = BGM_BASE_VOLUME) {
  if (!Number.isFinite(currentTime) || currentTime < 0) return 0
  if (Number.isFinite(duration) && duration > 20) {
    const remaining = duration - currentTime
    if (remaining <= BGM_STOP_BEFORE_END_SEC) return 0
    if (remaining < BGM_FADE_OUT_SEC) {
      const ratio = (remaining - BGM_STOP_BEFORE_END_SEC) / (BGM_FADE_OUT_SEC - BGM_STOP_BEFORE_END_SEC)
      return baseVolume * Math.pow(Math.max(0, Math.min(1, ratio)), 1.8)
    }
  }
  if (currentTime < BGM_FADE_IN_SEC) {
    return baseVolume * Math.max(0.05, currentTime / BGM_FADE_IN_SEC)
  }
  return baseVolume
}

;(function initVaultBgm() {
  if (typeof document === 'undefined' || typeof window === 'undefined') return
  const button = document.getElementById('mute')
  if (!button) return

  let muted = false
  let state = 'idle' // idle | armed | playing | muted | ended
  let tick = null
  let armHandler = null
  let engine = null // { play, pause, stop, setVolume, getTime, getDuration, isPlaying }
  let ytIndex = 0
  let started = false

  function updateButton() {
    const quiet = muted || state === 'ended'
    button.dataset.state = muted ? 'muted' : state
    button.setAttribute('aria-pressed', String(quiet))
    if (state === 'ended') {
      button.setAttribute('aria-label', 'Replay Jane')
      button.title = 'Jane! — The Long Faces · Finished (click to replay)'
    } else if (muted) {
      button.setAttribute('aria-label', 'Unmute Jane')
      button.title = 'Jane! — The Long Faces · Muted (M)'
    } else if (state === 'armed') {
      button.setAttribute('aria-label', 'Play Jane')
      button.title = 'Jane! — The Long Faces · Click to play (M)'
    } else {
      button.setAttribute('aria-label', 'Mute Jane')
      button.title = 'Jane! — The Long Faces · Mute (M)'
    }
  }

  function clearArm() {
    if (!armHandler) return
    document.removeEventListener('pointerdown', armHandler, true)
    document.removeEventListener('keydown', armHandler, true)
    armHandler = null
  }

  function armOnGesture() {
    if (armHandler || muted || state === 'ended') return
    state = 'armed'
    updateButton()
    armHandler = (event) => {
      if (event.target && button.contains(event.target)) return
      clearArm()
      if (!muted && state !== 'ended') startPlayback(false)
    }
    document.addEventListener('pointerdown', armHandler, { capture: true, once: true })
    document.addEventListener('keydown', armHandler, { capture: true, once: true })
  }

  function clearTick() {
    if (tick !== null) {
      clearInterval(tick)
      tick = null
    }
  }

  function finishSubtly() {
    clearTick()
    clearArm()
    if (engine) {
      engine.setVolume(0)
      engine.stop()
    }
    state = 'ended'
    muted = false
    updateButton()
  }

  function startFadeLoop() {
    clearTick()
    tick = setInterval(() => {
      if (!engine || state === 'ended') return
      const time = engine.getTime()
      const duration = engine.getDuration()
      if (!Number.isFinite(duration) || duration <= 0) {
        engine.setVolume(muted ? 0 : BGM_BASE_VOLUME)
        return
      }
      const gain = bgmFadeGain(time, duration, BGM_BASE_VOLUME)
      if (duration > 20 && duration - time <= BGM_STOP_BEFORE_END_SEC) {
        finishSubtly()
        return
      }
      engine.setVolume(muted ? 0 : gain)
    }, 100)
  }

  function startPlayback(fromBeginning) {
    if (!engine) return
    muted = false
    state = 'playing'
    updateButton()
    const result = engine.play(fromBeginning)
    startFadeLoop()
    if (result && typeof result.catch === 'function') {
      result.catch(() => armOnGesture())
    }
  }

  function toggleMute() {
    clearArm()
    if (!engine) {
      muted = !muted
      state = muted ? 'muted' : 'idle'
      updateButton()
      boot()
      return
    }
    if (state === 'ended') {
      startPlayback(true)
      return
    }
    if (state === 'armed') {
      startPlayback(false)
      return
    }
    muted = !muted
    if (muted) {
      engine.setVolume(0)
      if (engine.mute) engine.mute()
      state = 'muted'
    } else {
      if (engine.unMute) engine.unMute()
      const gain = bgmFadeGain(engine.getTime(), engine.getDuration(), BGM_BASE_VOLUME)
      engine.setVolume(gain)
      if (!engine.isPlaying()) engine.play(false)
      state = 'playing'
      startFadeLoop()
    }
    updateButton()
  }

  function stopAll() {
    clearTick()
    clearArm()
    if (engine) {
      engine.setVolume(0)
      engine.stop()
    }
    state = 'idle'
    updateButton()
  }

  function setupLocalAudio() {
    const audio = new Audio('/api/bgm')
    audio.preload = 'auto'
    audio.loop = false
    audio.volume = 0.02
    audio.addEventListener('ended', finishSubtly)
    engine = {
      play(fromBeginning) {
        if (fromBeginning) audio.currentTime = 0
        audio.muted = false
        return audio.play()
      },
      pause() { audio.pause() },
      stop() { audio.pause(); try { audio.currentTime = 0 } catch {} },
      setVolume(v) { audio.volume = Math.max(0, Math.min(1, v)) },
      mute() { audio.muted = true },
      unMute() { audio.muted = false },
      getTime() { return audio.currentTime || 0 },
      getDuration() { return audio.duration || 0 },
      isPlaying() { return !audio.paused && !audio.ended }
    }
    if (!muted) startPlayback(true)
    else updateButton()
  }

  function setupYouTube() {
    let host = document.getElementById('bgm-host')
    if (!host) {
      host = document.createElement('div')
      host.id = 'bgm-host'
      host.setAttribute('aria-hidden', 'true')
      host.innerHTML = '<div id="bgm-player"></div>'
      document.body.append(host)
    }

    function createPlayer() {
      if (!window.YT || !window.YT.Player) return
      let ytPlayer = null
      let verifyTimer = null
      ytPlayer = new window.YT.Player('bgm-player', {
        width: '200',
        height: '200',
        videoId: BGM_YT_IDS[ytIndex],
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          iv_load_policy: 3,
          playsinline: 1,
          rel: 0,
          origin: window.location.origin
        },
        events: {
          onReady() {
            engine = {
              play(fromBeginning) {
                try {
                  if (fromBeginning) ytPlayer.seekTo(0, true)
                  ytPlayer.unMute()
                  ytPlayer.setVolume(Math.round(bgmFadeGain(ytPlayer.getCurrentTime?.() || 0, ytPlayer.getDuration?.() || 0) * 100))
                  ytPlayer.playVideo()
                } catch {}
              },
              pause() { try { ytPlayer.pauseVideo() } catch {} },
              stop() { try { ytPlayer.stopVideo() } catch {} },
              setVolume(v) { try { ytPlayer.setVolume(Math.round(Math.max(0, Math.min(1, v)) * 100)) } catch {} },
              mute() { try { ytPlayer.mute() } catch {} },
              unMute() { try { ytPlayer.unMute() } catch {} },
              getTime() { try { return ytPlayer.getCurrentTime() || 0 } catch { return 0 } },
              getDuration() { try { return ytPlayer.getDuration() || 0 } catch { return 0 } },
              isPlaying() { try { return ytPlayer.getPlayerState() === 1 } catch { return false } }
            }
            if (!muted) {
              startPlayback(true)
              verifyTimer = setTimeout(() => {
                try {
                  const st = ytPlayer.getPlayerState()
                  if (!muted && state !== 'ended' && st !== 1 && st !== 3) armOnGesture()
                } catch {}
              }, 1100)
            }
          },
          onStateChange(event) {
            if (event.data === 1) {
              clearTimeout(verifyTimer)
              clearArm()
              if (!muted && state !== 'ended') {
                state = 'playing'
                updateButton()
                startFadeLoop()
              }
            } else if (event.data === 0) {
              finishSubtly()
            }
          },
          onError() {
            clearTimeout(verifyTimer)
            if (ytIndex + 1 < BGM_YT_IDS.length) {
              ytIndex += 1
              try { ytPlayer.loadVideoById(BGM_YT_IDS[ytIndex]) } catch {}
            } else {
              state = 'ended'
              updateButton()
            }
          }
        }
      })
    }

    if (window.YT && window.YT.Player) {
      createPlayer()
      return
    }
    const prev = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prev === 'function') prev()
      createPlayer()
    }
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      script.async = true
      document.head.append(script)
    }
  }

  async function boot() {
    if (started) return
    started = true
    updateButton()
    try {
      const head = await fetch('/api/bgm', { method: 'HEAD', headers: { 'X-Gallery': '1' }, cache: 'no-store' })
      if (head.ok) {
        setupLocalAudio()
        return
      }
    } catch {}
    setupYouTube()
  }

  button.onclick = toggleMute
  document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.altKey || event.metaKey) return
    if (event.target && event.target.matches('input,textarea,select')) return
    if (event.key.toLowerCase() === 'm') {
      event.preventDefault()
      toggleMute()
    }
  })

  try { sessionStorage.removeItem('aftertaste_bgm') } catch {}
  boot()

  window.vaultBgm = { stop: stopAll, toggle: toggleMute, fadeGain: bgmFadeGain }
})()
