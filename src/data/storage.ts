import { emptyResume, type Resume } from '../domain/resume.ts'

const STORAGE_KEY = 'resume-builder:draft:v1'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value : ''
}

function parseResume(raw: unknown): Resume | null {
  if (!isRecord(raw) || !isRecord(raw.identity)) return null

  const identity = raw.identity
  const experience = Array.isArray(raw.experience) ? raw.experience : []
  const education = Array.isArray(raw.education) ? raw.education : []
  const skills = Array.isArray(raw.skills) ? raw.skills : []

  return {
    identity: {
      name: asString(identity.name),
      title: asString(identity.title),
      location: asString(identity.location),
      email: asString(identity.email),
      phone: asString(identity.phone),
    },
    summary: asString(raw.summary),
    experience: experience.filter(isRecord).map((job) => ({
      id: asString(job.id) || crypto.randomUUID(),
      company: asString(job.company),
      role: asString(job.role),
      start: asString(job.start),
      end: asString(job.end),
      bullets: Array.isArray(job.bullets)
        ? job.bullets.map((line) => asString(line))
        : [''],
    })),
    education: education.filter(isRecord).map((row) => ({
      id: asString(row.id) || crypto.randomUUID(),
      school: asString(row.school),
      credential: asString(row.credential),
      year: asString(row.year),
    })),
    skills: skills.map((skill) => asString(skill)).filter(Boolean),
  }
}

export type LoadResult = {
  resume: Resume
  warning: string | null
}

export function loadResume(): LoadResult {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return { resume: emptyResume(), warning: null }
    const parsed = parseResume(JSON.parse(stored) as unknown)
    if (!parsed) {
      return {
        resume: emptyResume(),
        warning: 'The saved draft was unreadable, so the sheet was cleared.',
      }
    }
    return { resume: parsed, warning: null }
  } catch {
    return {
      resume: emptyResume(),
      warning: 'The saved draft was unreadable, so the sheet was cleared.',
    }
  }
}

export function saveResume(resume: Resume): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(resume))
}

export function clearStoredResume(): void {
  localStorage.removeItem(STORAGE_KEY)
}
