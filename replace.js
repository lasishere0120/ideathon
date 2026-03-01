const fs = require('fs');
const path = require('path');

function walkDir(dir) {
    const files = fs.readdirSync(dir);
    for (const file of files) {
        const filePath = path.join(dir, file);
        const stat = fs.statSync(filePath);
        if (stat.isDirectory()) {
            walkDir(filePath);
        } else if (file.endsWith('.tsx') || file.endsWith('.css')) {
            let content = fs.readFileSync(filePath, 'utf8');
            let newContent = content
                .replace(/space-950/g, 'slate-950')
                .replace(/space-900/g, 'slate-900')
                .replace(/space-800/g, 'slate-800')
                .replace(/space-700/g, 'slate-700')
                .replace(/space-50/g, 'slate-50');
            if (content !== newContent) {
                fs.writeFileSync(filePath, newContent, 'utf8');
                console.log(`Updated ${filePath}`);
            }
        }
    }
}

walkDir(path.join(__dirname, 'src', 'app', 'student'));
