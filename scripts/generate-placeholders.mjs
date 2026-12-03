import fs from 'fs';
import path from 'path';

const productsDir = path.join(process.cwd(), 'public', 'images', 'productos');

const placeholderSVG = (label) => `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
  <rect width="400" height="400" fill="#FFEBEE" rx="12"/>
  <text x="200" y="190" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="600" fill="#C62828" opacity="0.5">${label}</text>
  <text x="200" y="220" text-anchor="middle" font-family="sans-serif" font-size="13" fill="#999">Imagen pendiente</text>
</svg>`;

const folders = fs.readdirSync(productsDir).filter(f => {
  const stat = fs.statSync(path.join(productsDir, f));
  return stat.isDirectory();
});

let created = 0;

for (const folder of folders) {
  const folderPath = path.join(productsDir, folder);

  for (const [file, label] of [['box.png', 'Caja'], ['notes.png', 'Notas']]) {
    const filePath = path.join(folderPath, file);
    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, placeholderSVG(label));
      created++;
      console.log(`Created: ${folder}/${file}`);
    }
  }
}

console.log(`\nDone — ${created} placeholder images created.`);
