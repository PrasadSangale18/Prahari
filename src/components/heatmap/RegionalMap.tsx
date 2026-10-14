import React from 'react';
import { MapContainer, TileLayer, Marker, Tooltip, Circle, useMapEvents, useMap } from 'react-leaflet';
import * as L from 'leaflet';
import { mockSites } from '../../data/mockSites';
import { SiteSafetyProfile } from '../../types/safety';
import { useSafety } from '../../context/SafetyContext';

interface RegionalMapProps {
  onSiteClick: (site: SiteSafetyProfile) => void;
}

import { createHeatLayer } from '../../utils/leafletHeat';

const HeatmapOverlay = ({ points }: { points: [number, number, number][] }) => {
  const map = useMapEvents({});

  React.useEffect(() => {
    if (!map) return;

    // Use a Snapchat-style thermal gradient
    const heat = createHeatLayer(points, {
      radius: 80,     // Very large radius for organic blending
      blur: 70,       // High blur for smooth Snapchat-like gradients
      maxZoom: 10,
      max: 1.0,
      gradient: {
        0.2: '#0022ff',  // Deep blue edges
        0.4: '#00ffff',  // Cyan transitions
        0.6: '#00ff00',  // Green mid-level
        0.8: '#ffff00',  // Yellow hot
        0.95: '#ff0000', // Red core
        1.0: '#ffffff'   // White hot epicenter
      }
    }).addTo(map);

    return () => {
      map.removeLayer(heat);
    };
  }, [map, points]);

  return null;
};

const MapContents = ({ onSiteClick, isDarkMode }: { onSiteClick: (site: SiteSafetyProfile) => void, isDarkMode: boolean }) => {
  const [zoom, setZoom] = React.useState(8);
  
  const map = useMapEvents({
    zoomend: () => setZoom(map.getZoom()),
    moveend: () => setZoom(map.getZoom())
  });

  React.useEffect(() => { setZoom(map.getZoom()); }, [map]);

  const heatPoints = React.useMemo(() => {
    const points: [number, number, number][] = [];
    
    // Generate an organic, Snapchat-style thermal cloud
    mockSites.forEach(site => {
      const lat = site.lat || 27.35;
      const lng = site.lng || 95.0;
      const baseIntensity = (site.sifDensity / 100);
      
      // Core hotspot
      points.push([lat, lng, baseIntensity * 2]);
      
      // Generate scattered noise around the site for smooth, wide coverage
      const scatterCount = 150; // Points per site
      for (let i = 0; i < scatterCount; i++) {
        // Random Gaussian-like spread (avoid exactly 0 for log)
        const r1 = Math.random() || 0.001;
        const r2 = Math.random();
        const radius = 0.4 * Math.sqrt(-2.0 * Math.log(r1)); // Spread radius up to ~0.4 degrees
        const theta = 2.0 * Math.PI * r2;
        
        const dLat = radius * Math.cos(theta);
        const dLng = radius * Math.sin(theta);
        
        // Intensity drops off based on distance
        const intensity = baseIntensity * Math.exp(-(radius * radius) / 0.05);
        
        if (intensity > 0.05) {
          points.push([lat + dLat, lng + dLng, intensity]);
        }
      }
    });
    
    return points;
  }, []);

  const getMarkerIcon = (density: number) => {
    let dotColor = "bg-[#16d6ff]";
    let shadowColor = "rgba(22, 214, 255, 1)";
    if (density >= 25) { dotColor = "bg-[#ff0000]"; shadowColor = "rgba(255, 0, 0, 1)"; }
    else if (density >= 20) { dotColor = "bg-[#ffe600]"; shadowColor = "rgba(255, 230, 0, 1)"; }
    else if (density >= 15) { dotColor = "bg-[#35e06b]"; shadowColor = "rgba(53, 224, 107, 1)"; }

    const html = `
      <div class="relative flex items-center justify-center cursor-pointer" style="width: 24px; height: 24px;">
        <div class="absolute border-[2px] border-white rounded-full ${dotColor} z-10" style="width: 14px; height: 14px; box-shadow: 0 0 10px ${shadowColor};"></div>
      </div>
    `;
    return L.divIcon({ html, className: "bg-transparent border-none", iconSize: [24, 24], iconAnchor: [12, 12] });
  };

  return (
    <>
      <HeatmapOverlay points={heatPoints} />

      {/* Site Interactive Markers (Heatmap Blobs) */}
      {mockSites.map(site => (
        <Marker 
          key={site.id} position={[site.lat || 27.35, site.lng || 95.0]} icon={getMarkerIcon(site.sifDensity)}
          eventHandlers={{ click: () => onSiteClick(site) }}
        >
          <Tooltip direction="top" offset={[0, -10]} opacity={1} className="dark-tooltip">
            <div className="p-3 min-w-[200px] pointer-events-none">
              <h3 className="font-bold text-sm mb-2 pb-2 border-b border-slate-700 whitespace-nowrap">{site.name}</h3>
              <div className="flex flex-col gap-1.5 text-xs text-slate-300">
                <div className="flex justify-between gap-4">
                  <span>SIF Density</span>
                  <span className="font-mono font-bold text-white">{site.sifDensity}%</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span>Hazards</span>
                  <span className="font-mono font-bold text-white">{site.sifReports}</span>
                </div>
                <div className="mt-2 text-[9px] text-slate-500 text-center uppercase tracking-widest font-bold">
                  Click to enter control room
                </div>
              </div>
            </div>
          </Tooltip>
        </Marker>
      ))}
    </>
  );
};


const MapResizer = () => {
  const map = useMap();

  React.useEffect(() => {
    if (!map) return;

    map.invalidateSize();
    const t1 = setTimeout(() => map.invalidateSize(), 150);
    const t2 = setTimeout(() => map.invalidateSize(), 400);
    const t3 = setTimeout(() => map.invalidateSize(), 800);

    const container = map.getContainer();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined' && container) {
      ro = new ResizeObserver(() => {
        map.invalidateSize();
      });
      ro.observe(container);
    }

    const onResize = () => map.invalidateSize();
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      if (ro) ro.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, [map]);

  return null;
};

export const RegionalMap: React.FC<RegionalMapProps> = ({ onSiteClick }) => {
  const { isDarkMode } = useSafety();
  // Centered over Assam oilfields
  const centerPosition: [number, number] = [27.2, 95.15];

  return (
    <div className="relative w-full aspect-[4/3] md:aspect-video min-h-[420px] sm:min-h-[500px] bg-[#0A0F1C] rounded-2xl border border-slate-700 overflow-hidden isolate shadow-2xl z-0">
      <style>{`
        .dark-map-tiles {
          filter: invert(100%) hue-rotate(180deg) brightness(85%) contrast(110%);
        }
        .leaflet-tooltip.dark-tooltip {
          background-color: #0F172A !important;
          border: 1px solid #334155 !important;
          color: white !important;
          padding: 0 !important;
          border-radius: 0.5rem !important;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.5) !important;
        }
        .leaflet-tooltip-top.dark-tooltip:before { border-top-color: #334155 !important; }
        .leaflet-tooltip-bottom.dark-tooltip:before { border-bottom-color: #334155 !important; }
        .leaflet-tooltip-left.dark-tooltip:before { border-left-color: #334155 !important; }
        .leaflet-tooltip-right.dark-tooltip:before { border-right-color: #334155 !important; }
      `}</style>
      <MapContainer center={centerPosition} zoom={8.5} zoomSnap={0.5} minZoom={6} maxZoom={18} scrollWheelZoom={true} className="w-full h-full z-0" style={{ background: '#0A0F1C' }}>
        <MapResizer />
        <TileLayer key={isDarkMode ? "dark" : "light"}
          attribution='Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ'
          url={isDarkMode ? "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}" : "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"}
          className="opacity-100"
          maxNativeZoom={16}
          maxZoom={18}
        />
        <TileLayer key={isDarkMode ? "dark" : "light"}
          url={isDarkMode ? "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}" : "https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Reference/MapServer/tile/{z}/{y}/{x}"}
          className="opacity-100"
          maxNativeZoom={16}
          maxZoom={18}
        />
        
        <MapContents onSiteClick={onSiteClick} isDarkMode={isDarkMode} />
      </MapContainer>
      <div className="absolute bottom-4 sm:bottom-6 left-1/2 -translate-x-1/2 z-[400] flex items-center gap-2 sm:gap-3 bg-[#0B0F19]/90 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 rounded-full border border-slate-700/50 shadow-2xl whitespace-nowrap max-w-[95%]">
        <span className="text-[9px] sm:text-[10px] font-black text-slate-300 tracking-[0.05em] sm:tracking-[0.1em] uppercase">LOW SIF DENSITY</span>
        <div className="w-24 sm:w-48 h-2 rounded-full shrink-0" style={{ background: 'linear-gradient(90deg, #0022ff 0%, #00ffff 30%, #00ff00 60%, #ffff00 85%, #ff0000 100%)' }}></div>
        <span className="text-[9px] sm:text-[10px] font-black text-slate-300 tracking-[0.05em] sm:tracking-[0.1em] uppercase">HIGH SIF DENSITY</span>
      </div>
    </div>
  );
};