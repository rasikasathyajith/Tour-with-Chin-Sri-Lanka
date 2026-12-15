import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

export interface MapPoint {
  slug: string;
  name: string;
  lat: number;
  lng: number;
}

interface Props {
  points: MapPoint[];
  activeSlug?: string | null;
  onSelect?: (slug: string) => void;
  route?: boolean;
  numbered?: boolean;
  className?: string;
  zoom?: number;
  interactive?: boolean;
}

export default function LeafletMap({ points, activeSlug, onSelect, route = false, numbered = false, className = '', zoom, interactive = true }: Props) {
  const el = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  useEffect(() => {
    if (!el.current || map.current) return;
    const m = L.map(el.current, {
      center: [7.75, 80.75],
      zoom: zoom ?? 7,
      scrollWheelZoom: false,
      zoomControl: interactive,
      dragging: interactive,
      attributionControl: true,
    });
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 18,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(m);
    layer.current = L.layerGroup().addTo(m);
    map.current = m;
    const ro = new ResizeObserver(() => m.invalidateSize());
    ro.observe(el.current);
    return () => {
      ro.disconnect();
      m.remove();
      map.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const key = points.map((p) => p.slug).join(',');
  useEffect(() => {
    const m = map.current;
    const g = layer.current;
    if (!m || !g) return;
    g.clearLayers();
    if (route && points.length > 1) {
      L.polyline(points.map((p) => [p.lat, p.lng] as [number, number]), { color: '#E8733F', weight: 3, dashArray: '6 8', opacity: 0.95 }).addTo(g);
    }
    points.forEach((p, i) => {
      const active = p.slug === activeSlug;
      const html = numbered ? `<div class="twc-pin-num">${i + 1}</div>` : `<div class="twc-pin ${active ? 'active' : ''}"></div>`;
      const marker = L.marker([p.lat, p.lng], {
        icon: L.divIcon({ className: 'twc-marker', html, iconSize: numbered ? [24, 24] : [18, 18], iconAnchor: numbered ? [12, 12] : [9, 9] }),
        keyboard: true,
        title: p.name,
        alt: p.name,
      });
      marker.bindTooltip(p.name, { className: 'twc-tip', direction: 'top', offset: [0, -10], permanent: active || numbered });
      marker.on('click', () => onSelectRef.current?.(p.slug));
      marker.addTo(g);
    });
    if (points.length > 1) m.fitBounds(L.latLngBounds(points.map((p) => [p.lat, p.lng] as [number, number])), { padding: [40, 40], maxZoom: 9 });
    else if (points.length === 1) m.setView([points[0].lat, points[0].lng], zoom ?? 9);
    else m.setView([7.75, 80.75], 7);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, activeSlug, route, numbered]);

  return <div ref={el} className={`map-tint z-0 ${className}`} role="region" aria-label="Map of Sri Lanka" />;
}
