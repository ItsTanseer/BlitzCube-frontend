import { useState, useEffect, useRef, useCallback } from 'react';

export const TIMER_STATES = {
  IDLE: 'idle',
  HOLDING: 'holding',
  READY: 'ready',
  RUNNING: 'running',
  STOPPED: 'stopped',
};

const HOLD_DELAY = 350; // ms to hold before ready

export function useTimer(onStop) {
  const [state, setState] = useState(TIMER_STATES.IDLE);
  const [elapsed, setElapsed] = useState(0);
  const startTimeRef = useRef(null);
  const frameRef = useRef(null);
  const holdTimerRef = useRef(null);
  const stateRef = useRef(TIMER_STATES.IDLE);

  const updateState = (s) => {
    stateRef.current = s;
    setState(s);
  };

  const tick = useCallback(() => {
    if (startTimeRef.current) {
      setElapsed(Date.now() - startTimeRef.current);
      frameRef.current = requestAnimationFrame(tick);
    }
  }, []);

  const stopTimer = useCallback(() => {
    if (stateRef.current !== TIMER_STATES.RUNNING) return;
    cancelAnimationFrame(frameRef.current);
    const finalTime = Date.now() - startTimeRef.current;
    setElapsed(finalTime);
    updateState(TIMER_STATES.STOPPED);
    if (onStop) onStop(finalTime);
  }, [onStop]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code !== 'Space') return;
      e.preventDefault();

      const current = stateRef.current;

      if (current === TIMER_STATES.RUNNING) {
        stopTimer();
        return;
      }

      if (current === TIMER_STATES.IDLE || current === TIMER_STATES.STOPPED) {
        updateState(TIMER_STATES.HOLDING);
        holdTimerRef.current = setTimeout(() => {
          if (stateRef.current === TIMER_STATES.HOLDING) {
            updateState(TIMER_STATES.READY);
          }
        }, HOLD_DELAY);
      }
    };

    const handleKeyUp = (e) => {
      if (e.code !== 'Space') return;
      e.preventDefault();

      const current = stateRef.current;

      if (current === TIMER_STATES.HOLDING) {
        clearTimeout(holdTimerRef.current);
        updateState(TIMER_STATES.IDLE);
        return;
      }

      if (current === TIMER_STATES.READY) {
        clearTimeout(holdTimerRef.current);
        startTimeRef.current = Date.now();
        setElapsed(0);
        updateState(TIMER_STATES.RUNNING);
        frameRef.current = requestAnimationFrame(tick);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      cancelAnimationFrame(frameRef.current);
      clearTimeout(holdTimerRef.current);
    };
  }, [tick, stopTimer]);

  const reset = useCallback(() => {
    cancelAnimationFrame(frameRef.current);
    startTimeRef.current = null;
    setElapsed(0);
    updateState(TIMER_STATES.IDLE);
  }, []);

  return { state, elapsed, reset };
}
