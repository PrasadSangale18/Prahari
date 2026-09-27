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

    // Replace Recharts tick fills
    content = content.replace(/fill:\s*'#94A3B8'/g, "fill: 'currentColor'");
    content = content.replace(/fill:\s*'#E2E8F0'/g, "fill: 'currentColor'");

    fs.writeFileSync(file, content, 'utf8');
});

console.log('Recharts ticks updated to currentColor!');
