export function newId(prefix: string): string {
  const entropy = crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`
  return `${prefix}-${entropy}`
}
