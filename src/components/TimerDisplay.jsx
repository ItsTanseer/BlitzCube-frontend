import { formatTime } from '../utils/formatTime';
import { TIMER_STATES } from '../hooks/useTimer';

const stateColors = {
  [TIMER_STATES.IDLE]: 'var(--text-primary)',
  [TIMER_STATES.HOLDING]: 'var(--red)',
  [TIMER_STATES.READY]: 'var(--green)',
  [TIMER_STATES.RUNNING]: 'var(--text-primary)',
  [TIMER_STATES.STOPPED]: 'var(--accent)',
};

const stateGlowClass = {
  [TIMER_STATES.IDLE]: 'timer-glow-white',
  [TIMER_STATES.HOLDING]: '',
  [TIMER_STATES.READY]: 'timer-glow-green',
  [TIMER_STATES.RUNNING]: 'timer-glow-white',
  [TIMER_STATES.STOPPED]: 'timer-glow-accent',
};

export default function TimerDisplay({ state, elapsed }) {
  const color = stateColors[state];
  const glowClass = stateGlowClass[state];

  return (
    <div style={{ textAlign: 'center', userSelect: 'none' }}>
      <div
        className={`font-timer ${glowClass}`}
        style={{
          fontSize: 'clamp(64px, 12vw, 120px)',
          color,
          transition: 'color 0.15s ease, text-shadow 0.15s ease',
          lineHeight: 1,
          letterSpacing: '0.05em',
          tabularNums: true,
          fontVariantNumeric: 'tabular-nums',
        }}
      >
        {formatTime(elapsed)}
      </div>

      <div style={{
        marginTop: '16px',
        fontSize: '12px',
        color: 'var(--text-muted)',
        letterSpacing: '0.1em',
        textTransform: 'uppercase',
        height: '16px',
        transition: 'opacity 0.2s',
        opacity: state === TIMER_STATES.RUNNING ? 0 : 1,
      }}>
        {state === TIMER_STATES.IDLE && 'Hold SPACE to start'}
        {state === TIMER_STATES.HOLDING && 'Keep holding...'}
        {state === TIMER_STATES.READY && 'Release to start!'}
        {state === TIMER_STATES.STOPPED && 'Press SPACE for next solve'}
      </div>
    </div>
  );
}
