const fs = require('fs');
const path = require('path');

const filepath = path.join(__dirname, 'info.txt');
fs.writeFileSync(filepath, 'Node.js Basics by CodeLab');
console.log(fs.readFileSync(filepath, 'utf8'));