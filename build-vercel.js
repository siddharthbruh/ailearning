#!/usr/bin/env node

// Simple build script for Vercel deployment
const fs = require('fs');
const path = require('path');

console.log('🚀 Preparing Valorant Edits Marketplace for Vercel deployment...');

// Ensure dist directory exists
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

// Copy public files to dist
const publicDir = path.join(__dirname, 'public');
const copyDir = (src, dest) => {
  if (fs.existsSync(src)) {
    fs.readdirSync(src).forEach(file => {
      const srcPath = path.join(src, file);
      const destPath = path.join(dest, file);

      if (fs.lstatSync(srcPath).isDirectory()) {
        fs.mkdirSync(destPath, { recursive: true });
        copyDir(srcPath, destPath);
      } else {
        fs.copyFileSync(srcPath, destPath);
      }
    });
  }
};

copyDir(publicDir, distDir);

// Copy src files for development mode
const srcDir = path.join(__dirname, 'src');
if (fs.existsSync(srcDir)) {
  fs.mkdirSync(path.join(distDir, 'src'), { recursive: true });
  copyDir(srcDir, path.join(distDir, 'src'));
}

// Create a simple package.json for deployment
const packageJson = {
  name: "valorant-edits-marketplace",
  version: "1.0.0",
  type: "module",
  scripts: {
    start: "node server.js"
  },
  dependencies: {
    "express": "^4.18.2"
  }
};

fs.writeFileSync(
  path.join(distDir, 'package.json'),
  JSON.stringify(packageJson, null, 2)
);

console.log('✅ Build completed successfully!');
console.log('📁 dist/ folder is ready for Vercel deployment');
console.log('');
console.log('🌐 Next steps:');
console.log('1. Push your code to GitHub');
console.log('2. Connect your repository to Vercel');
console.log('3. Configure environment variables');
console.log('4. Deploy! 🚀');