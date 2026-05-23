import { formatSeconds } from '../utils/formatTime';

function StatCard({ label, value }) {
  const isEmpty = value === null || value === undefined;
  const isDnf = value === 'DNF';

  return (
    <div className="card" style={{ padding: '14px 16px', flex: 1, minWidth: 0 }}>
      <div style={{
        fontSize: '10px',
        color: 'var(--text-muted)',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        marginBottom: '6px',
      }}>
        {label}
      </div>
      <div
        className="stat-value"
        style={{
          fontSize: '18px',
          color: isEmpty ? 'var(--text-muted)' : isDnf ? 'var(--red)' : 'var(--text-primary)',
          fontWeight: 700,
          letterSpacing: '0.05em',
        }}
      >
        {isEmpty ? '--' : isDnf ? 'DNF' : formatSeconds(value)}
      </div>
    </div>
  );
}

function StatGroup({ title, stats, accent }) {
  if (!stats) return null;
  return (
    <div style={{ marginBottom: '16px' }}>
      <div style={{
        fontSize: '11px',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        color: accent || 'var(--text-muted)',
        marginBottom: '8px',
        fontWeight: 600,
      }}>
        {title}
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <StatCard label="Ao5" value={stats.ao5} />
        <StatCard label="Ao12" value={stats.ao12} />
        <StatCard label="PB" value={stats.pb} />
      </div>
    </div>
  );
}

export default function StatsPanel({ stats, loading }) {
  if (loading) {
    return (
      <div style={{ padding: '20px', color: 'var(--text-muted)', fontSize: '13px', textAlign: 'center' }}>
        Loading stats...
      </div>
    );
  }

  // stats is res.data — check for the actual sub-objects
  const overall = stats?.overall;
  const today = stats?.today;
  const yesterday = stats?.yesterday;

  if (!overall && !today && !yesterday) {
    return (
      <div style={{ padding: '20px', color: 'var(--text-muted)', fontSize: '13px', textAlign: 'center' }}>
        No stats yet
      </div>
    );
  }

  return (
    <div style={{ padding: '16px' }}>
      <StatGroup title="Overall" stats={overall} accent="var(--accent)" />
      <StatGroup title="Today" stats={today} />
      <StatGroup title="Yesterday" stats={yesterday} />
    </div>
  );
}