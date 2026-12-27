"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";

type MarkerItem = {
  lat: number;
  lng: number;
  name: string;
  subtitle?: string;
  href?: string;
};

const icon = L.divIcon({
  className: "thakur360-marker",
  html: `<span style="display:block;width:18px;height:18px;background:#2563EB;border:3px solid #fff;border-radius:9999px;box-shadow:0 6px 14px rgba(15,23,42,0.35);"></span><span style="display:block;width:8px;height:8px;background:#2563EB;margin:-2px auto 0;transform:rotate(45deg);border-radius:1px;"></span>`,
  iconSize: [18, 26],
  iconAnchor: [9, 26],
  popupAnchor: [0, -22],
});

function FitBounds({ markers }: { markers: MarkerItem[] }) {
  const map = useMap();
  useEffect(() => {
    if (!markers.length) return;
    if (markers.length === 1) {
      map.setView([markers[0].lat, markers[0].lng], 14);
      return;
    }
    const bounds = L.latLngBounds(markers.map((m) => [m.lat, m.lng]));
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
  }, [map, markers]);
  return null;
}

export default function Map({
  markers,
  className,
  zoom = 13,
  center,
}: {
  markers: MarkerItem[];
  className?: string;
  zoom?: number;
  center?: [number, number];
}) {
  const fallbackCenter: [number, number] = [26.0337, 88.4616]; // Thakurgaon Sadar (approx)
  const mapCenter = center || (markers[0] ? [markers[0].lat, markers[0].lng] : fallbackCenter);

  return (
    <div className={className}>
      <MapContainer
        center={mapCenter}
        zoom={zoom}
        scrollWheelZoom={false}
        className="h-full w-full"
        style={{ minHeight: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.length > 1 && <FitBounds markers={markers} />}
        {markers.map((m, i) => (
          <Marker key={`${m.name}-${i}`} position={[m.lat, m.lng]} icon={icon}>
            <Popup>
              <div className="min-w-[160px]">
                <p className="font-semibold text-slate-900">{m.name}</p>
                {m.subtitle && (
                  <p className="mt-0.5 text-xs text-slate-600">{m.subtitle}</p>
                )}
                {m.href && (
                  <a
                    href={m.href}
                    className="mt-2 inline-block text-xs font-semibold text-blue-600 hover:underline"
                  >
                    View details →
                  </a>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
