
const fs = require("fs");
let content = fs.readFileSync("src/components/heatmap/RegionalMap.tsx", "utf8");

content = content.replace(
  "import { MapContainer, TileLayer, Marker, Tooltip, Circle } from 'react-leaflet';",
  "import { MapContainer, TileLayer, Marker, Tooltip, Circle, useMapEvents } from 'react-leaflet';"
);

const dynamicLabelsCode = `
const CONTINENTS = [
  { name: "ASIA", lat: 34.0479, lng: 100.6197 },
  { name: "EUROPE", lat: 54.5260, lng: 15.2551 },
  { name: "AFRICA", lat: 8.7832, lng: 34.5085 },
  { name: "NORTH AMERICA", lat: 54.5260, lng: -105.2551 },
  { name: "SOUTH AMERICA", lat: -14.2350, lng: -51.9253 },
  { name: "AUSTRALIA", lat: -25.2744, lng: 133.7751 }
];

const COUNTRIES = [
  { name: "INDIA", lat: 20.5937, lng: 78.9629 },
  { name: "CHINA", lat: 35.8617, lng: 104.1954 },
  { name: "RUSSIA", lat: 61.5240, lng: 105.3188 },
  { name: "USA", lat: 37.0902, lng: -95.7129 }
];

const INDIA_STATES = [
  { name: "ASSAM", lat: 26.2006, lng: 92.9376 },
  { name: "MAHARASHTRA", lat: 19.7515, lng: 75.7139 },
  { name: "DELHI", lat: 28.7041, lng: 77.1025 },
  { name: "GUJARAT", lat: 22.2587, lng: 71.1924 },
  { name: "KARNATAKA", lat: 15.3173, lng: 75.7139 }
];

const INDIA_CITIES = [
  { name: "Mumbai", lat: 19.0760, lng: 72.8777 },
  { name: "New Delhi", lat: 28.6139, lng: 77.2090 },
  { name: "Bangalore", lat: 12.9716, lng: 77.5946 },
  { name: "Kolkata", lat: 22.5726, lng: 88.3639 }
];

const ASSAM_CITIES = [
  { name: "Guwahati", lat: 26.1445, lng: 91.7362 },
  { name: "Dibrugarh", lat: 27.4728, lng: 94.9120 },
  { name: "Jorhat", lat: 26.7509, lng: 94.2037 },
  { name: "Tinsukia", lat: 27.4922, lng: 95.3468 }
];

const createLabelIcon = (name, sizeClass, opacityClass, isCity = false) => {
  return L.divIcon({
    html: \`<div class="\${sizeClass} \${opacityClass} text-white whitespace-nowrap drop-shadow-lg" style="text-shadow: 0 0 8px rgba(0,0,0,0.8), 0 0 15px rgba(0,0,0,0.5); \${isCity ? 'font-weight: 500;' : 'font-weight: 800; letter-spacing: 0.1em;'}"><div class="flex items-center gap-1">\${isCity ? '<div class="w-1.5 h-1.5 rounded-full bg-white shadow-sm"></div>' : ''}\${name}</div></div>\`,
    className: "bg-transparent border-none pointer-events-none",
    iconSize: [200, 30],
    iconAnchor: [isCity ? 0 : 100, 15]
  });
};

const DynamicMapLabels = () => {
  const [zoom, setZoom] = React.useState(8);
  
  const map = useMapEvents({
    zoomend: () => setZoom(map.getZoom()),
    moveend: () => setZoom(map.getZoom())
  });

  // Init
  React.useEffect(() => { setZoom(map.getZoom()); }, [map]);

  return (
    <>
      {/* WORLD LEVEL (Zoom < 4) */}
      {zoom < 4 && (
        <>
          {CONTINENTS.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-2xl", "opacity-40")} />)}
          {COUNTRIES.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-lg", "opacity-80")} />)}
        </>
      )}

      {/* INDIA LEVEL (Zoom 4 to 6) */}
      {zoom >= 4 && zoom < 6 && (
        <>
          {INDIA_STATES.map(s => <Marker key={s.name} position={[s.lat, s.lng]} icon={createLabelIcon(s.name, "text-xl text-yellow-400", "opacity-90")} />)}
          {INDIA_CITIES.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-sm", "opacity-100", true)} />)}
        </>
      )}

      {/* ASSAM LEVEL (Zoom >= 6) */}
      {zoom >= 6 && (
        <>
          {INDIA_STATES.filter(s => s.name === "ASSAM").map(s => <Marker key={s.name} position={[s.lat, s.lng]} icon={createLabelIcon(s.name, "text-3xl text-emerald-400", "opacity-40")} />)}
          {ASSAM_CITIES.map(c => <Marker key={c.name} position={[c.lat, c.lng]} icon={createLabelIcon(c.name, "text-base", "opacity-80", true)} />)}
        </>
      )}
    </>
  );
};
`;

content = content.replace("export const RegionalMap", dynamicLabelsCode + "\nexport const RegionalMap");

content = content.replace("zoom={8} minZoom={6}", "zoom={8} minZoom={2}");

content = content.replace(
  "{/* Site Interactive Markers */}",
  "<DynamicMapLabels />\n\n        {/* Site Interactive Markers */}"
);

fs.writeFileSync("src/components/heatmap/RegionalMap.tsx", content);

