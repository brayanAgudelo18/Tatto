const fs = require('fs')
const path = require('path')
const dist = path.join(__dirname, '..', 'dist')
const src = path.join(dist, 'index.html')
const dest = path.join(dist, '404.html')
if (fs.existsSync(src)) {
  fs.copyFileSync(src, dest)
  console.log('Copiado index.html → 404.html para GitHub Pages')
}
