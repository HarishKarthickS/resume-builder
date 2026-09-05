import { newId } from '../../domain/ids.ts'
import type { EducationItem } from '../../domain/resume.ts'

type Props = {
  schools: EducationItem[]
  issues: Record<string, string>
  onChange: (schools: EducationItem[]) => void
}

function blankSchool(): EducationItem {
  return { id: newId('edu'), school: '', credential: '', year: '' }
}

export function EducationEditor({ schools, issues, onChange }: Props) {
  function update(id: string, partial: Partial<EducationItem>) {
    onChange(schools.map((row) => (row.id === id ? { ...row, ...partial } : row)))
  }

  return (
    <fieldset className="panel">
      <legend>Training</legend>
      <p className="hint">Skip the GPA. Keep the campus and the year.</p>
      {schools.length === 0 ? (
        <p className="empty-inline">No campuses listed. Fine if the work schedule speaks first.</p>
      ) : null}
      {schools.map((row, index) => (
        <article className="card" key={row.id}>
          <header className="card-head">
            <span className="index">REV {String(index + 1).padStart(2, '0')}</span>
            <button
              type="button"
              className="ghost"
              onClick={() => onChange(schools.filter((item) => item.id !== row.id))}
            >
              Remove
            </button>
          </header>
          <label>
            School
            <input
              value={row.school}
              onChange={(event) => update(row.id, { school: event.target.value })}
              placeholder="Oregon College of Art and Craft"
              aria-invalid={Boolean(issues[`education.${index}.school`])}
            />
          </label>
          {issues[`education.${index}.school`] ? (
            <p className="field-error">{issues[`education.${index}.school`]}</p>
          ) : null}
          <div className="row">
            <label>
              Credential
              <input
                value={row.credential}
                onChange={(event) => update(row.id, { credential: event.target.value })}
                placeholder="BFA, Furniture"
              />
            </label>
            <label>
              Year
              <input
                value={row.year}
                onChange={(event) => update(row.id, { year: event.target.value })}
                placeholder="2013"
              />
            </label>
          </div>
        </article>
      ))}
      <button type="button" className="solid" onClick={() => onChange([...schools, blankSchool()])}>
        Add a campus
      </button>
    </fieldset>
  )
}
