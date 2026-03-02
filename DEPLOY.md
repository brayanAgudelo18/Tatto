# Desplegar en GitHub Pages (Tatto)

Tu sitio quedará en: **https://brayanagudelo18.github.io/Tatto/**

## Opción A: Si ya tienes el repo Tatto clonado

1. Abre terminal en la carpeta del repo **Tatto** (no en Tatuajeria).
2. Copia todo el contenido de `Tatuajeria` (incluido `public`, `src`, `index.html`, `package.json`, `vite.config.js`, etc.) dentro del repo Tatto, sustituyendo si hace falta.
3. En esa carpeta (raíz del repo Tatto):

   ```bash
   npm install
   npm run deploy
   ```

4. La primera vez que uses `gh-pages` te pedirá autorización para subir al repo.
5. En GitHub: **Settings → Pages** del repo [brayanAgudelo18/Tatto](https://github.com/brayanAgudelo18/Tatto) → **Source**: "Deploy from a branch" → **Branch**: `gh-pages` → **Folder**: `/ (root)` → Save.
6. En 1–2 minutos el sitio estará en https://brayanagudelo18.github.io/Tatto/

## Opción B: Crear/clonar el repo y subir este proyecto

1. Clona tu repo (si está vacío o ya existe):

   ```bash
   git clone https://github.com/brayanAgudelo18/Tatto.git
   cd Tatto
   ```

2. Copia dentro de `Tatto` todo el contenido de la carpeta **Tatuajeria** (los archivos del proyecto: `src`, `public`, `index.html`, `package.json`, `vite.config.js`, `scripts`, etc.).
3. Ejecuta:

   ```bash
   npm install
   npm run deploy
   ```

4. Configura GitHub Pages como en el paso 5 de la Opción A.

## Comandos útiles

- **Build local (sin desplegar):** `npm run build`
- **Desplegar a GitHub Pages:** `npm run deploy` (hace build y sube la carpeta `dist` a la rama `gh-pages`)

## Nota

El proyecto está configurado con `base: '/Tatto/'` y React Router con `basename="/Tatto"`, por eso la URL base del sitio es `/Tatto/`. No cambies el nombre del repo si quieres que siga funcionando igual.
