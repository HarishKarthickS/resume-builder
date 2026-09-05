type Props = {
  summary: string
  onChange: (summary: string) => void
}

export function SummaryEditor({ summary, onChange }: Props) {
  return (
    <fieldset className="panel">
      <legend>Summary</legend>
      <p className="hint">A short professional overview.</p>
      <label>
        About
        <textarea
          rows={5}
          value={summary}
          onChange={(event) => onChange(event.target.value)}
          placeholder="What you do, and for whom."
        />
      </label>
    </fieldset>
  )
}
