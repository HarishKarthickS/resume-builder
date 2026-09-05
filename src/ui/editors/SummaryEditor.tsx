type Props = {
  summary: string
  onChange: (summary: string) => void
}

export function SummaryEditor({ summary, onChange }: Props) {
  return (
    <fieldset className="panel">
      <legend>Scope note</legend>
      <p className="hint">Three or four sentences. Field notes, not a slogan.</p>
      <label>
        Summary
        <textarea
          rows={5}
          value={summary}
          onChange={(event) => onChange(event.target.value)}
          placeholder="What you actually do, and for whom."
        />
      </label>
    </fieldset>
  )
}
