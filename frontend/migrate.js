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

walk('./src', (filepath) => {
  let content = fs.readFileSync(filepath, 'utf8');
  let changed = false;

  // Replace next/link
  if (content.includes("import Link from 'next/link'") || content.includes('import Link from "next/link"')) {
    content = content.replace(/import Link from ['"]next\/link['"];?/g, "import { Link } from 'react-router-dom';");
    
    // Replace href="..." with to="..."
    content = content.replace(/<Link([^>]*)href=/g, '<Link$1to=');
    changed = true;
  }

  // Replace next/image
  if (content.includes("import Image from 'next/image'") || content.includes('import Image from "next/image"')) {
    content = content.replace(/import Image from ['"]next\/image['"];?/g, "");
    
    // Replace <Image /> with <img />
    content = content.replace(/<Image([^>]*)\/?>/g, (match, attrs) => {
      let newAttrs = attrs;
      if (newAttrs.includes('fill')) {
        newAttrs = newAttrs.replace(/\s*fill\s*/, ' className="w-full h-full object-cover" ');
      }
      // Remove width and height if they exist but we just rely on classNames
      // Actually standard img needs src and alt which are usually there.
      return `<img${newAttrs} />`;
    });
    changed = true;
  }

  // Replace lucide-react brand icons (Facebook, Twitter) with react-icons/fa
  if (content.includes('Facebook') && content.includes('lucide-react')) {
     content = content.replace(/Facebook,\s*/g, '');
     content = content.replace(/Twitter,\s*/g, '');
     content = content.replace(/Linkedin,\s*/g, '');
     content = content.replace(/Instagram\s*/g, '');
     content = `import { FaFacebook, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa';\n` + content;
     content = content.replace(/<Facebook/g, '<FaFacebook');
     content = content.replace(/<Twitter/g, '<FaTwitter');
     content = content.replace(/<Linkedin/g, '<FaLinkedin');
     content = content.replace(/<Instagram/g, '<FaInstagram');
     content = content.replace(/icon: Facebook/g, 'icon: FaFacebook');
     content = content.replace(/icon: Twitter/g, 'icon: FaTwitter');
     content = content.replace(/icon: Linkedin/g, 'icon: FaLinkedin');
     content = content.replace(/icon: Instagram/g, 'icon: FaInstagram');
     changed = true;
  }

  // Next/navigation
  if (content.includes('next/navigation')) {
    content = content.replace(/import { useRouter } from 'next\/navigation'/g, "import { useNavigate } from 'react-router-dom'");
    content = content.replace(/const router = useRouter\(\)/g, "const navigate = useNavigate()");
    content = content.replace(/router\.push/g, "navigate");
    changed = true;
  }

  if (changed) {
    fs.writeFileSync(filepath, content, 'utf8');
    console.log('Migrated', filepath);
  }
});
