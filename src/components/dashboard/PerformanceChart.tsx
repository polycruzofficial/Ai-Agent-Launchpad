'use client';

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from 'recharts';

const data = [
  { day: 'Mon', transactions: 124, revenue: 2.4 },
  { day: 'Tue', transactions: 186, revenue: 3.1 },
  { day: 'Wed', transactions: 241, revenue: 4.2 },
  { day: 'Thu', transactions: 198, revenue: 3.6 },
  { day: 'Fri', transactions: 312, revenue: 5.4 },
  { day: 'Sat', transactions: 278, revenue: 4.9 },
  { day: 'Sun', transactions: 356, revenue: 6.2 },
];

interface TooltipPayloadEntry {
  color?: string;
  dataKey?: string | number;
  name?: string;
  value?: number | string;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadEntry[];
  label?: string | number;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;
  return (
    <div className="rounded-lg bg-surface border border-border px-3 py-2 shadow-xl">
      <p className="text-[11px] uppercase tracking-wide text-foreground-muted mb-1">{label}</p>
      {payload.map((entry, idx) => (
        <div key={idx} className="flex items-center gap-2 text-xs">
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: entry.color }}
          />
          <span className="text-foreground-secondary capitalize">{entry.dataKey}:</span>
          <span className="text-foreground font-semibold">
            {entry.dataKey === 'revenue' ? `${entry.value} ETH` : entry.value}
          </span>
        </div>
      ))}
    </div>
  );
}

export function PerformanceChart() {
  return (
    <div className="w-full h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <defs>
            <linearGradient id="colorTx" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#2a2a40" vertical={false} />
          <XAxis
            dataKey="day"
            stroke="#5a5a78"
            fontSize={11}
            tickLine={false}
            axisLine={false}
          />
          <YAxis stroke="#5a5a78" fontSize={11} tickLine={false} axisLine={false} />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="transactions"
            stroke="#7c3aed"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorTx)"
          />
          <Area
            type="monotone"
            dataKey="revenue"
            stroke="#22d3ee"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorRev)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
