/**
 * Format milliseconds into MM:SS.ms display
 */
export function formatTime(ms) {
  if (ms === null || ms === undefined) return 'DNF';
  const totalMs = Math.floor(ms);
  const minutes = Math.floor(totalMs / 60000);
  const seconds = Math.floor((totalMs % 60000) / 1000);
  const centiseconds = Math.floor((totalMs % 1000) / 10);

  const sec = String(seconds).padStart(2, '0');
  const cs = String(centiseconds).padStart(2, '0');

  if (minutes > 0) {
    return `${minutes}:${sec}.${cs}`;
  }
  return `${seconds}.${cs}`;
}

/**
 * Format a seconds-based time (from backend) to display string
 */
export function formatSeconds(secs) {
  if (secs === null || secs === undefined) return '--';
  if (secs === 'DNF') return 'DNF';
  const s = parseFloat(secs);
  const minutes = Math.floor(s / 60);
  const seconds = (s % 60).toFixed(2).padStart(5, '0');
  if (minutes > 0) return `${minutes}:${seconds}`;
  return `${s.toFixed(2)}`;
}

/**
 * Format date for display
 */
export function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
