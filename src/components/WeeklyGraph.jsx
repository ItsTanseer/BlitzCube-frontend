import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis,
  Tooltip, CartesianGrid, ReferenceLine, Legend,
} from 'recharts';
import { formatDate, formatSeconds } from '../utils/formatTime';

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'var(--bg-card)',
      border: '1px solid var(--border-accent)',
      borderRadius: '8px',
      padding: '10px 14px',
      fontSize: '12px',
    }}>
      <div style={{ color: 'var(--text-muted)', marginBottom: '6px' }}>
        {formatDate(label)}
      </div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ color: p.color, marginBottom: '2px' }}>
          {p.name}: {p.value != null ? formatSeconds(p.value) : '--'}
        </div>
      ))}
    </div>
  );
};

export default function WeeklyGraph({ data, loading }) {
  if (loading) {
    return (
      <div style={{ height: '160px', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
        Loading graph...
      </div>
    );
  }

  const hasData = data?.some(d => d.ao5 !== null && d.ao5 !== undefined);

  if (!hasData) {
    return (
      <div style={{ height: '140px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)', fontSize: '13px', gap: '8px' }}>
        <div>Solve more to see your weekly trend</div>
      </div>
    );
  }

  return (
    <div style={{ height: '170px', padding: '0 4px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
          <XAxis
            dataKey="date"
            tickFormatter={formatDate}
            tick={{ fontSize: 10, fill: 'var(--text-muted)', fontFamily: 'DM Sans' }}
            axisLine={{ stroke: 'var(--border)' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 10, fill: 'var(--text-muted)', fontFamily: 'DM Sans' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => v != null ? `${v}s` : ''}
          />
          <Tooltip content={<CustomTooltip />} />
          <Line
            type="monotone"
            dataKey="ao5"
            name="Ao5"
            stroke="var(--accent)"
            strokeWidth={2}
            dot={{ fill: 'var(--accent)', r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: 'var(--accent)' }}
            connectNulls={false}
          />
          <Line
            type="monotone"
            dataKey="pb"
            name="PB"
            stroke="var(--green)"
            strokeWidth={1.5}
            strokeDasharray="4 3"
            dot={{ fill: 'var(--green)', r: 2, strokeWidth: 0 }}
            activeDot={{ r: 4, fill: 'var(--green)' }}
            connectNulls={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
