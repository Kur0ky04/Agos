import { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { useModelPrediction } from '../lib/modelApi';

// MOCK DATA: Simulated Typhoon Rainfall Event (Matches the Water Level rising)
const MOCK_HOURLY_RAINFALL = [
  { hour: '00:00', rainfall: 5.2 }, { hour: '02:00', rainfall: 15.4 },
  { hour: '04:00', rainfall: 28.5 }, { hour: '06:00', rainfall: 45.0 },
  { hour: '08:00', rainfall: 56.8 }, { hour: '10:00', rainfall: 42.1 },
  { hour: '12:00', rainfall: 25.0 }, { hour: '14:00', rainfall: 12.5 },
  { hour: '16:00', rainfall: 8.0 }, { hour: '18:00', rainfall: 4.2 },
  { hour: '20:00', rainfall: 2.0 }, { hour: '22:00', rainfall: 0.5 }
];

const MOCK_DAILY_RAINFALL = [
  { date: 'Day -5', rainfall: 12.5 }, { date: 'Day -4', rainfall: 8.2 },
  { date: 'Day -3', rainfall: 24.0 }, { date: 'Day -2', rainfall: 65.4 },
  { date: 'Yesterday', rainfall: 145.2 }, { date: 'Today', rainfall: 245.2 }
];

export default function RainfallPage() {
  const [view, setView]         = useState('chart');
  const [period, setPeriod]     = useState('hourly');

  // We bypass Supabase for the prototype defense to guarantee data presence
  const data    = period === 'hourly' ? MOCK_HOURLY_RAINFALL : MOCK_DAILY_RAINFALL;
  const dataKey = period === 'hourly' ? 'hour'     : 'date';
  
  const total   = data.reduce((s, d) => s + d.rainfall, 0).toFixed(1);
  const peak    = Math.max(0, ...data.map(d => d.rainfall)).toFixed(1);
  
  // Simulated 3-hr accumulation for the prototype
  const simulated3HrRainfall = 84.5; 

  return (
    <div className="fade-in">
      <div className="grid-4" style={{ marginBottom: '20px' }}>
        {[
          { label: 'Total Accumulated', value: `${total}mm`,   icon: '☔', color: 'var(--accent)' },
          { label: 'Peak Intensity',    value: `${peak}mm/hr`, icon: '⚡', color: 'var(--orange)' },
          {
            label: '3-Hr Accumulation',
            value: `${simulated3HrRainfall}mm`,
            icon: '⏱',
            color: 'var(--yellow)',
          },
          { label: 'PAGASA Threshold', value: '50mm', icon: '⚠️', color: 'var(--text-secondary)' },
        ].map(c => (
          <div key={c.label} className="card">
            <div style={{ fontSize: '1.2rem', marginBottom: '8px' }}>{c.icon}</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600, marginBottom: '4px' }}>{c.label}</div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.7rem', fontWeight: 800, color: c.color }}>{c.value}</div>
          </div>
        ))}
      </div>

      <div className="card">
        <div className="card-title">
          🌧 Rainfall Accumulation
          <div style={{ marginLeft: 'auto', display: 'flex', gap: '8px', fontFamily: 'var(--font-body)', fontWeight: 400, textTransform: 'none', letterSpacing: 0 }}>
            <button className={`btn ${period === 'hourly' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setPeriod('hourly')} style={{ padding: '4px 12px', fontSize: '0.75rem' }}>Hourly</button>
            <button className={`btn ${period === 'daily'  ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setPeriod('daily')}  style={{ padding: '4px 12px', fontSize: '0.75rem' }}>Daily</button>
            <button className={`btn ${view === 'chart' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setView('chart')} style={{ padding: '4px 12px', fontSize: '0.75rem' }}>📈</button>
            <button className={`btn ${view === 'table' ? 'btn-primary' : 'btn-ghost'}`} onClick={() => setView('table')} style={{ padding: '4px 12px', fontSize: '0.75rem' }}>📋</button>
          </div>
        </div>

        {view === 'chart' ? (
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e3a5f" vertical={false} />
              <XAxis dataKey={dataKey} tick={{ fill: '#4a6080', fontSize: 10 }} tickLine={false} />
              <YAxis tick={{ fill: '#4a6080', fontSize: 10 }} unit="mm" tickLine={false} />
              <Tooltip contentStyle={{ background: '#112240', border: '1px solid #1e3a5f', borderRadius: 8, color: '#e2eaf5', fontSize: 12 }} formatter={v => [`${v}mm`, 'Rainfall']} />
              
              {/* Heavy Rain Threshold Line */}
              <ReferenceLine y={50} stroke="#ef4444" strokeWidth={1.5} strokeDasharray="4 2" label={{ value: 'Heavy Rain Threshold', fill: '#ef4444', fontSize: 9, position: 'insideTopRight' }} />
              
              {/* FIXED: Solid Light Blue Bar */}
              <Bar dataKey="rainfall" fill="#38bdf8" radius={[4, 4, 0, 0]} maxBarSize={40} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div style={{ overflowY: 'auto', maxHeight: 300 }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
              <thead style={{ position: 'sticky', top: 0, background: 'var(--blue-mid)', zIndex: 1 }}>
                <tr style={{ borderBottom: '1px solid var(--blue-border)' }}>
                  {[period === 'hourly' ? 'Hour' : 'Date', 'Rainfall (mm)', 'Intensity'].map(h => (
                    <th key={h} style={{ padding: '8px 12px', textAlign: 'left', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', fontSize: '0.7rem' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => {
                  const intensity = row.rainfall >= 50 ? '🔴 Heavy' : row.rainfall >= 25 ? '🟠 Moderate' : row.rainfall >= 10 ? '🟡 Light' : '🟢 Trace';
                  return (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(30,58,95,0.4)' }}>
                      <td style={{ padding: '7px 12px', color: 'var(--text-secondary)' }}>{row[dataKey]}</td>
                      <td style={{ padding: '7px 12px', color: row.rainfall >= 50 ? 'var(--red)' : row.rainfall >= 25 ? 'var(--orange)' : 'var(--accent)', fontWeight: 700 }}>{row.rainfall}mm</td>
                      <td style={{ padding: '7px 12px', fontSize: '0.75rem' }}>{intensity}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div className="card" style={{ marginTop: '16px', padding: '14px 20px' }}>
        <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', fontSize: '0.8rem' }}>
          {[
            { label: '🟢 Trace',        range: '< 10mm',  color: '#22c55e' },
            { label: '🟡 Light Rain',   range: '10–25mm', color: '#eab308' },
            { label: '🟠 Moderate Rain', range: '25–50mm', color: '#f97316' },
            { label: '🔴 Heavy Rain',   range: '≥ 50mm',  color: '#ef4444' },
          ].map(r => (
            <div key={r.label} style={{ display: 'flex', gap: '6px', color: r.color }}>
              <span>{r.label}</span>
              <span style={{ color: 'var(--text-muted)' }}>({r.range})</span>
            </div>
          ))}
          <div style={{ marginLeft: 'auto', color: 'var(--text-muted)' }}>
            Source: Prototype Simulated Data
          </div>
        </div>
      </div>
    </div>
  );
}