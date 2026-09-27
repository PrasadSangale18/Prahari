
const fs = require("fs");
let content = fs.readFileSync("src/components/heatmap/RegionalMap.tsx", "utf8");

const oldArraysRegex = /const CONTINENTS = \[\s*[\s\S]*?\];\s*const COUNTRIES = \[\s*[\s\S]*?\];\s*const INDIA_STATES = \[\s*[\s\S]*?\];\s*const INDIA_CITIES = \[\s*[\s\S]*?\];\s*const ASSAM_CITIES = \[\s*[\s\S]*?\];/;

const newArrays = `const CONTINENTS = [
  { name: "ASIA", lat: 34.0479, lng: 100.6197 },
  { name: "EUROPE", lat: 54.5260, lng: 15.2551 },
  { name: "AFRICA", lat: 8.7832, lng: 34.5085 },
  { name: "NORTH AMERICA", lat: 54.5260, lng: -105.2551 },
  { name: "SOUTH AMERICA", lat: -14.2350, lng: -51.9253 },
  { name: "AUSTRALIA", lat: -25.2744, lng: 133.7751 },
  { name: "ANTARCTICA", lat: -82.8628, lng: 135.0000 }
];

const COUNTRIES = [
  { name: "INDIA", lat: 20.5937, lng: 78.9629 },
  { name: "CHINA", lat: 35.8617, lng: 104.1954 },
  { name: "RUSSIA", lat: 61.5240, lng: 105.3188 },
  { name: "USA", lat: 37.0902, lng: -95.7129 },
  { name: "CANADA", lat: 56.1304, lng: -106.3468 },
  { name: "BRAZIL", lat: -14.2350, lng: -51.9253 },
  { name: "AUSTRALIA", lat: -25.2744, lng: 133.7751 },
  { name: "INDONESIA", lat: -0.7893, lng: 113.9213 },
  { name: "SAUDI ARABIA", lat: 23.8859, lng: 45.0792 },
  { name: "SOUTH AFRICA", lat: -30.5595, lng: 22.9375 },
  { name: "ALGERIA", lat: 28.0339, lng: 1.6596 },
  { name: "KAZAKHSTAN", lat: 48.0196, lng: 66.9237 },
  { name: "IRAN", lat: 32.4279, lng: 53.6880 }
];

const INDIA_STATES = [
  { name: "ASSAM", lat: 26.2006, lng: 92.9376 },
  { name: "MAHARASHTRA", lat: 19.7515, lng: 75.7139 },
  { name: "DELHI", lat: 28.7041, lng: 77.1025 },
  { name: "GUJARAT", lat: 22.2587, lng: 71.1924 },
  { name: "KARNATAKA", lat: 15.3173, lng: 75.7139 },
  { name: "RAJASTHAN", lat: 27.0238, lng: 74.2179 },
  { name: "UTTAR PRADESH", lat: 26.8467, lng: 80.9462 },
  { name: "MADHYA PRADESH", lat: 22.9734, lng: 78.6569 },
  { name: "TELANGANA", lat: 18.1124, lng: 79.0193 },
  { name: "TAMIL NADU", lat: 11.1271, lng: 78.6569 },
  { name: "WEST BENGAL", lat: 22.9868, lng: 87.8550 },
  { name: "BIHAR", lat: 25.0961, lng: 85.3131 },
  { name: "ODISHA", lat: 20.9517, lng: 85.0985 }
];

const INDIA_CITIES = [
  { name: "Mumbai", lat: 19.0760, lng: 72.8777 },
  { name: "New Delhi", lat: 28.6139, lng: 77.2090 },
  { name: "Bangalore", lat: 12.9716, lng: 77.5946 },
  { name: "Kolkata", lat: 22.5726, lng: 88.3639 },
  { name: "Chennai", lat: 13.0827, lng: 80.2707 },
  { name: "Hyderabad", lat: 17.3850, lng: 78.4867 },
  { name: "Jaipur", lat: 26.9124, lng: 75.7873 },
  { name: "Lucknow", lat: 26.8467, lng: 80.9462 },
  { name: "Patna", lat: 25.5941, lng: 85.1376 },
  { name: "Bhopal", lat: 23.2599, lng: 77.4126 },
  { name: "Ahmedabad", lat: 23.0225, lng: 72.5714 }
];

const ASSAM_CITIES = [
  { name: "Guwahati (Kamrup)", lat: 26.1445, lng: 91.7362 },
  { name: "Dibrugarh", lat: 27.4728, lng: 94.9120 },
  { name: "Jorhat", lat: 26.7509, lng: 94.2037 },
  { name: "Tinsukia", lat: 27.4922, lng: 95.3468 },
  { name: "Tezpur (Sonitpur)", lat: 26.6528, lng: 92.7926 },
  { name: "Silchar (Cachar)", lat: 24.8333, lng: 92.7789 },
  { name: "Bongaigaon", lat: 26.4716, lng: 90.5409 },
  { name: "Nagaon", lat: 26.3452, lng: 92.6841 },
  { name: "Dhubri", lat: 26.0207, lng: 89.9743 },
  { name: "Golaghat", lat: 26.5239, lng: 93.9713 },
  { name: "Sivasagar", lat: 26.9809, lng: 94.6318 },
  { name: "Karimganj", lat: 24.8648, lng: 92.3575 }
];`;

content = content.replace(oldArraysRegex, newArrays);
fs.writeFileSync("src/components/heatmap/RegionalMap.tsx", content);

