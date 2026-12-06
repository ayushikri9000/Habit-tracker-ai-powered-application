export default function Loader({ label = 'Loading…' }) {
  return (
    <div className="text-center py-5" role="status">
      <div className="spinner-border spinner-green" aria-hidden="true" />
      <div className="text-muted mt-3">{label}</div>
    </div>
  );
}
