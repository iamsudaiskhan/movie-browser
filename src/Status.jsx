export default function Status({ error }) {
  return error ? <p role="alert" className="status">{error}</p> : <p className="status">Loading…</p>;
}
