import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Fix Leaflet default icon path bug in bundled environments
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function MapView({ latitude = 27.1751, longitude = 78.0421, title = 'Destination Location', attractions = [] }) {
  const position = [latitude, longitude];

  return (
    <div className="w-full h-80 sm:h-96 rounded-2xl overflow-hidden border border-slate-800 shadow-xl relative">
      <MapContainer
        center={position}
        zoom={12}
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* Main Destination Marker */}
        <Marker position={position}>
          <Popup>
            <div className="p-1">
              <strong className="text-slate-900 font-bold block text-sm">{title}</strong>
              <p className="text-xs text-slate-600">Coordinates: {latitude}, {longitude}</p>
            </div>
          </Popup>
        </Marker>

        {/* Dynamic Offset Markers for Attractions */}
        {attractions.map((attraction, idx) => {
          const latOffset = latitude + (idx % 2 === 0 ? 0.015 : -0.015) * (idx + 1);
          const lngOffset = longitude + (idx % 2 === 0 ? -0.012 : 0.012) * (idx + 1);
          return (
            <Marker key={idx} position={[latOffset, lngOffset]}>
              <Popup>
                <div className="p-1">
                  <strong className="text-sky-700 text-xs block">{attraction}</strong>
                  <span className="text-[10px] text-slate-500">Attraction Point</span>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
}
