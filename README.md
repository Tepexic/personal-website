# personal-website

Sitio personal estático (HTML / CSS / JS) con estética 90s / principios 2000s reinterpretada de forma moderna.

Contenido principal:
- `index.html` — Página principal (bio, proyectos, guestbook, hit counter)
- `assets/css/styles.css` — Estilos (CSS Grid, responsive)
- `assets/js/script.js` — Controles del contador y guestbook (localStorage)
- `assets/images/` — banners retro y favicon
- `404.html` — Página de error 404 con estilo retro
- `CNAME` — (archivo placeholder para dominio personalizado de GitHub Pages)

Despliegue (GitHub Pages):
1. Sube este repo a GitHub (si no está ya en GitHub).
2. En GitHub → Settings → Pages, selecciona la rama `main` y la carpeta `/ (root)` como fuente.
3. Si quieres usar un dominio personalizado, reemplaza el contenido de `CNAME` por tu dominio y sube el cambio.

Ver localmente:
```bash
# desde la raíz del proyecto
python3 -m http.server 8000
# luego abre http://localhost:8000/
```

Notas:
- El sitio usa Google Fonts (Press Start 2P y Roboto Mono) y es responsive.
- Guestbook y contador son locales al navegador (almacenan en localStorage) y están pensados como demo.
