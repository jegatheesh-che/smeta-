const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const inputDir = path.join(__dirname, 'images');
const outputDir = path.join(__dirname, 'images', 'optimized');

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir);
}

const textures = [
  'engineering blueprint aesthetic.jpg',
  'technical drawing industrial.jpg',
  'isometric pipeline illustration.jpg',
  'blue industrial photography.jpg',
  'teal industrial aesthetic.jpg',
  'CAD wireframe render industrial.jpg',
  'dark moody industrial photography.jpg'
];

async function optimizeImages() {
  const files = fs.readdirSync(inputDir).filter(file => file.endsWith('.jpg') || file.endsWith('.png'));
  
  for (const file of files) {
    const inputPath = path.join(inputDir, file);
    const basename = path.parse(file).name;
    const isTexture = textures.includes(file);
    
    console.log(`Processing: ${file} (Texture: ${isTexture})`);
    
    // Quality settings
    const webpQuality = isTexture ? 30 : 80;
    const jpegQuality = isTexture ? 40 : 80;

    // For textures, we might only need one size (full screen width, e.g. 1920) since they are just bg layers.
    // For project cards, responsive sizes: 400, 800, 1200
    if (isTexture) {
      // 1920w WebP
      await sharp(inputPath)
        .resize(1920)
        .webp({ quality: webpQuality })
        .toFile(path.join(outputDir, `${basename}.webp`));
    } else {
      const sizes = [400, 800, 1200];
      for (const size of sizes) {
        // WebP
        await sharp(inputPath)
          .resize(size, null, { withoutEnlargement: true })
          .webp({ quality: webpQuality })
          .toFile(path.join(outputDir, `${basename}-${size}w.webp`));
      }
      // Original/Fallback size (max 1200w to keep size down)
      await sharp(inputPath)
        .resize(1200, null, { withoutEnlargement: true })
        .webp({ quality: webpQuality })
        .toFile(path.join(outputDir, `${basename}.webp`));
    }
  }
  
  console.log("Image optimization complete.");
}

optimizeImages().catch(console.error);
