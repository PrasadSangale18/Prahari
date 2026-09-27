const fs = require('fs');

let code = fs.readFileSync('src/pages/Analytics.tsx', 'utf8');

const newDataLogic = `
  // Dynamic scaling based on date range for prototype demonstration
  const scale = dateRange === '30d' ? 0.2 : dateRange === '3m' ? 0.5 : dateRange === '1y' ? 2 : 4;

  const timeSeriesData = [
    { month: 'Oct 2025', sif: Math.round(14 * scale), high: Math.round(32 * scale), nonSif: Math.round(98 * scale) },
    { month: 'Nov 2025', sif: Math.round(18 * scale), high: Math.round(38 * scale), nonSif: Math.round(112 * scale) },
    { month: 'Dec 2025', sif: Math.round(22 * scale), high: Math.round(45 * scale), nonSif: Math.round(120 * scale) },
    { month: 'Jan 2026', sif: Math.round(19 * scale), high: Math.round(41 * scale), nonSif: Math.round(105 * scale) },
    { month: 'Feb 2026', sif: Math.round(26 * scale), high: Math.round(52 * scale), nonSif: Math.round(130 * scale) },
    { month: 'Mar 2026', sif: Math.round(24 * scale), high: Math.round(48 * scale), nonSif: Math.round(125 * scale) },
  ];

  const siteDensityData = [
    { site: 'Site A — Duliajan', density: 28.4, total: Math.round(324 * scale), sif: Math.round(92 * scale), fill: '#EF4444' },
    { site: 'Site F — Bagjan', density: 25.3, total: Math.round(194 * scale), sif: Math.round(49 * scale), fill: '#F87171' },
    { site: 'Site C — Digboi', density: 23.8, total: Math.round(281 * scale), sif: Math.round(67 * scale), fill: '#FB923C' },
    { site: 'Site D — Naharkatiya', density: 18.1, total: Math.round(215 * scale), sif: Math.round(39 * scale), fill: '#FBBF24' },
    { site: 'Site B — Moran', density: 17.2, total: Math.round(412 * scale), sif: Math.round(71 * scale), fill: '#3B82F6' },
    { site: 'Site G — Kumchai', density: 16.9, total: Math.round(142 * scale), sif: Math.round(24 * scale), fill: '#60A5FA' },
    { site: 'Site H — Kusijan', density: 15.8, total: Math.round(120 * scale), sif: Math.round(19 * scale), fill: '#34D399' },
    { site: 'Site E — Jorhat', density: 13.1, total: Math.round(168 * scale), sif: Math.round(22 * scale), fill: '#10B981' },
  ];

  const activityData = [
    { activity: 'Confined-space entry', count: Math.round(38 * scale), fill: '#EF4444' },
    { activity: 'Pipe welding', count: Math.round(32 * scale), fill: '#F59E0B' },
    { activity: 'Centrifugal pump overhaul', count: Math.round(29 * scale), fill: '#8B5CF6' },
    { activity: 'Heavy crane lift', count: Math.round(26 * scale), fill: '#EC4899' },
    { activity: 'High-pressure line bleeding', count: Math.round(21 * scale), fill: '#3B82F6' },
    { activity: 'Scaffolding erection', count: Math.round(18 * scale), fill: '#06B6D4' },
    { activity: 'Pig receiver door opening', count: Math.round(14 * scale), fill: '#10B981' },
  ];

  const lsrDistributionData = [
    { name: 'Energy Isolation (LOTO)', value: Math.round(127 * scale), color: '#EF4444' },
    { name: 'Hot Work', value: Math.round(94 * scale), color: '#F59E0B' },
    { name: 'Work Authorization', value: Math.round(71 * scale), color: '#8B5CF6' },
    { name: 'Confined Space', value: Math.round(53 * scale), color: '#EC4899' },
    { name: 'Safe Mechanical Lifting', value: Math.round(38 * scale), color: '#3B82F6' },
    { name: 'Working at Height', value: Math.round(29 * scale), color: '#10B981' },
    { name: 'Line of Fire', value: Math.round(24 * scale), color: '#06B6D4' },
    { name: 'Bypass Safety Controls', value: Math.round(19 * scale), color: '#F43F5E' },
    { name: 'Driving', value: Math.round(15 * scale), color: '#A855F7' },
  ];

  const riskDistributionData = [
    { name: 'Critical SIF', value: Math.round(24 * scale), color: '#EF4444' },
    { name: 'High Risk', value: Math.round(87 * scale), color: '#F59E0B' },
    { name: 'Medium Risk', value: Math.round(168 * scale), color: '#EAB308' },
    { name: 'Low / Non-SIF', value: Math.round(312 * scale), color: '#10B981' },
  ];
`;

code = code.replace(/const timeSeriesData = \[[\s\S]*?\];[\s\S]*?const siteDensityData = \[[\s\S]*?\];[\s\S]*?const activityData = \[[\s\S]*?\];[\s\S]*?const lsrDistributionData = \[[\s\S]*?\];[\s\S]*?const riskDistributionData = \[[\s\S]*?\];/, newDataLogic);

code = code.replace(/<option value="1m">.*?<\/option>/g, '<option value="30d">Last 30 Days</option>');
code = code.replace(/<option value="3m">.*?<\/option>/g, '<option value="3m">Last 3 Months</option>');
code = code.replace(/<option value="6m">.*?<\/option>/g, '<option value="1y">Last 1 Year</option>');
code = code.replace(/<option value="1y">.*?<\/option>/g, '<option value="all">All Time</option>');

code = code.replace(/useState\('6m'\);/, "useState('3m');");

fs.writeFileSync('src/pages/Analytics.tsx', code);
