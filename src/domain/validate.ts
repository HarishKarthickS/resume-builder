import type { Resume } from './resume.ts'

export type FieldIssue = {
  path: string
  message: string
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateResume(resume: Resume): FieldIssue[] {
  const issues: FieldIssue[] = []
  const email = resume.identity.email.trim()

  if (email && !EMAIL_PATTERN.test(email)) {
    issues.push({
      path: 'identity.email',
      message: 'That email does not look deliverable. Check the spelling.',
    })
  }

  resume.experience.forEach((job, index) => {
    const hasAny =
      job.company.trim() ||
      job.role.trim() ||
      job.start.trim() ||
      job.end.trim() ||
      job.bullets.some((line) => line.trim())
    if (hasAny && !job.company.trim()) {
      issues.push({
        path: `experience.${index}.company`,
        message: `Role ${index + 1} needs a workplace name.`,
      })
    }
  })

  resume.education.forEach((row, index) => {
    const hasAny = row.school.trim() || row.credential.trim() || row.year.trim()
    if (hasAny && !row.school.trim()) {
      issues.push({
        path: `education.${index}.school`,
        message: `School ${index + 1} is missing a name.`,
      })
    }
  })

  return issues
}

export function canExportPdf(resume: Resume): FieldIssue[] {
  const issues = validateResume(resume)
  if (!resume.identity.name.trim()) {
    issues.unshift({
      path: 'identity.name',
      message: 'Put a name on the letterhead before printing.',
    })
  }
  return issues
}
