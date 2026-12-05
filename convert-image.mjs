import sharp from 'sharp';

const input = 'hero.jpg';
const output = 'public/images/hero.webp';

await sharp(input)
  .resize({ width: 1600 })
  .webp({ quality: 70 })
  .toFile(output);

console.log('Hero image converted successfully!');