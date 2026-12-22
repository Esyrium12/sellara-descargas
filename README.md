# sellara-descargas

Descargas de SELLARA by OES (Android y Windows).

Repo **público**: solo binarios (Releases) y esta página estática. Nada privado.

- **Binarios:** los publica solo el workflow de `SELLARA-by-OES` en [Releases](https://github.com/Esyrium12/sellara-descargas/releases)
  (`SELLARA.apk`, `SELLARA-Setup.exe`, `latest.yml`). `latest.yml` lo usa la auto-actualización de la app de PC: no borrarlo.
- **Página de descargas:** `index.html` + `estilos.css` + `descargas.js`, sin build ni dependencias. Detecta el dispositivo y muestra
  versión, tamaño y fecha de la última Release (API pública de GitHub; si falla, los botones igual funcionan).

## Publicar la página (GitHub Pages, una sola vez)
1. Repo → **Settings → Pages**.
2. **Source:** Deploy from a branch → rama `main`, carpeta `/ (root)` → Save.
3. En un minuto queda en `https://esyrium12.github.io/sellara-descargas/`.
4. Si se usa otro dominio, cambiar la URL en `index.html` (canonical y OG), `robots.txt` y `sitemap.xml`, y las rutas `/sellara-descargas/` de `404.html`.

## Probar local
```
python -m http.server 8000
```
Abrir `http://localhost:8000/`.
