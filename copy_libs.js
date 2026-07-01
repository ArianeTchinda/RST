const fs = require('fs');
fs.cpSync('frontend-old/src/hooks', 'frontend/src/hooks', {recursive: true});
fs.cpSync('frontend-old/src/lib', 'frontend/src/lib', {recursive: true});
fs.cpSync('frontend-old/src/types', 'frontend/src/types', {recursive: true});
console.log('Copied successfully');
