const fs = require('fs');
const path = require('path');

const srcDir = path.join(process.cwd(), 'src');

function hexToRgba(hex, alpha) {
    if (hex.length === 4) {
        let r = parseInt(hex[1] + hex[1], 16);
        let g = parseInt(hex[2] + hex[2], 16);
        let b = parseInt(hex[3] + hex[3], 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    } else if (hex.length === 7) {
        let r = parseInt(hex[1] + hex[2], 16);
        let g = parseInt(hex[3] + hex[4], 16);
        let b = parseInt(hex[5] + hex[6], 16);
        return `rgba(${r}, ${g}, ${b}, ${alpha})`;
    }
    return hex;
}

function processDirectory(dirPath) {
    if (!fs.existsSync(dirPath)) return;
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });

    for (const entry of entries) {
        const fullPath = path.join(dirPath, entry.name);

        if (entry.isDirectory()) {
            processDirectory(fullPath);
        } else if (entry.isFile() && fullPath.endsWith('.css')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let changed = false;

            // Replace solid hex colors in hero overlays with rgba 0.85
            const hexRegex = /([a-z0-9_-]+-hero-overlay\s*\{[^}]*?background-color:\s*)(#[0-9a-fA-F]{3,6})/gi;
            content = content.replace(hexRegex, (match, prefix, hex) => {
                changed = true;
                return prefix + hexToRgba(hex, 0.85);
            });

            // Replace existing rgba opacity with 0.85
            const rgbaRegex = /([a-z0-9_-]+-hero-overlay\s*\{[^}]*?background-color:\s*rgba\(\s*\d+,\s*\d+,\s*\d+,\s*)[\d.]+(\s*\))/gi;
            content = content.replace(rgbaRegex, (match, prefix, suffix) => {
                changed = true;
                return prefix + '0.85' + suffix;
            });

            if (changed) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log('Updated transparency in: ' + fullPath);
            }
        }
    }
}

processDirectory(srcDir);
