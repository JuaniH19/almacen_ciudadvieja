# Almacén Ciudad Vieja

Web del restaurante, en español (`/`), portugués (`/pt/`) e inglés (`/en/`).

- Ver en la PC: `npm start` y abrir http://localhost:4321
- Textos: `src/textos.mjs`. Diseño: `src/style.css`. Después de cambiar algo: `npm run build`.
- No hace falta instalar dependencias, solo Node 20.11 o superior.

## Publicar en Cloudflare

1. En `site.config.json`, poner el dominio final en `url` (sin barra al final). Sin ese dato no aparece la imagen al compartir el link.
2. Cloudflare Pages: conectar el repo, comando `npm run build`, carpeta de salida `public`.
   O con Workers: `npm run build` y `npx wrangler deploy`.
