import { useState } from 'react';
import { MapContainer, TileLayer, Polygon, Marker, Popup, CircleMarker } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// --- LOCALIZED DATA PARA SA BARANGAY TRIANGULO, NAGA CITY ---
const ZONES_DATA = {
  3: {
    id: 3, name: 'Zone 3 (SM City Naga Area)', risk: 'HIGH', color: '#ef4444', households: 312, residents: 1250, riverProximity: 'Catch-Basin',
    desc: 'This is the primary catch-basin of Brgy. Triangulo. Surface runoff naturally accumulates here from higher surrounding elevations. Preemptive evacuation is highly recommended.',
    // Coordinates around SM City Naga (CBD II)
    polygon: [[13.6200, 123.1880], [13.6225, 123.1880], [13.6225, 123.1915], [13.6200, 123.1915]]
  },
  2: {
    id: 2, name: 'Zone 2 (Panganiban Drive)', risk: 'MODERATE', color: '#eab308', households: 245, residents: 890, riverProximity: 'Moderate (Street Level)',
    desc: 'A major thoroughfare prone to street-level inundation due to drainage bottlenecks. Prepare emergency kits and restrict light vehicle movement.',
    // Coordinates mapping Panganiban Drive area
    polygon: [[13.6225, 123.1915], [13.6250, 123.1915], [13.6250, 123.1945], [13.6225, 123.1945]]
  },
  1: {
    id: 1, name: 'Zone 1 (PNR Road Area)', risk: 'MODERATE', color: '#eab308', households: 198, residents: 720, riverProximity: 'Near River/Tracks',
    desc: 'Low-lying area near the railway tracks. Prone to localized flooding. Continue monitoring PAGASA and LGU advisories.',
    // Coordinates mapping PNR Road/Station vicinity
    polygon: [[13.6180, 123.1850], [13.6200, 123.1850], [13.6200, 123.1880], [13.6180, 123.1880]]
  },
  4: {
    id: 4, name: 'Zone 4 (Elevated CBD / Roxas Ave)', risk: 'LOW', color: '#22c55e', households: 150, residents: 600, riverProximity: 'Far (> 800m)',
    desc: 'Relatively elevated commercial/residential area. Serves as a safe route and staging area for DRRMO operations.',
    // Coordinates for the safer/elevated part of Triangulo
    polygon: [[13.6180, 123.1915], [13.6200, 123.1915], [13.6200, 123.1945], [13.6180, 123.1945]]
  }
};

const EVACUATION_CENTERS = [
  { id: 'E1', name: 'Triangulo Brgy Hall (Evac Center)', pos: [13.6218, 123.1930], capacity: 250 },
  { id: 'E2', name: 'Triangulo Elem. School', pos: [13.6190, 123.1925], capacity: 500 }
];

// Naka-sentro na ngayon malapit sa SM Naga at Panganiban Drive
const TRIANGULO_CENTER = [13.6215, 123.1900];

export default function FloodMapPage() {
  const [selectedZone, setSelectedZone] = useState(ZONES_DATA[3]); // Default sa SM Naga

  return (
    <div className="fade-in">
      <div style={{ display: 'grid', gridTemplateColumns: '1.7fr 1fr', gap: '20px', alignItems: 'start' }}>
        
        {/* LEFT PANEL: THE INTERACTIVE MAP */}
        <div className="card" style={{ padding: '0', overflow: 'hidden' }}>
          <div className="card-title" style={{ padding: '16px 20px', borderBottom: '1px solid var(--blue-border)', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
            🗺️ COLOR-CODED FLOOD ZONE MAP — CLICK A ZONE
          </div>
          
          <div style={{ height: '500px', width: '100%', position: 'relative', zIndex: 0 }}>
            <MapContainer center={TRIANGULO_CENTER} zoom={16} style={{ height: "100%", width: "100%", background: '#0a192f' }}>
              <TileLayer
                url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                attribution='&copy; OpenStreetMap contributors'
              />

              {Object.values(ZONES_DATA).map(zone => (
                <Polygon 
                  key={zone.id}
                  positions={zone.polygon} 
                  pathOptions={{ 
                    color: zone.color, 
                    fillColor: zone.color, 
                    fillOpacity: selectedZone.id === zone.id ? 0.6 : 0.25,
                    weight: selectedZone.id === zone.id ? 3 : 1
                  }}
                  eventHandlers={{
                    click: () => setSelectedZone(zone)
                  }}
                >
                  <Popup>
                    <strong>{zone.name}</strong><br/>
                    Risk Level: {zone.risk}
                  </Popup>
                </Polygon>
              ))}

              {EVACUATION_CENTERS.map(center => (
                <CircleMarker 
                  key={center.id} 
                  center={center.pos} 
                  pathOptions={{ color: '#fff', fillColor: '#3b82f6', fillOpacity: 1, weight: 2 }}
                  radius={8}
                >
                  <Popup>
                    <strong>{center.name}</strong><br/>
                    Capacity: {center.capacity} pax<br/>
                    Status: <span style={{color: 'green'}}>READY</span>
                  </Popup>
                </CircleMarker>
              ))}
            </MapContainer>
          </div>
          <div style={{ padding: '10px', textAlign: 'center', fontSize: '0.75rem', color: 'var(--text-muted)', background: 'var(--blue-mid)' }}>
            Simulated map - Data derived from predictive thresholds & LGU Zoning
          </div>
        </div>

        {/* RIGHT PANEL: ZONE DETAILS & SUMMARY */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div className="card">
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px', fontWeight: 700 }}>
              {selectedZone.name} — DETAILS
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Flood Risk</span>
                <span style={{ fontWeight: 700, color: selectedZone.color, border: `1px solid ${selectedZone.color}50`, padding: '2px 8px', borderRadius: '4px', fontSize: '0.75rem' }}>
                  {selectedZone.risk}
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Households</span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{selectedZone.households}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '8px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Est. Residents</span>
                <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{selectedZone.residents}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Characteristic</span>
                <span style={{ fontWeight: 600, color: selectedZone.risk === 'HIGH' ? '#eab308' : 'var(--text-primary)' }}>
                  {selectedZone.risk === 'HIGH' && '⚠️ '} {selectedZone.riverProximity}
                </span>
              </div>
            </div>

            <div style={{ marginTop: '16px', padding: '12px', background: `${selectedZone.color}15`, borderLeft: `3px solid ${selectedZone.color}`, borderRadius: '4px', fontSize: '0.8rem', color: 'var(--text-primary)', lineHeight: 1.5 }}>
              {selectedZone.risk === 'HIGH' && '⚠️ '} {selectedZone.desc}
            </div>

            <button 
              className="btn" 
              style={{ 
                width: '100%', 
                marginTop: '20px', 
                padding: '12px',
                background: selectedZone.risk === 'HIGH' ? '#ef4444' : selectedZone.risk === 'MODERATE' ? '#eab308' : '#22c55e',
                color: selectedZone.risk === 'MODERATE' ? '#000' : '#fff',
                border: 'none',
                fontWeight: 600
              }}
            >
              {selectedZone.risk === 'HIGH' ? `🚨 Evacuate Zone` : `Notify Residents`}
            </button>
          </div>

          <div className="card">
            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '16px', fontWeight: 700 }}>
              📊 ALL ZONES SUMMARY
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {Object.values(ZONES_DATA).map(zone => (
                <div 
                  key={zone.id} 
                  onClick={() => setSelectedZone(zone)}
                  style={{ 
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                    padding: '10px 12px', 
                    background: selectedZone.id === zone.id ? 'rgba(255,255,255,0.05)' : 'transparent',
                    border: `1px solid ${selectedZone.id === zone.id ? zone.color : 'transparent'}`,
                    borderRadius: '8px',
                    cursor: 'pointer',
                    transition: 'all 0.2s'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: zone.color }} />
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9rem', maxWidth: '140px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{zone.name}</span>
                    <span style={{ fontSize: '0.65rem', color: zone.color, border: `1px solid ${zone.color}50`, padding: '1px 6px', borderRadius: '4px' }}>
                      {zone.risk}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
}