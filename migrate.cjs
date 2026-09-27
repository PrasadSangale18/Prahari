const fs = require('fs');
const path = require('path');

function walk(dir) {
    let results = [];
    const list = fs.readdirSync(dir);
    list.forEach(file => {
        file = path.join(dir, file);
        const stat = fs.statSync(file);
        if (stat && stat.isDirectory()) {
            results = results.concat(walk(file));
        } else if (file.endsWith('.tsx') || file.endsWith('.ts')) {
            results.push(file);
        }
    });
    return results;
}

const files = walk('src');

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');

    // Backgrounds
    content = content.replace(/bg-\[#080B10\]/g, 'bg-slate-50 dark:bg-[#080B10]');
    content = content.replace(/bg-\[#0A0E14\]/g, 'bg-slate-50 dark:bg-[#0A0E14]');
    content = content.replace(/bg-\[#0D1117\]/g, 'bg-white dark:bg-[#0D1117]');
    content = content.replace(/bg-\[#11161D\]/g, 'bg-white dark:bg-[#11161D]');
    content = content.replace(/bg-dark-cardHover/g, 'bg-slate-100 dark:bg-dark-cardHover');
    content = content.replace(/bg-dark-card/g, 'bg-white dark:bg-dark-card');
    
    // Text colors (only if NOT on a solid colored button/badge)
    // We do a regex negative lookbehind to avoid text-white if there's bg-blue- etc nearby.
    // Actually, simple regex replacement is safe for text-slate-*
    content = content.replace(/text-slate-100/g, 'text-slate-900 dark:text-slate-100');
    content = content.replace(/text-slate-200/g, 'text-slate-800 dark:text-slate-200');
    content = content.replace(/text-slate-300/g, 'text-slate-700 dark:text-slate-300');
    content = content.replace(/text-slate-400/g, 'text-slate-500 dark:text-slate-400');
    
    // For text-white, we only replace it if it's NOT inside a primary button class string
    // Quick heuristic: replace text-white with text-slate-900 dark:text-white globally,
    // THEN revert it back for specific buttons.
    content = content.replace(/\btext-white\b/g, 'text-slate-900 dark:text-white');
    
    // Revert logic for colored backgrounds
    // Find bg-[color]-[num] ... text-slate-900 dark:text-white
    content = content.replace(/(bg-(?:blue|red|green|emerald|amber|purple|indigo)-\d{3}.*?)text-slate-900 dark:text-white/g, '$1text-white');

    // Borders
    content = content.replace(/border-\[#1E2837\]/g, 'border-slate-200 dark:border-[#1E2837]');
    content = content.replace(/border-dark-border/g, 'border-slate-200 dark:border-dark-border');

    fs.writeFileSync(file, content, 'utf8');
});

console.log('Migration complete!');
