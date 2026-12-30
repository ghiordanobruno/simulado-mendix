export function StatCard({ label, value, detail }: { label: string; value: string | number; detail?: string }) {
  return (
    <div className="card compact-card">
      <div className="stat-label">{label}</div>
      <div className="stat-value">{value}</div>
      {detail ? <div className="muted" style={{ marginTop: 8 }}>{detail}</div> : null}
    </div>
  );
}
