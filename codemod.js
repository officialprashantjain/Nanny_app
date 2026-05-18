const fs = require('fs');
const path = require('path');

function processDirectory(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js')) {
      if (fullPath === path.join(__dirname, 'components/CustomImage.jsx')) continue;
      
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Check if it imports Image from expo-image
      if (content.includes("from 'expo-image'") || content.includes('from "expo-image"')) {
        // Calculate relative path
        const customImageDir = path.join(__dirname, 'components');
        const fileDir = path.dirname(fullPath);
        let relativePath = path.relative(fileDir, customImageDir) + '/CustomImage';
        if (!relativePath.startsWith('.')) {
          relativePath = './' + relativePath;
        }

        // Replace import { Image } from 'expo-image';
        content = content.replace(/import\s*\{\s*Image\s*\}\s*from\s*['"]expo-image['"];?/g, `import { CustomImage as Image } from '${relativePath}';`);
        
        fs.writeFileSync(fullPath, content);
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

processDirectory(path.join(__dirname, 'app'));
processDirectory(path.join(__dirname, 'components'));
console.log('Codemod complete.');
