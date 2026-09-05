import { newId } from '../../domain/ids.ts'
import type { ExperienceItem } from '../../domain/resume.ts'

type Props = {
  jobs: ExperienceItem[]
  issues: Record<string, string>
  onChange: (jobs: ExperienceItem[]) => void
}

function blankJob(): ExperienceItem {
  return {
    id: newId('job'),
    company: '',
    role: '',
    start: '',
    end: '',
    bullets: [''],
  }
}

export function ExperienceEditor({ jobs, issues, onChange }: Props) {
  function update(id: string, partial: Partial<ExperienceItem>) {
    onChange(jobs.map((job) => (job.id === id ? { ...job, ...partial } : job)))
  }

  function updateBullet(id: string, index: number, value: string) {
    onChange(
      jobs.map((job) => {
        if (job.id !== id) return job
        const bullets = [...job.bullets]
        bullets[index] = value
        return { ...job, bullets }
      }),
    )
  }

  return (
    <fieldset className="panel">
      <legend>Experience</legend>
      <p className="hint">Newest first. Role, company, dates, and a few bullets.</p>
      {jobs.length === 0 ? (
        <p className="empty-inline">No jobs yet. Add a role to get started.</p>
      ) : null}
      {jobs.map((job, index) => (
        <article className="card" key={job.id}>
          <header className="card-head">
            <span className="index">Role {index + 1}</span>
            <button type="button" className="ghost" onClick={() => onChange(jobs.filter((row) => row.id !== job.id))}>
              Remove
            </button>
          </header>
          <label>
            Company
            <input
              value={job.company}
              onChange={(event) => update(job.id, { company: event.target.value })}
              placeholder="Hale & Grain Studio"
              aria-invalid={Boolean(issues[`experience.${index}.company`])}
            />
          </label>
          {issues[`experience.${index}.company`] ? (
            <p className="field-error">{issues[`experience.${index}.company`]}</p>
          ) : null}
          <label>
            Role
            <input
              value={job.role}
              onChange={(event) => update(job.id, { role: event.target.value })}
              placeholder="Principal designer"
            />
          </label>
          <div className="row">
            <label>
              From
              <input
                value={job.start}
                onChange={(event) => update(job.id, { start: event.target.value })}
                placeholder="2021"
              />
            </label>
            <label>
              Until
              <input
                value={job.end}
                onChange={(event) => update(job.id, { end: event.target.value })}
                placeholder="Present"
              />
            </label>
          </div>
          {job.bullets.map((line, bulletIndex) => (
            <label key={`${job.id}-b-${bulletIndex}`}>
              {bulletIndex === 0 ? 'Highlights' : `Highlight ${bulletIndex + 1}`}
              <input
                value={line}
                onChange={(event) => updateBullet(job.id, bulletIndex, event.target.value)}
                placeholder="What you shipped, built, or fixed."
              />
            </label>
          ))}
          <button
            type="button"
            className="ghost"
            onClick={() => update(job.id, { bullets: [...job.bullets, ''] })}
          >
            Add a highlight
          </button>
        </article>
      ))}
      <button type="button" className="solid" onClick={() => onChange([...jobs, blankJob()])}>
        Add a role
      </button>
    </fieldset>
  )
}
