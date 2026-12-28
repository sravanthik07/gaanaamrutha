import { useState } from 'react'
import { SYLLABUS } from '../curriculum'
import { recordings } from '../store'

export default function Resources() {
  const [, redraw] = useState(0)
  function choose(key: string, file?: File) {
    if (!file) return
    if (recordings[key]) URL.revokeObjectURL(recordings[key].url)
    recordings[key] = { name: file.name, url: URL.createObjectURL(file) }
    redraw((n) => n + 1)
  }

  return (
    <>
      <h1>Resources</h1>
      <p>Reference recordings for each composition. Files stay on this device until uploads are connected. <a href="#/practice">Open the keyboard</a></p>
      {SYLLABUS.map((s) => (
        <section key={s.name}>
          <h2>{s.name}</h2>
          {s.sections.map((sec) => (
            <details key={sec.title}>
              <summary>{sec.title}</summary>
              <ul className="list">
                {sec.items.map(([name]) => {
                  const key = `${s.name}/${sec.title}/${name}`
                  const rec = recordings[key]
                  return (
                    <li key={key}>
                      <span>{name}<small>{rec ? rec.name : 'No recording added'}</small></span>
                      <span className="actions">
                        {rec && <audio controls src={rec.url} />}
                        <label className="file">{rec ? 'Replace' : 'Add audio'}<input type="file" accept="audio/*" onChange={(e) => choose(key, e.target.files?.[0])} /></label>
                      </span>
                    </li>
                  )
                })}
              </ul>
            </details>
          ))}
        </section>
      ))}
    </>
  )
}
