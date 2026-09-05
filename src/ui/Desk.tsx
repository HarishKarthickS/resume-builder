import { useEffect, useMemo, useRef, useState } from 'react'
import { SEED_RESUME } from '../data/seed.ts'
import { clearStoredResume, loadResume, saveResume } from '../data/storage.ts'
import { cloneResume, emptyResume, type Resume } from '../domain/resume.ts'
import { canExportPdf, validateResume } from '../domain/validate.ts'
import { ErrorBanner } from './chrome/ErrorBanner.tsx'
import { EducationEditor } from './editors/EducationEditor.tsx'
import { ExperienceEditor } from './editors/ExperienceEditor.tsx'
import { IdentityEditor } from './editors/IdentityEditor.tsx'
import { SkillsEditor } from './editors/SkillsEditor.tsx'
import { SummaryEditor } from './editors/SummaryEditor.tsx'
import { A4Sheet } from './preview/A4Sheet.tsx'

export function Desk() {
  const [snapshot] = useState(loadResume)
  const [resume, setResume] = useState<Resume>(snapshot.resume)
  const [exportError, setExportError] = useState<string | null>(snapshot.warning)
  const [exportBusy, setExportBusy] = useState(false)
  const pageRef = useRef<HTMLElement>(null)

  useEffect(() => {
    saveResume(resume)
  }, [resume])

  useEffect(() => {
    if (new URLSearchParams(window.location.search).get('sample') === '1') {
      setResume(cloneResume(SEED_RESUME))
    }
  }, [])

  const liveIssues = useMemo(() => validateResume(resume), [resume])
  const issueMap = useMemo(() => {
    return Object.fromEntries(liveIssues.map((issue) => [issue.path, issue.message]))
  }, [liveIssues])

  async function onExport() {
    setExportError(null)
    const blockers = canExportPdf(resume)
    if (blockers.length > 0) {
      setExportError(blockers.map((issue) => issue.message).join(' '))
      return
    }
    const page = pageRef.current
    if (!page) {
      setExportError('The plot is not on the bed yet. Wait a beat and try again.')
      return
    }
    setExportBusy(true)
    try {
      const { exportResumePdf } = await import('./export/pdf.ts')
      await exportResumePdf(page, resume)
    } catch {
      setExportError('The plotter jammed. Try again, or use your browser print dialog on this sheet.')
    } finally {
      setExportBusy(false)
    }
  }

  function loadSample() {
    setExportError(null)
    setResume(cloneResume(SEED_RESUME))
  }

  function startBlank() {
    setExportError(null)
    clearStoredResume()
    setResume(emptyResume())
  }

  return (
    <div className="builder">
      <header className="topbar">
        <p className="brand">Resume</p>
        <div className="toolbar">
          <button type="button" className="solid" onClick={onExport} disabled={exportBusy}>
            {exportBusy ? 'Plotting A4…' : 'Plot A4 PDF'}
          </button>
          <button type="button" className="ghost" onClick={loadSample}>
            Load Jonah Hale
          </button>
          <button type="button" className="ghost" onClick={startBlank}>
            New sheet
          </button>
        </div>
      </header>

      <div className="workspace">
        <form className="sections" onSubmit={(event) => event.preventDefault()}>
          <header className="mast">
            <p className="mast-kicker">DWG 01 · resume-builder · A4</p>
            <h1>Drafting rail / live plot</h1>
            <p className="mast-aside">
              Sidebar is the revision table. Right side is the plotter bed. Coordinates you type plot 1:1.
            </p>
          </header>

          {exportError ? <ErrorBanner message={exportError} /> : null}

          <IdentityEditor
            identity={resume.identity}
            emailIssue={issueMap['identity.email']}
            onChange={(identity) => setResume({ ...resume, identity })}
          />
          <SummaryEditor
            summary={resume.summary}
            onChange={(summary) => setResume({ ...resume, summary })}
          />
          <ExperienceEditor
            jobs={resume.experience}
            issues={issueMap}
            onChange={(experience) => setResume({ ...resume, experience })}
          />
          <EducationEditor
            schools={resume.education}
            issues={issueMap}
            onChange={(education) => setResume({ ...resume, education })}
          />
          <SkillsEditor
            skills={resume.skills}
            onChange={(skills) => setResume({ ...resume, skills })}
          />
        </form>

        <aside className="canvas">
          <p className="canvas-label">Plotter output · A4 · 210 × 297 mm</p>
          <div className="page-frame">
            <A4Sheet resume={resume} pageRef={pageRef} />
          </div>
        </aside>
      </div>
    </div>
  )
}
