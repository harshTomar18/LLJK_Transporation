const https = require('https');
https.get('https://www.macegroup.com/', (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        let images = [];
        const regex1 = /<img[^>]+src="([^">]+)"/g;
        let match;
        while (match = regex1.exec(data)) {
            images.push(match[1]);
        }
        const regex2 = /background-image:\s*url\(['"]?([^'"]+)['"]?\)/gi;
        while (match = regex2.exec(data)) {
            images.push(match[1]);
        }
        const imageLinks = images.filter(src => src.match(/\.(jpg|jpeg|png|webp|avif|mp4)$/i)).map(src => src.startsWith('http') ? src : `https://www.macegroup.com${src.startsWith('/') ? '' : '/'}${src}`);
        console.log(JSON.stringify([...new Set(imageLinks)], null, 2));
    });
});
