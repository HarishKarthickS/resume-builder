import { useState } from 'react'

type Props = {
  skills: string[]
  onChange: (skills: string[]) => void
}

export function SkillsEditor({ skills, onChange }: Props) {
  const [draft, setDraft] = useState('')

  function addSkill() {
    const next = draft.trim()
    if (!next) return
    if (skills.some((skill) => skill.toLowerCase() === next.toLowerCase())) {
      setDraft('')
      return
    }
    onChange([...skills, next])
    setDraft('')
  }

  return (
    <fieldset className="panel">
      <legend>Tools &amp; materials</legend>
      <p className="hint">Short nouns. Things a hiring manager can picture.</p>
      {skills.length === 0 ? (
        <p className="empty-inline">The margin is empty. Add one skill at a time.</p>
      ) : (
        <ul className="chips">
          {skills.map((skill) => (
            <li key={skill}>
              <span>{skill}</span>
              <button
                type="button"
                className="chip-x"
                aria-label={`Remove ${skill}`}
                onClick={() => onChange(skills.filter((item) => item !== skill))}
              >
                ×
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="row">
        <label className="grow">
          Add a skill
          <input
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault()
                addSkill()
              }
            }}
            placeholder="White oak"
          />
        </label>
        <button type="button" className="solid attach" onClick={addSkill}>
          Add
        </button>
      </div>
    </fieldset>
  )
}
