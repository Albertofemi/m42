import { useRegistrations } from "../hooks/useRegistrations.js";

export default function RegistrationList() {
  const { data, isPending, isError, error, refetch, isFetching } = useRegistrations();
  const skipped = data?.invalid ?? [];

  return (
    <section aria-busy={isFetching}>
      <h2>Registered players</h2>
      {isPending && <p role="status">Loading players…</p>}
      {isError && (
        <div className="banner error" role="alert">
          <p>Couldn't load players: {error.message}</p>
          <button onClick={() => refetch()}>Try again</button>
        </div>
      )}
      {data?.valid.length === 0 && <p>No players yet. Register the first one.</p>}
      {skipped.length > 0 && (
        <div className="banner error" role="status">
          <p>{skipped.length} corrupt record(s) from the API were hidden.</p>
          <details>
            <summary>See what's wrong</summary>
            {skipped.map((s, i) => (
              <pre key={s.id ?? i}>{`Record ${s.id}\n${s.report}`}</pre>
            ))}
          </details>
        </div>
      )}
      <ul className="cards">
        {data?.valid.map((r) => (
          <li key={r.id}>
            <strong>{r.playerName}</strong>
            <span className="tag">{r.division}</span>
            <small>{r.email}</small>
          </li>
        ))}
      </ul>
    </section>
  );
}
