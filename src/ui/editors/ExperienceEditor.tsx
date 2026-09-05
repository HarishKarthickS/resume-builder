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
      <legend>Work schedule</legend>
      <p className="hint">Newest first. One posting, a few dimensions — not a diary.</p>
      {jobs.length === 0 ? (
        <p className="empty-inline">No postings yet. Add a layer when you have a site to show.</p>
      ) : null}
      {jobs.map((job, index) => (
        <article className="card" key={job.id}>
          <header className="card-head">
            <span className="index">Layer {String(index + 1).padStart(2, '0')}</span>
            <button type="button" className="ghost" onClick={() => onChange(jobs.filter((row) => row.id !== job.id))}>
              Remove
            </button>
          </header>
          <label>
            Firm / site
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
              {bulletIndex === 0 ? 'Callouts' : `Callout ${bulletIndex + 1}`}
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
            Add a callout
          </button>
        </article>
      ))}
      <button type="button" className="solid" onClick={() => onChange([...jobs, blankJob()])}>
        Add a posting
      </button>
    </fieldset>
  )
}
