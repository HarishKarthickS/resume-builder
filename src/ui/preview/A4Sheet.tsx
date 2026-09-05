import type { RefObject } from 'react'
import { isBlankResume, type Resume } from '../../domain/resume.ts'

type Props = {
  resume: Resume
  pageRef: RefObject<HTMLElement | null>
}

function contactLine(resume: Resume): string {
  return [resume.identity.location, resume.identity.email, resume.identity.phone]
    .map((part) => part.trim())
    .filter(Boolean)
    .join('  ·  ')
}

export function A4Sheet({ resume, pageRef }: Props) {
  const { identity, summary, experience, education, skills } = resume
  const blank = isBlankResume(resume)
  const named = identity.name.trim()

  return (
    <article className="sheet" ref={pageRef} aria-label="A4 resume preview">
      <div className="sheet-rule" />
      {blank ? (
        <div className="sheet-empty">
          <p className="sheet-empty-kicker">Blank stock</p>
          <p>No name yet. The letterhead is waiting.</p>
          <p className="sheet-empty-note">
            Fill the blotter on the left, or load the Jonah Hale sample to see a finished page.
          </p>
        </div>
      ) : (
        <>
          <header className="letterhead">
            <p className="brand-mark">Personal sheet</p>
            <h1>{named || 'Unnamed'}</h1>
            {identity.title.trim() ? <p className="role">{identity.title}</p> : null}
            {contactLine(resume) ? <p className="contact">{contactLine(resume)}</p> : null}
          </header>

          {summary.trim() ? (
            <section>
              <h2>Note</h2>
              <p className="prose">{summary}</p>
            </section>
          ) : null}

          {experience.some((job) => job.company.trim() || job.role.trim()) ? (
            <section>
              <h2>Work</h2>
              {experience.map((job) =>
                job.company.trim() || job.role.trim() ? (
                  <div className="job" key={job.id}>
                    <div className="job-top">
                      <strong>{job.role.trim() || 'Role untitled'}</strong>
                      <span>
                        {[job.start.trim(), job.end.trim()].filter(Boolean).join(' – ')}
                      </span>
                    </div>
                    <p className="employer">{job.company.trim() || 'Workplace untitled'}</p>
                    <ul>
                      {job.bullets
                        .map((line) => line.trim())
                        .filter(Boolean)
                        .map((line) => (
                          <li key={line}>{line}</li>
                        ))}
                    </ul>
                  </div>
                ) : null,
              )}
            </section>
          ) : null}

          {education.some((row) => row.school.trim()) ? (
            <section>
              <h2>School</h2>
              {education.map((row) =>
                row.school.trim() ? (
                  <div className="edu" key={row.id}>
                    <strong>{row.school}</strong>
                    <span>
                      {[row.credential.trim(), row.year.trim()].filter(Boolean).join(', ')}
                    </span>
                  </div>
                ) : null,
              )}
            </section>
          ) : null}

          {skills.length > 0 ? (
            <section>
              <h2>Tools</h2>
              <p className="tools">{skills.join('  ·  ')}</p>
            </section>
          ) : (
            !blank && (
              <p className="sheet-soft">No tools listed. The margin on the right stays quiet.</p>
            )
          )}
        </>
      )}
    </article>
  )
}
