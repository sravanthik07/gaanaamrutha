import { useRef, useState } from 'react'

// The twelve swara positions from Sa, with the Carnatic names that share each key.
const SWARAS = ['S', 'R1', 'R2 G1', 'R3 G2', 'G3', 'M1', 'M2', 'P', 'D1', 'D2 N1', 'D3 N2', 'N3']
const BLACK = [1, 3, 6, 8, 10]
const STHAYI = ['Mandra', 'Madhya', 'Tara']
const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']

export default function Practice() {
  const [sruti, setSruti] = useState(0) // semitones above C for Sa
  const audio = useRef<AudioContext | null>(null)

  function play(semitone: number) {
    const ctx = (audio.current ??= new AudioContext())
    void ctx.resume()
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.value = 261.63 * 2 ** ((sruti + semitone) / 12)
    gain.gain.setValueAtTime(0.0001, ctx.currentTime)
    gain.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + 0.02)
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.4)
    osc.connect(gain).connect(ctx.destination)
    osc.start()
    osc.stop(ctx.currentTime + 1.5)
  }

  return (
    <>
      <h1>Practice</h1>
      <p>Three octave keyboard. Tap a key to hear the swara.</p>
      <label>
        Sruti (Sa){' '}
        <select value={sruti} onChange={(e) => setSruti(Number(e.target.value))}>
          {NOTES.map((n, i) => <option key={n} value={i}>{n}</option>)}
        </select>
      </label>
      <div className="keyboard-scroll">
        <div className="keyboard">
          {STHAYI.map((name, o) => (
            <div className="octave" key={name}>
              <div className="keys">
                {SWARAS.map((s, i) => (
                  <button key={s} type="button" className={BLACK.includes(i) ? `black k${i}` : 'white'} aria-label={`${name} ${s}`} onClick={() => play((o - 1) * 12 + i)}>
                    {s}
                  </button>
                ))}
              </div>
              <p>{name} sthayi</p>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
