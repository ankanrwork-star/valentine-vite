import React, { useEffect, useRef, useState } from 'react'

function spawnHearts(count = 50) {
  const container = document.createElement('div')
  container.className = 'hearts-container'
  document.body.appendChild(container)

  for (let i = 0; i < count; i++) {
    const h = document.createElement('div')
    h.className = 'heart'
    const size = 12 + Math.random() * 30
    h.style.width = size + 'px'
    h.style.height = size + 'px'
    h.style.left = Math.random() * 100 + '%'
    h.style.animationDuration = 2 + Math.random() * 4 + 's'
    h.style.opacity = 0.6 + Math.random() * 0.4
    container.appendChild(h)
    h.addEventListener('animationend', () => h.remove())
  }

  setTimeout(() => container.remove(), 7000)
}

function showBurst() {
  const b = document.createElement('div')
  b.className = 'big-heart'
  document.body.appendChild(b)
  requestAnimationFrame(() => b.classList.add('pop'))
  setTimeout(() => b.remove(), 1600)
}

function playChime() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)()
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'sine'
    o.frequency.setValueAtTime(880, ctx.currentTime)
    g.gain.setValueAtTime(0, ctx.currentTime)
    g.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.01)
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8)
    o.connect(g)
    g.connect(ctx.destination)
    o.start()
    o.stop(ctx.currentTime + 0.9)
  } catch (e) {
    // ignore
  }
}

function TypeSpeech({ text, onDone }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (i < text.length) {
      const t = setTimeout(() => setI(i + 1), 30 + Math.random() * 40)
      return () => clearTimeout(t)
    }
    onDone && onDone()
  }, [i])
  return <div className="speech">{text.slice(0, i)}</div>
}

export default function App() {
  const [accepted, setAccepted] = useState(false)
  const [showSpeech, setShowSpeech] = useState(false)
  const [doneSpeech, setDoneSpeech] = useState(false)
  const noRef = useRef(null)
  const buttonsRef = useRef(null)

  useEffect(() => {
    // initial placement of No button
    const setInitial = () => {
      const btn = noRef.current
      const buttons = buttonsRef.current
      if (!btn || !buttons) return
      btn.style.left = Math.max(12, buttons.clientWidth - btn.offsetWidth - 16) + 'px'
      btn.style.top = '0px'
    }
    setInitial()
    const onResize = () => setInitial()
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  function avoidNo() {
    const btn = noRef.current
    const buttons = buttonsRef.current
    if (!btn || !buttons) return
    const pw = buttons.clientWidth
    const ph = buttons.clientHeight
    const bw = btn.offsetWidth
    const bh = btn.offsetHeight
    const padding = 8
    const maxLeft = Math.max(0, pw - bw - padding)
    const maxTop = Math.max(0, ph - bh - padding)
    let left = Math.random() * maxLeft + padding
    let top = Math.random() * maxTop + padding
    const curLeft = parseFloat(btn.style.left || 0)
    const curTop = parseFloat(btn.style.top || 0)
    if (Math.abs(left - curLeft) < 24) left = Math.min(maxLeft, left + 36)
    if (Math.abs(top - curTop) < 24) top = Math.min(maxTop, top + 28)
    btn.style.left = left + 'px'
    btn.style.top = top + 'px'
    btn.style.transform = 'rotate(' + (Math.random() * 14 - 7) + 'deg)'
  }

  function handleYes() {
    setAccepted(true)
    setShowSpeech(true)
    playChime()
    spawnHearts(90)
    showBurst()
  }

  return (
    <div className="page">
      <div className="bg-ornaments" aria-hidden="true"></div>
      <main className="card">
        <div className="emoji">💌</div>
        <h1>Will you be my Valentine?</h1>
        <p className="sub">I promise extra smiles, playlists and coffee dates.</p>

        <div className="buttons" ref={buttonsRef}>
          <button className="btn yes" onClick={handleYes} disabled={accepted}>
            Yes ❤️
          </button>

          <button
            ref={noRef}
            className="btn no"
            aria-label="No"
            onMouseEnter={avoidNo}
            onTouchStart={avoidNo}
            onFocus={avoidNo}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                avoidNo()
              }
            }}
            onClick={(e) => e.preventDefault()}
            type="button"
          >
            No 😅
          </button>
        </div>

        {showSpeech && (
          <div className="speech-wrap">
            {!doneSpeech ? (
              <TypeSpeech
                text={"Aww, you said YES! I can't wait to make today special with you. Let's celebrate together."}
                onDone={() => setDoneSpeech(true)}
              />
            ) : (
              <div className="speech done">You're the best — let's celebrate! 🎉</div>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
