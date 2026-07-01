import fs from 'fs';

const files = [
  'frontend/src/components/sections/BlogSection.tsx',
  'frontend/src/components/sections/FormationsSection.tsx',
  'frontend/src/components/sections/RealisationsSection.tsx',
  'frontend/src/components/sections/HeroSection.tsx',
];

for (const file of files) {
  let content = fs.readFileSync(file, 'utf8');
  // Fix duplicate className: remove the first one (className="w-full h-full object-cover") and keep the second
  content = content.replace(/className="w-full h-full object-cover" className=/g, 'className=');
  content = content.replace(/className="object-cover" className=/g, 'className=');
  fs.writeFileSync(file, content, 'utf8');
  console.log('Fixed', file);
}
