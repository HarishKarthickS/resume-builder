export type Identity = {
  name: string
  title: string
  location: string
  email: string
  phone: string
}

export type ExperienceItem = {
  id: string
  company: string
  role: string
  start: string
  end: string
  bullets: string[]
}

export type EducationItem = {
  id: string
  school: string
  credential: string
  year: string
}

export type Resume = {
  identity: Identity
  summary: string
  experience: ExperienceItem[]
  education: EducationItem[]
  skills: string[]
}

export function emptyIdentity(): Identity {
  return {
    name: '',
    title: '',
    location: '',
    email: '',
    phone: '',
  }
}

export function emptyResume(): Resume {
  return {
    identity: emptyIdentity(),
    summary: '',
    experience: [],
    education: [],
    skills: [],
  }
}

export function isBlankResume(resume: Resume): boolean {
  const { identity, summary, experience, education, skills } = resume
  return (
    !identity.name.trim() &&
    !identity.title.trim() &&
    !identity.location.trim() &&
    !identity.email.trim() &&
    !identity.phone.trim() &&
    !summary.trim() &&
    experience.length === 0 &&
    education.length === 0 &&
    skills.length === 0
  )
}

export function cloneResume(resume: Resume): Resume {
  return structuredClone(resume)
}

export function fileStem(name: string): string {
  const cleaned = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return cleaned || 'resume'
}
