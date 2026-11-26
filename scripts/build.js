
const fs = require('fs');

if (!fs.existsSync('dist')) {
    fs.mkdirSync('dist');
}

fs.copyFileSync('app.js', 'dist/app.js');
fs.copyFileSync('index.html', 'dist/index.html');

console.log('Application built successfully!');
