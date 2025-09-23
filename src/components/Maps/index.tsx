// pages/Maps.tsx
import React, { useState } from 'react';
import { ToggleButton } from 'primereact/togglebutton';

interface MapMarker {
  id: string;
  type: 'incident' | 'hydrant' | 'station' | 'risk';
  lat: number;
  lng: number;
  title: string;
  details: string;
}

const Maps: React.FC = () => {
  const [layers, setLayers] = useState({
    incidents: true,
    hydrants: true,
    stations: true,
    riskZones: false
  });

  // Mock data for map markers
  const markers: MapMarker[] = [
    { id: 'M1', type: 'incident', lat: 40.7128, lng: -74.0060, title: 'Structure Fire', details: '123 Main St - 2 alarm fire' },
    { id: 'M2', type: 'hydrant', lat: 40.7135, lng: -74.0055, title: 'Hydrant H001', details: 'Capacity: 1000 GPM' },
    { id: 'M3', type: 'station', lat: 40.7140, lng: -74.0070, title: 'Central Station', details: '5 vehicles, 25 personnel' },
    { id: 'M4', type: 'risk', lat: 40.7150, lng: -74.0080, title: 'High Risk Zone', details: 'Chemical storage facility' }
  ];

  const toggleLayer = (layer: keyof typeof layers) => {
    setLayers({ ...layers, [layer]: !layers[layer] });
  };

  return (
    <div className="page-container">
      <h1>🌍 Maps</h1>
      
      <div className="card">
        <div className="flex flex-wrap gap-3 mb-4">
          <ToggleButton checked={layers.incidents} onChange={() => toggleLayer('incidents')} 
                        onLabel="Incidents" offLabel="Incidents" />
          <ToggleButton checked={layers.hydrants} onChange={() => toggleLayer('hydrants')} 
                        onLabel="Hydrants" offLabel="Hydrants" />
          <ToggleButton checked={layers.stations} onChange={() => toggleLayer('stations')} 
                        onLabel="Stations" offLabel="Stations" />
          <ToggleButton checked={layers.riskZones} onChange={() => toggleLayer('riskZones')} 
                        onLabel="Risk Zones" offLabel="Risk Zones" />
        </div>
        
        <div className="map-container" style={{ height: '500px', background: '#e9ecef', borderRadius: '6px' }}>
          <div style={{ padding: '2rem', textAlign: 'center', color: '#6c757d' }}>
            <i className="pi pi-map" style={{ fontSize: '2rem' }}></i>
            <p>Interactive Map Visualization</p>
            <p>Map would show markers for:</p>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              {layers.incidents && <li>🔥 Incidents</li>}
              {layers.hydrants && <li>💧 Hydrants</li>}
              {layers.stations && <li>🏢 Stations</li>}
              {layers.riskZones && <li>⚠️ Risk Zones</li>}
            </ul>
          </div>
        </div>
        
        <div className="mt-3">
          <h3>Visible Markers:</h3>
          <div className="grid">
            {markers.filter(marker => layers[`${marker.type}s` as keyof typeof layers]).map(marker => (
              <div key={marker.id} className="col-12 md:col-6 lg:col-3">
                <div className="p-3 border-round surface-card">
                  <h4>{marker.title}</h4>
                  <p>{marker.details}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Maps;