import type { Identity } from '../../domain/resume.ts'

type Props = {
  identity: Identity
  emailIssue?: string
  onChange: (identity: Identity) => void
}

export function IdentityEditor({ identity, emailIssue, onChange }: Props) {
  function patch(partial: Partial<Identity>) {
    onChange({ ...identity, ...partial })
  }

  return (
    <fieldset className="panel">
      <legend>Letterhead</legend>
      <p className="hint">This is the top of the page. Write it the way you would on stationery.</p>
      <label>
        Name
        <input
          value={identity.name}
          onChange={(event) => patch({ name: event.target.value })}
          placeholder="Jonah Hale"
          autoComplete="name"
        />
      </label>
      <label>
        Line under the name
        <input
          value={identity.title}
          onChange={(event) => patch({ title: event.target.value })}
          placeholder="Kitchen designer & millworker"
        />
      </label>
      <div className="row">
        <label>
          City
          <input
            value={identity.location}
            onChange={(event) => patch({ location: event.target.value })}
            placeholder="Portland, Oregon"
          />
        </label>
        <label>
          Phone
          <input
            value={identity.phone}
            onChange={(event) => patch({ phone: event.target.value })}
            placeholder="503-555-0142"
          />
        </label>
      </div>
      <label>
        Email
        <input
          value={identity.email}
          onChange={(event) => patch({ email: event.target.value })}
          placeholder="you@studio.example"
          inputMode="email"
          aria-invalid={Boolean(emailIssue)}
        />
      </label>
      {emailIssue ? <p className="field-error">{emailIssue}</p> : null}
    </fieldset>
  )
}
