const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Portuguese lives in the markup and English in data-en attributes next to it.
 * The choice shares the app's key, so it carries over after sign-in.
 */
const LANG_KEY = 'neuroopen-lang'
const LANG_ATTRS = ['title', 'aria-label', 'aria-roledescription', 'alt']
const isEnglish = () => document.documentElement.lang === 'en'

function applyLang(lang) {
  document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR'
  const en = isEnglish()
  for (const el of document.querySelectorAll('[data-en]')) {
    el.dataset.pt ??= el.innerHTML
    el.innerHTML = en ? el.dataset.en : el.dataset.pt
  }
  for (const attr of LANG_ATTRS) {
    for (const el of document.querySelectorAll(`[data-en-${attr}]`)) {
      el.setAttribute(`data-pt-${attr}`, el.getAttribute(`data-pt-${attr}`) ?? el.getAttribute(attr) ?? '')
      el.setAttribute(attr, el.getAttribute(`data-${en ? 'en' : 'pt'}-${attr}`))
    }
  }
  for (const button of document.querySelectorAll('[data-lang]')) {
    button.setAttribute('aria-pressed', String(button.dataset.lang === (en ? 'en' : 'pt')))
  }
  document.dispatchEvent(new Event('langchange'))
}

function setupLang() {
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-lang]')
    if (!button) return
    localStorage.setItem(LANG_KEY, button.dataset.lang)
    applyLang(button.dataset.lang)
  })
  applyLang(localStorage.getItem(LANG_KEY))
}

function setupCopy() {
  const button = document.getElementById('copy')
  if (!button) return
  const idle = button.querySelector('[data-copy-idle]')
  const done = button.querySelector('[data-copy-done]')

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById('clone-cmd').textContent)
    } catch {}
    idle.classList.add('hidden')
    done.classList.remove('hidden')
    setTimeout(() => {
      idle.classList.remove('hidden')
      done.classList.add('hidden')
    }, 1500)
  })
}

/**
 * The blue bar is the timer: when its animation ends, the next screen shows.
 * It pauses on hover, off screen, on a hidden tab and while zoomed in.
 */
const TOUR_MS = 6000

function setupTour() {
  const root = document.getElementById('tour')
  if (!root) return
  const tabs = document.getElementById('tour-tabs')
  const stage = document.getElementById('tour-stage')
  const frame = document.getElementById('tour-frame')
  const bar = document.getElementById('tour-bar')
  const dialog = document.getElementById('tour-dialog')
  const dialogImg = document.getElementById('tour-dialog-img')
  const tabEls = [...tabs.querySelectorAll('.tour-tab')]
  const imgs = [...stage.querySelectorAll('img')]
  let current = 0

  root.style.setProperty('--tour-ms', `${TOUR_MS}ms`)

  function show(index) {
    current = (index + tabEls.length) % tabEls.length
    const tab = tabEls[current]
    const { path } = tab.dataset
    const title = isEnglish() ? tab.dataset.titleEn : tab.dataset.title
    const desc = isEnglish() ? tab.dataset.descEn : tab.dataset.desc

    tabEls.forEach((el, i) => {
      el.setAttribute('aria-selected', String(i === current))
      el.tabIndex = i === current ? 0 : -1
    })
    bar.classList.remove('run')
    void bar.offsetWidth
    if (!reduceMotion) bar.classList.add('run')

    imgs.forEach((img, i) => img.classList.toggle('on', i === current))
    frame.toggleAttribute('data-dark', tab.hasAttribute('data-dark'))
    document.getElementById('tour-url').textContent = `neuroopen / ${path}`
    document.getElementById('tour-count').textContent = `${current + 1} / ${tabEls.length}`
    document.getElementById('tour-title').textContent = title
    document.getElementById('tour-desc').textContent = desc
    stage.setAttribute('aria-labelledby', tab.id)

    if (dialog.open) {
      dialogImg.src = imgs[current].src
      dialogImg.alt = imgs[current].alt
      document.getElementById('tour-dialog-cap').textContent =
        `${title} · ${current + 1}/${tabEls.length}`
    }
    if (tabs.scrollWidth > tabs.clientWidth) {
      tabs.scrollTo({
        left: tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2,
        behavior: reduceMotion ? 'auto' : 'smooth',
      })
    }
  }

  tabs.addEventListener('click', (event) => {
    const tab = event.target.closest('.tour-tab')
    if (tab) show(Number(tab.dataset.index))
  })
  bar.addEventListener('animationend', () => show(current + 1))
  document.addEventListener('click', (event) => {
    const step = event.target.closest('[data-tour-step]')
    if (step) show(current + Number(step.dataset.tourStep))
  })

  const keySteps = { ArrowRight: 1, ArrowLeft: -1 }
  tabs.addEventListener('keydown', (event) => {
    if (keySteps[event.key]) {
      event.preventDefault()
      show(current + keySteps[event.key])
    } else if (event.key === 'Home') {
      event.preventDefault()
      show(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      show(tabEls.length - 1)
    } else {
      return
    }
    tabEls[current].focus()
  })
  dialog.addEventListener('keydown', (event) => {
    if (!keySteps[event.key]) return
    event.preventDefault()
    show(current + keySteps[event.key])
  })

  const pauseReasons = new Set()
  const pause = (reason, on) => {
    on ? pauseReasons.add(reason) : pauseReasons.delete(reason)
    root.toggleAttribute('data-paused', pauseReasons.size > 0)
  }
  frame.addEventListener('mouseenter', () => pause('hover', true))
  frame.addEventListener('mouseleave', () => pause('hover', false))
  new IntersectionObserver(([entry]) => pause('offscreen', !entry.isIntersecting), {
    threshold: 0.35,
  }).observe(frame)
  document.addEventListener('visibilitychange', () => pause('hidden', document.hidden))

  let startX = null
  let moved = false
  stage.addEventListener('pointerdown', (event) => {
    startX = event.clientX
    moved = false
  })
  stage.addEventListener('pointermove', (event) => {
    if (startX !== null && Math.abs(event.clientX - startX) > 8) moved = true
  })
  stage.addEventListener('pointerup', (event) => {
    if (startX === null) return
    const dx = event.clientX - startX
    startX = null
    if (Math.abs(dx) > 45) show(current + (dx < 0 ? 1 : -1))
    else if (!moved) openZoom()
  })
  stage.addEventListener('pointercancel', () => (startX = null))

  function openZoom() {
    pause('zoom', true)
    dialog.showModal()
    show(current)
  }
  document.getElementById('tour-zoom').addEventListener('click', openZoom)
  document.getElementById('tour-close').addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog || event.target === dialog.firstElementChild) dialog.close()
  })
  dialog.addEventListener('close', () => pause('zoom', false))

  show(0)
  document.addEventListener('langchange', () => show(current))

  document.getElementById('ai-chip')?.addEventListener('click', (event) => {
    event.preventDefault()
    const aiTab = tabEls.findIndex((tab) => tab.hasAttribute('data-dark'))
    if (aiTab >= 0) show(aiTab)
    root.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' })
  })
}

/**
 * The signal is a pure function of the x position (rhythm, smooth noise and
 * occasional spikes on groups of neighbouring channels), so nothing is stored.
 */
function setupWaves() {
  const canvas = document.getElementById('hero-waves')
  if (!canvas?.getContext) return
  const ctx = canvas.getContext('2d')
  const CHANNELS = 9
  const SPEED = 38
  const STEP = 2
  const SPIKE_BLOCK = 520

  const hash = (n) => {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453
    return s - Math.floor(s)
  }
  const noise = (x) => {
    const i = Math.floor(x)
    const f = x - i
    const u = f * f * (3 - 2 * f)
    return hash(i) * (1 - u) + hash(i + 1) * u - 0.5
  }
  const params = Array.from({ length: CHANNELS }, (_, c) => ({
    f1: 0.05 + hash(c + 1) * 0.025,
    f2: 0.13 + hash(c + 7) * 0.05,
    ph: hash(c + 3) * 100,
  }))

  function sample(c, x) {
    const p = params[c]
    let y =
      Math.sin(x * p.f1 + p.ph) * 0.5 +
      Math.sin(x * p.f2 + p.ph * 1.7) * 0.22 +
      noise(x * 0.07 + c * 50) * 0.9 +
      noise(x * 0.3 + c * 90) * 0.3
    y *= 0.65 + 0.35 * Math.sin(x * 0.0045 + p.ph)
    const group = Math.floor(c / 3)
    for (const block of [Math.floor(x / SPIKE_BLOCK) - 1, Math.floor(x / SPIKE_BLOCK)]) {
      if (hash(block * 7.3 + group * 31) < 0.55) continue
      const d = x - (block * SPIKE_BLOCK + 60 + hash(block * 3.1 + group) * 360) - c * 1.5
      if (d > -12 && d < 50) {
        y += -2.6 * Math.exp(-((d / 3.2) ** 2)) + 0.95 * Math.exp(-(((d - 16) / 8) ** 2))
      }
    }
    return y
  }

  let width = 0
  let height = 0
  let offset = 0

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2)
    width = canvas.clientWidth
    height = canvas.clientHeight
    canvas.width = Math.round(width * dpr)
    canvas.height = Math.round(height * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    draw()
  }

  function draw() {
    ctx.clearRect(0, 0, width, height)
    const gap = height / (CHANNELS + 1)
    const amp = gap * 0.26
    ctx.lineWidth = 1.25
    ctx.lineJoin = 'round'
    for (let c = 0; c < CHANNELS; c++) {
      const base = gap * (c + 1)
      ctx.strokeStyle = `rgba(29,100,216,${c % 2 ? 0.11 : 0.15})`
      ctx.beginPath()
      for (let x = 0; x <= width + STEP; x += STEP) {
        const y = base + sample(c, x + offset) * amp
        x ? ctx.lineTo(x, y) : ctx.moveTo(x, y)
      }
      ctx.stroke()
    }
  }

  new ResizeObserver(resize).observe(canvas)
  if (reduceMotion) return

  let visible = true
  let last = 0
  let raf = 0
  function frame(now) {
    offset += (Math.min(now - (last || now), 50) / 1000) * SPEED
    last = now
    draw()
    raf = requestAnimationFrame(frame)
  }
  function run() {
    cancelAnimationFrame(raf)
    last = 0
    if (visible && !document.hidden) raf = requestAnimationFrame(frame)
  }
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    run()
  }).observe(canvas)
  document.addEventListener('visibilitychange', run)
}

function setupDocs() {
  const nav = document.getElementById('docs-nav')
  if (!nav) return
  const links = [...nav.querySelectorAll('a[href^="#"]')]
  const sections = links.map((a) => document.getElementById(a.getAttribute('href').slice(1)))
  let frame = 0
  const update = () => {
    frame = 0
    const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 2
    const line = innerHeight * 0.3
    const active = atBottom
      ? sections.length - 1
      : Math.max(0, sections.findLastIndex((s) => s && s.getBoundingClientRect().top <= line))
    links.forEach((a, i) =>
      i === active ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')
    )
  }
  addEventListener('scroll', () => (frame ||= requestAnimationFrame(update)), { passive: true })
  update()
}

setupLang()
setupCopy()
setupTour()
setupWaves()
setupDocs()
