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

    // Fix the corrupted cascaded replacements
    // "dark:bg-white dark:bg-dark-card" -> "dark:bg-dark-card"
    content = content.replace(/dark:bg-white dark:bg-dark-card/g, 'dark:bg-dark-card');
    
    // Fix hovering classes
    // hover:bg-slate-100 dark:bg-dark-cardHover -> hover:bg-slate-100 dark:hover:bg-dark-cardHover
    content = content.replace(/hover:bg-slate-100 dark:bg-dark-cardHover/g, 'hover:bg-slate-100 dark:hover:bg-dark-cardHover');

    // hover:bg-slate-100 dark:hover:bg-white dark:hover:bg-dark-cardHover -> hover:bg-slate-100 dark:hover:bg-dark-cardHover
    content = content.replace(/dark:hover:bg-white dark:hover:bg-dark-cardHover/g, 'dark:hover:bg-dark-cardHover');

    // Wait, the corrupted string is exactly: "dark:bg-white dark:bg-dark-cardHover"
    // So "hover:bg-slate-100 dark:bg-white dark:bg-dark-cardHover" -> "hover:bg-slate-100 dark:hover:bg-dark-cardHover"
    content = content.replace(/hover:bg-slate-100 dark:bg-white dark:bg-dark-cardHover/g, 'hover:bg-slate-100 dark:hover:bg-dark-cardHover');

    // Also look for instances where bg-dark-cardHover was used without hover (e.g. active state)
    // "bg-slate-100 dark:bg-white dark:bg-dark-cardHover" -> "bg-slate-100 dark:bg-dark-cardHover"
    content = content.replace(/bg-slate-100 dark:bg-white dark:bg-dark-cardHover/g, 'bg-slate-100 dark:bg-dark-cardHover');

    // Let's also check if "bg-white dark:bg-white dark:bg-dark-card" exists because of something else?
    
    // Also, there are things like `bg-white dark:bg-[#11161D]` inside `migrate.js`.
    // Let's make sure we didn't inject `dark:bg-white` anywhere it shouldn't be.
    
    fs.writeFileSync(file, content, 'utf8');
});

console.log('Fixes applied!');
