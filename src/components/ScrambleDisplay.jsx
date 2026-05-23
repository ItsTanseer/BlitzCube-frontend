export default function ScrambleDisplay({ scramble, loading, onRefresh }) {
  return (
    <div style={{
      textAlign: 'center',
      padding: '20px 24px 16px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '12px',
    }}>
      <div
        className="font-mono-custom"
        style={{
          fontSize: 'clamp(14px, 2.5vw, 18px)',
          color: loading ? 'var(--text-muted)' : 'var(--text-secondary)',
          letterSpacing: '0.06em',
          lineHeight: 1.6,
          maxWidth: '700px',
          transition: 'opacity 0.2s',
          opacity: loading ? 0.4 : 1,
          wordBreak: 'break-word',
        }}
      >
        {scramble || 'Generating scramble...'}
      </div>

      <button
        onClick={onRefresh}
        disabled={loading}
        style={{
          background: 'transparent',
          border: '1px solid var(--border)',
          color: 'var(--text-muted)',
          padding: '5px 14px',
          borderRadius: '6px',
          fontSize: '12px',
          cursor: loading ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          transition: 'all 0.2s',
          fontFamily: 'DM Sans, sans-serif',
          letterSpacing: '0.05em',
        }}
        onMouseEnter={e => {
          if (!loading) {
            e.currentTarget.style.borderColor = 'var(--border-accent)';
            e.currentTarget.style.color = 'var(--text-secondary)';
          }
        }}
        onMouseLeave={e => {
          e.currentTarget.style.borderColor = 'var(--border)';
          e.currentTarget.style.color = 'var(--text-muted)';
        }}
      >
        <span style={{ fontSize: '14px' }}>↻</span>
        New scramble
      </button>
    </div>
  );
}
