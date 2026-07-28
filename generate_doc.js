const fs = require('fs');
const path = require('path');

const projectRoot = 'c:/Users/Msslu/Documents/patient-record-system77';
// Point directly to the Artifacts directory so it shows up in the UI
const outputFile = 'C:/Users/Msslu/.gemini/antigravity/brain/d9127eea-fc13-4405-ba1c-fce231923222/full_source_code.md';

const directoriesToScan = [
  path.join(projectRoot, 'src'),
  path.join(projectRoot, 'server')
];

let markdownContent = '---\nrequestFeedback: false\nsummary: "Complete Source Code Archive"\nuserFacing: true\n---\n\n# MedCare HMS - Full Source Code Archive\n\nThis document contains the complete source code for all components, contexts, pages, and backend logic.\n\n';

function scanDirectory(dir) {
  const files = fs.readdirSync(dir);
  
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    
    if (stat.isDirectory()) {
      if (file !== 'node_modules' && file !== 'dist' && file !== 'assets') {
        scanDirectory(fullPath);
      }
    } else {
      const ext = path.extname(file);
      if (['.jsx', '.js', '.css', '.prisma'].includes(ext)) {
        const relativePath = path.relative(projectRoot, fullPath);
        const code = fs.readFileSync(fullPath, 'utf8');
        
        let language = 'javascript';
        if (ext === '.jsx') language = 'jsx';
        if (ext === '.css') language = 'css';
        if (ext === '.prisma') language = 'prisma';
        
        markdownContent += `## File: ${relativePath}\n\n\`\`\`${language}\n${code}\n\`\`\`\n\n---\n\n`;
      }
    }
  }
}

directoriesToScan.forEach(dir => {
  if (fs.existsSync(dir)) {
    scanDirectory(dir);
  }
});

fs.writeFileSync(outputFile, markdownContent);
console.log(`Successfully generated full source code document.`);
