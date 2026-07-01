import fs from 'fs';
import path from 'path';

function walk(dir, callback) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const filepath = path.join(dir, file);
    if (fs.statSync(filepath).isDirectory()) {
      walk(filepath, callback);
    } else if (filepath.endsWith('.tsx') || filepath.endsWith('.ts')) {
      callback(filepath);
    }
  }
}

walk('./src/components/sections', (filepath) => {
  let content = fs.readFileSync(filepath, 'utf8');
  if (content.includes('/ />')) {
    content = content.replace(/\/ \/>/g, '/>');
    fs.writeFileSync(filepath, content, 'utf8');
    console.log('Fixed', filepath);
  }
});
