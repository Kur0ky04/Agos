import { useState } from 'react';
// 1. Added Recharts imports for the AreaChart
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

// 2. Added Mock Data to simulate a flood event for the prototype
const MOCK_WATER_LEVELS = [
  { time: '00:00', level: 1.5 }, { time: '02:00', level: 1.6 },
  { time: '04:00', level: 1.8 }, { time: '06:00', level: 2.2 },
  { time: '08:00', level: 2.8 }, { time: '10:00', level: 3.4 }, 
  { time: '12:00', level: 3.8 }, { time: '14:00', level: 3.6 }, 
  { time: '16:00', level: 3.3 }, { time: '18:00', level: 3.1 },
  { time: '20:00', level: 2.9 }, { time: '22:00', level: 2.7 } 
];

export default function WaterLevelPage() {
  const [view, setView] = useState('chart');

  // 3. Extracted data points for the KPI cards and Gauge
  const currentData = MOCK_WATER_LEVELS[MOCK_WATER_LEVELS.length - 1];
  const currentLevel = currentData.level;
  const peakLevel = Math.max(...MOCK_WATER_LEVELS.map(d => d.level));
  const lowLevel = Math.min(...MOCK_WATER_LEVELS.map(d => d.level));

  const getColor = (level) => {
    if (level >= 4.5) return '#ef4444'; // Critical
    if (level >= 3.5) return '#f97316'; // Warning
    if (level >= 2.5) return '#eab308'; // Advisory
    return '#22c55e'; // Normal
  };

  const getStatusLabel = (level) => {
    if (level >= 4.5) return 'Critical';
    if (level >= 3.5) return 'Warning';
    if (level >= 2.5) return 'Advisory';
    return 'Normal';
  };

  return (
    <div className="fade-in">
      
      {/* KPI Row (Updated to use dynamic values instead of N/A, kept exact UI) */}
      <div className="grid-4" style={{ marginBottom: '20px' }}>
        <StatCard label="Current Level" value={`${currentLevel.toFixed(1)}m`} color={getColor(currentLevel)} icon="📏" sub="Live Simulation" />
        <StatCard label="24h Peak" value={`${peakLevel.toFixed(1)}m`} color={getColor(peakLevel)} icon="📈" sub="Reached at 12:00" />
        <StatCard label="24h Low" value={`${lowLevel.toFixed(1)}m`} color={getColor(lowLevel)} icon="📉" sub="Recorded at 00:00" />
        <StatCard label="Rate of Rise" value="-0.2m/hr" color="#22c55e" icon="⚡" sub="Receding" />
      </div>

      {/* Visual Gauge */}
      <div className="card" style={{ marginBottom: '20px' }}>
        <div className="card-title">💧 Water Level Gauge — Bicol River (Triangulo Station)</div>
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center', flexWrap: 'wrap' }}>
          
          {/* Vertical gauge — Updated to dynamic fill */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Level</div>
            <div style={{ position: 'relative', width: 60, height: 200, background: 'var(--blue-mid)', borderRadius: '8px', border: '2px solid var(--blue-border)', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              
              {/* Dynamic Water Fill */}
              <div style={{
                  position: 'absolute', bottom: 0, left: 0, right: 0,
                  height: `${Math.min((currentLevel / 6) * 100, 100)}%`,
                  background: getColor(currentLevel),
                  opacity: 0.8,
                  transition: 'height 1s ease-in-out'
              }} />

              {/* Threshold lines still shown for reference */}
              <div style={{ position: 'absolute', bottom: `${(2.5 / 6) * 100}%`, left: 0, right: 0, height: 2, background: '#eab308', opacity: 0.6 }} />
              <div style={{ position: 'absolute', bottom: `${(3.5 / 6) * 100}%`, left: 0, right: 0, height: 2, background: '#f97316', opacity: 0.6 }} />
              <div style={{ position: 'absolute', bottom: `${(4.5 / 6) * 100}%`, left: 0, right: 0, height: 2, background: '#ef4444', opacity: 0.6 }} />
              
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', fontWeight: 700, color: getColor(currentLevel) }}>
              {currentLevel.toFixed(1)}m
            </div>
          </div>

          {/* Scale legend (Kept exact UI) */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {[
              { level: '≥ 4.5m', label: 'Critical', color: '#ef4444' },
              { level: '3.5–4.4m', label: 'Warning', color: '#f97316' },
              { level: '2.5–3.4m', label: 'Advisory', color: '#eab308' },
              { level: '< 2.5m', label: 'Normal', color: '#22c55e' },
            ].map(r => (
              <div key={r.level} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: 12, height: 12, borderRadius: '50%', background: r.color, flexShrink: 0 }} />
                <span style={{ color: r.color, fontWeight: 700, fontSize: '0.85rem', minWidth: '70px' }}>{r.level}</span>
                <span style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>{r.label}</span>
              </div>
            ))}
            <div style={{ marginTop: '8px', padding: '10px 14px', background: 'var(--blue-mid)', borderRadius: 'var(--radius-sm)', fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
              Source: Simulated Data<br />
              (Prototype Mode)
            </div>
          </div>

          {/* Chart fills rest (Updated to render Chart/Table instead of No Data placeholder) */}
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
              <button className={`btn ${view === 'chart' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setView('chart')} style={{ padding: '6px 14px', fontSize: '0.8rem' }}>📈 Chart</button>
              <button className={`btn ${view === 'table' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setView('table')} style={{ padding: '6px 14px', fontSize: '0.8rem' }}>📋 Table</button>
            </div>

            {view === 'chart' ? (
              <div style={{ height: 200, width: '100%', background: 'var(--blue-mid)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--blue-border)', padding: '10px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={MOCK_WATER_LEVELS} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                      <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#38bdf8" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--blue-border)" vertical={false} />
                    <XAxis dataKey="time" stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                    <YAxis domain={[0, 6]} ticks={[0, 2.5, 3.5, 4.5, 6]} stroke="var(--text-muted)" fontSize={10} tickLine={false} />
                    
                    <RechartsTooltip 
                      contentStyle={{ background: '#0d1f3c', border: '1px solid var(--blue-border)', borderRadius: '8px' }}
                      itemStyle={{ color: '#38bdf8' }}
                      formatter={(value) => [`${value}m`, 'Water Level']}
                    />

                    <ReferenceLine y={2.5} stroke="#eab308" strokeDasharray="4 4" />
                    <ReferenceLine y={3.5} stroke="#f97316" strokeDasharray="4 4" />
                    <ReferenceLine y={4.5} stroke="#ef4444" strokeDasharray="4 4" />

                    <Area type="monotone" dataKey="level" stroke="#38bdf8" strokeWidth={3} fillOpacity={1} fill="url(#colorLevel)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div style={{ height: 200, overflowY: 'auto', background: 'var(--blue-mid)', borderRadius: 'var(--radius-sm)', border: '1px solid var(--blue-border)' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                  <thead style={{ position: 'sticky', top: 0, background: 'var(--blue-mid)' }}>
                    <tr style={{ borderBottom: '1px solid var(--blue-border)' }}>
                      <th style={{ padding: '8px 12px', textAlign: 'left', color: 'var(--text-muted)' }}>Time</th>
                      <th style={{ padding: '8px 12px', textAlign: 'left', color: 'var(--text-muted)' }}>Level (m)</th>
                      <th style={{ padding: '8px 12px', textAlign: 'left', color: 'var(--text-muted)' }}>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_WATER_LEVELS.slice().reverse().map((row, i) => (
                      <tr key={i} style={{ borderBottom: '1px solid rgba(30,58,95,0.4)' }}>
                        <td style={{ padding: '7px 12px', color: 'var(--text-secondary)' }}>{row.time}</td>
                        <td style={{ padding: '7px 12px', color: getColor(row.level), fontWeight: 700 }}>{row.level.toFixed(1)}m</td>
                        <td style={{ padding: '7px 12px', color: getColor(row.level) }}>{getStatusLabel(row.level)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// StatCard (Removed the 'noData' boolean logic to render actual values)
function StatCard({ label, value, color, icon, sub }) {
  return (
    <div className="card">
      <div style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{icon}</div>
      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: '4px' }}>{label}</div>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', fontWeight: 800, color }}>{value}</div>
      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>{sub}</div>
    </div>
  );
}