const fs = require('fs');
const path = require('path');

const srcDir = path.join(process.cwd(), 'src');

function processDirectory(dirPath) {
    if (!fs.existsSync(dirPath)) return;
    const entries = fs.readdirSync(dirPath, { withFileTypes: true });

    for (const entry of entries) {
        let fullPath = path.join(dirPath, entry.name);

        if (entry.isDirectory()) {
            processDirectory(fullPath);
        } else if (entry.isFile() && /\.(jsx|js|css)$/.test(fullPath)) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let originalContent = content;

            // Specific component name replacements
            content = content.replace(/RESISFoundation/g, 'LLJKFoundation');
            content = content.replace(/resis-foundation/g, 'lljk-foundation');

            // General replacements
            content = content.replace(/RESIS/g, 'LLJK');
            content = content.replace(/Resis/g, 'LLJK');
            content = content.replace(/\bresis\b/gi, 'LLJK');
            content = content.replace(/resis/g, 'lljk');

            if (content !== originalContent) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log('Updated content in: ' + fullPath);
            }

            // Rename file if it contains 'resis' or 'Resis'
            if (/resis/i.test(entry.name)) {
                let newName = entry.name.replace(/RESISFoundation/g, 'LLJKFoundation')
                    .replace(/RESIS/g, 'LLJK')
                    .replace(/resis/g, 'lljk');
                let newPath = path.join(dirPath, newName);
                fs.renameSync(fullPath, newPath);
                console.log('Renamed file to: ' + newPath);
            }
        }
    }
}

processDirectory(srcDir);

// Also process index.html just in case
const indexHtmlPath = path.join(process.cwd(), 'index.html');
if (fs.existsSync(indexHtmlPath)) {
    let content = fs.readFileSync(indexHtmlPath, 'utf8');
    let originalContent = content;
    content = content.replace(/RESIS/g, 'LLJK');
    content = content.replace(/resis/g, 'lljk');
    if (content !== originalContent) {
        fs.writeFileSync(indexHtmlPath, content, 'utf8');
        console.log('Updated content in index.html');
    }
}

console.log('Brand renaming script completed!');
