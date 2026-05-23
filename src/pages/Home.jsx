import { useState, useEffect, useCallback, useRef } from 'react';
import api from '../services/api';
import { useTimer, TIMER_STATES } from '../hooks/useTimer';
import { useScramble } from '../hooks/useScramble';
import { formatSeconds } from '../utils/formatTime';
import Navbar from '../components/Navbar';
import TimerDisplay from '../components/TimerDisplay';
import ScrambleDisplay from '../components/ScrambleDisplay';
import SolveList from '../components/SolveList';
import StatsPanel from '../components/StatsPanel';
import WeeklyGraph from '../components/WeeklyGraph';
import toast from 'react-hot-toast';

export default function Home() {
  const [solves, setSolves] = useState([]);
  const [stats, setStats] = useState(null);
  const [weeklyData, setWeeklyData] = useState([]);
  const [solvesLoading, setSolvesLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [graphLoading, setGraphLoading] = useState(true);
  const [dnfLoading, setDnfLoading] = useState(false);
  // Tracks the solve we just recorded so DNF can act on it
  const lastSolveRef = useRef(null);
  const { scramble, loading: scrambleLoading, refreshScramble } = useScramble();
  const scrambleRef = useRef(scramble);

  useEffect(() => { scrambleRef.current = scramble; }, [scramble]);

  const fetchSolves = useCallback(async () => {
    try {
      const res = await api.get('/solves');
      setSolves(res.data.data || []);
    } catch {
      toast.error('Failed to load solves');
    } finally {
      setSolvesLoading(false);
    }
  }, []);

  const fetchStats = useCallback(async () => {
  try {
    const res = await api.get('/stats/stats');
    setStats(res.data);
  } catch {
    // silently fail stats
  } finally {
    setStatsLoading(false);
  }
}, []);

const fetchWeekly = useCallback(async () => {
  try {
    const res = await api.get('/stats/stats/weekly');
    setWeeklyData(res.data.data || []);
  } catch {
    // silently fail
  } finally {
    setGraphLoading(false);
  }
}, []);

  useEffect(() => {
    fetchSolves();
    fetchStats();
    fetchWeekly();
  }, [fetchSolves, fetchStats, fetchWeekly]);

  const handleSolveStop = useCallback(async (elapsedMs) => {
    const timeInSeconds = parseFloat((elapsedMs / 1000).toFixed(2));
    const currentScramble = scrambleRef.current;
    lastSolveRef.current = null; // clear while saving

    try {
      const res = await api.post('/addtime', {
        time: timeInSeconds,
        scramble: currentScramble,
        dnf: false,
        date: new Date().toISOString().split('T')[0],
      });

      // Store reference so DNF button can act on this solve
      lastSolveRef.current = {
        _id: res.data.data._id,
        time: timeInSeconds,
        scramble: currentScramble,
      };

      await Promise.all([fetchSolves(), fetchStats(), fetchWeekly()]);
      refreshScramble();
      toast.success(`${formatSeconds(timeInSeconds)} saved!`);
    } catch {
      toast.error('Failed to save solve');
    }
  }, [fetchSolves, fetchStats, fetchWeekly, refreshScramble]);

  // Mark the just-recorded solve as DNF:
  // delete it and re-save with dnf: true
  const handleMarkDnf = useCallback(async () => {
    const last = lastSolveRef.current;
    if (!last) return;
    setDnfLoading(true);
    try {
      await api.delete(`/solves/${last._id}`);
      const res = await api.post('/addtime', {
        time: last.time,
        scramble: last.scramble,
        dnf: true,
        date: new Date().toISOString().split('T')[0],
      });
      lastSolveRef.current = null; // consumed — can't DNF twice
      await Promise.all([fetchSolves(), fetchStats(), fetchWeekly()]);
      toast('Solve marked as DNF', { icon: '⚠️' });
    } catch {
      toast.error('Failed to mark DNF');
    } finally {
      setDnfLoading(false);
    }
  }, [fetchSolves, fetchStats, fetchWeekly]);

  const handleDeleteSolve = useCallback((id) => {
    // If the user manually deletes the last solve, clear the DNF ref too
    if (lastSolveRef.current?._id === id) lastSolveRef.current = null;
    setSolves(prev => prev.filter(s => s._id !== id));
    fetchStats();
    fetchWeekly();
  }, [fetchStats, fetchWeekly]);

  const { state, elapsed, reset } = useTimer(handleSolveStop);

  const isRunning = state === TIMER_STATES.RUNNING;
  const isStopped = state === TIMER_STATES.STOPPED;

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)', display: 'flex', flexDirection: 'column' }}>
      <Navbar />

      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
        background: 'radial-gradient(ellipse at 50% 40%, rgba(124, 106, 240, 0.04) 0%, transparent 60%)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', zIndex: 1 }}>
        {/* Scramble */}
        <div style={{ opacity: isRunning ? 0 : 1, transition: 'opacity 0.2s' }}>
          <ScrambleDisplay
            scramble={scramble}
            loading={scrambleLoading}
            onRefresh={refreshScramble}
          />
        </div>

        {/* Timer area */}
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '20px',
          minHeight: '280px',
        }}>
          <TimerDisplay state={state} elapsed={elapsed} />

          {/* Action buttons — only shown when stopped */}
          <div style={{
            marginTop: '32px',
            display: 'flex',
            gap: '10px',
            opacity: isRunning ? 0 : 1,
            transition: 'opacity 0.2s',
          }}>
            {/* DNF button: only active right after a solve is recorded */}
            {isStopped && (
              <button
                onClick={handleMarkDnf}
                disabled={dnfLoading || !lastSolveRef.current}
                title={lastSolveRef.current ? 'Mark this solve as DNF' : 'No solve to mark'}
                style={{
                  background: 'transparent',
                  border: `1px solid ${lastSolveRef.current ? 'var(--red)' : 'var(--border)'}`,
                  color: lastSolveRef.current ? 'var(--red)' : 'var(--text-muted)',
                  padding: '7px 18px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: (dnfLoading || !lastSolveRef.current) ? 'not-allowed' : 'pointer',
                  transition: 'all 0.2s',
                  letterSpacing: '0.08em',
                  fontWeight: 600,
                  fontFamily: 'DM Sans, sans-serif',
                  opacity: lastSolveRef.current ? 1 : 0.4,
                }}
              >
                {dnfLoading ? 'Saving...' : '+DNF'}
              </button>
            )}

            {isStopped && (
              <button
                onClick={reset}
                style={{
                  background: 'transparent',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                  padding: '7px 18px',
                  borderRadius: '6px',
                  fontSize: '12px',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  fontFamily: 'DM Sans, sans-serif',
                }}
              >
                Reset
              </button>
            )}
          </div>

          {/* Keyboard hint */}
          <div style={{
            marginTop: '16px',
            fontSize: '11px',
            color: 'var(--text-muted)',
            letterSpacing: '0.05em',
            opacity: isRunning ? 0 : 0.6,
            transition: 'opacity 0.2s',
          }}>
            <kbd style={{
              background: 'var(--bg-card)',
              border: '1px solid var(--border)',
              borderRadius: '3px',
              padding: '2px 8px',
              fontSize: '10px',
              fontFamily: 'Syne Mono, monospace',
            }}>SPACE</kbd>
            {' '}to start / stop
          </div>
        </div>

        {/* Bottom panels */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '0',
          borderTop: '1px solid var(--border)',
          opacity: isRunning ? 0.3 : 1,
          transition: 'opacity 0.3s',
        }}>
          {/* Solves */}
          <div style={{ borderRight: '1px solid var(--border)', maxHeight: '340px', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '12px 14px 8px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Solves</span>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{solves.length}</span>
            </div>
            <div style={{ overflowY: 'auto', flex: 1 }}>
              <SolveList solves={solves} onDelete={handleDeleteSolve} loading={solvesLoading} />
            </div>
          </div>

          {/* Stats */}
          <div style={{ borderRight: '1px solid var(--border)' }}>
            <div style={{ padding: '12px 14px 8px', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Stats</span>
            </div>
            <StatsPanel stats={stats} loading={statsLoading} />
          </div>

          {/* Graph */}
          <div>
            <div style={{ padding: '12px 14px 8px', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: 600 }}>Weekly</span>
              <div style={{ display: 'flex', gap: '12px', marginLeft: 'auto' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <div style={{ width: '12px', height: '2px', background: 'var(--accent)', borderRadius: '1px' }} />
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>Ao5</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <div style={{ width: '12px', height: '2px', background: 'var(--green)', borderRadius: '1px' }} />
                  <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>PB</span>
                </div>
              </div>
            </div>
            <div style={{ padding: '12px' }}>
              <WeeklyGraph data={weeklyData} loading={graphLoading} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 