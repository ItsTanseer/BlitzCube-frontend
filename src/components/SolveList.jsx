import { useState } from 'react';
import api from '../services/api';
import { formatSeconds } from '../utils/formatTime';
import toast from 'react-hot-toast';

function SolveItem({ solve, onDelete, index }) {
  const [deleting, setDeleting] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await api.delete(`/solves/${solve._id}`);
      onDelete(solve._id);
      toast.success('Solve deleted');
    } catch {
      toast.error('Failed to delete');
      setDeleting(false);
    }
  };

  return (
    <div
      className="animate-slide-in"
      style={{
        padding: '10px 14px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        transition: 'background 0.15s',
        cursor: 'pointer',
        animationDelay: `${Math.min(index * 0.03, 0.3)}s`,
        animationFillMode: 'both',
      }}
      onMouseEnter={e => e.currentTarget.style.background = 'var(--bg-card-hover)'}
      onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
    >
      {/* Index */}
      <span style={{ fontSize: '11px', color: 'var(--text-muted)', width: '24px', flexShrink: 0, textAlign: 'right' }}>
        {index + 1}
      </span>

      {/* Time */}
      <span
        className="font-timer"
        style={{
          fontSize: '14px',
          color: solve.dnf ? 'var(--red)' : 'var(--text-primary)',
          width: '70px',
          flexShrink: 0,
        }}
      >
        {solve.dnf ? 'DNF' : formatSeconds(solve.time)}
      </span>

      {/* DNF badge */}
      {solve.dnf && (
        <span style={{
          background: 'var(--red-dim)',
          color: 'var(--red)',
          fontSize: '10px',
          padding: '1px 6px',
          borderRadius: '4px',
          fontWeight: 600,
          letterSpacing: '0.05em',
          flexShrink: 0,
        }}>
          DNF
        </span>
      )}

      {/* Scramble - truncated */}
      <span
        className="font-mono-custom"
        style={{
          fontSize: '11px',
          color: 'var(--text-muted)',
          flex: 1,
          overflow: 'hidden',
          textOverflow: 'ellipsis',
          whiteSpace: 'nowrap',
        }}
        title={solve.scramble}
      >
        {solve.scramble}
      </span>

      {/* Delete btn */}
      <button
        onClick={handleDelete}
        disabled={deleting}
        style={{
          background: 'transparent',
          border: 'none',
          color: 'var(--text-muted)',
          cursor: deleting ? 'not-allowed' : 'pointer',
          fontSize: '15px',
          padding: '2px 6px',
          borderRadius: '4px',
          transition: 'color 0.15s',
          flexShrink: 0,
          lineHeight: 1,
        }}
        onMouseEnter={e => e.target.style.color = 'var(--red)'}
        onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
        title="Delete solve"
      >
        ×
      </button>
    </div>
  );
}

export default function SolveList({ solves, onDelete, loading }) {
  if (loading) {
    return (
      <div style={{ padding: '40px 0', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
        Loading solves...
      </div>
    );
  }

  if (!solves.length) {
    return (
      <div style={{ padding: '48px 16px', textAlign: 'center' }}>
        <div style={{ color: 'var(--text-muted)', fontSize: '13px' }}>
          No solves yet. Hold SPACE to start timing!
        </div>
      </div>
    );
  }

  // Show newest first
  const sorted = [...solves].reverse();

  return (
    <div>
      {sorted.map((solve, i) => (
        <SolveItem key={solve._id} solve={solve} onDelete={onDelete} index={i} />
      ))}
    </div>
  );
}
