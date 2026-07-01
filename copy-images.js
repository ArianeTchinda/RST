#!/usr/bin/env node
const fs = require('fs');
const path = require('path');

const BASE = '/home/ariane/Documents/ProjectsActuels/RST';
const DST = path.join(BASE, 'frontend/public/images');

const copies = [
  // From "Imges RST"
  ['Imges RST/controle-acces-biometrique.png', 'controle-acces.png'],
  ['Imges RST/choisir-systeme-anti-intrusion.jpeg', 'anti-intrusion.jpg'],
  ['Imges RST/Home-Security-Systems.jpeg', 'home-security.jpg'],
  ['Imges RST/IMG_20240701_091912.jpg', 'realisation-1.jpg'],
  ['Imges RST/IMG_20240701_094746.jpg', 'realisation-2.jpg'],
  ['Imges RST/IMG_20241116_095329.jpg', 'realisation-3.jpg'],
  ['Imges RST/IMG_20241116_105824.jpg', 'realisation-4.jpg'],
  ['Imges RST/IMG_20241116_125301.jpg', 'realisation-5.jpg'],
  ['Imges RST/IMG_20241117_103616.jpg', 'formation-1.jpg'],
  ['Imges RST/IMG_20241116_115658.jpg', 'formation-2.jpg'],
  // Partenaires
  ['partenaires/ADC.png', 'partenaire-adc.png'],
  ['partenaires/IRD.png', 'partenaire-ird.png'],
];

for (const [src, dst] of copies) {
  const srcPath = path.join(BASE, 'images', src);
  const dstPath = path.join(DST, dst);
  try {
    fs.copyFileSync(srcPath, dstPath);
    console.log(`✅ Copied: ${dst}`);
  } catch (e) {
    console.error(`❌ Failed: ${dst} — ${e.message}`);
  }
}
console.log('Done!');
