"use client";

import dynamic from "next/dynamic";

const MapInner = dynamic(() => import("./map"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-3xl bg-slate-100 text-sm text-slate-500">
      Loading map…
    </div>
  ),
});

export type MapMarker = {
  lat: number;
  lng: number;
  name: string;
  subtitle?: string;
  href?: string;
};

export function MapView({
  markers,
  className,
  zoom,
  center,
}: {
  markers: MapMarker[];
  className?: string;
  zoom?: number;
  center?: [number, number];
}) {
  return <MapInner markers={markers} className={className} zoom={zoom} center={center} />;
}
