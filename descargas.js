// Mejora progresiva: marca el dispositivo detectado y muestra versión, tamaño y fecha de la última versión.
(() => {
  const ua = navigator.userAgent;
  const plataforma = /android/i.test(ua) ? "android" : /iphone|ipad|ipod/i.test(ua) || (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1) ? "ios" : "windows";
  const tarjeta = document.querySelector(`[data-plataforma="${plataforma}"]`);
  if (tarjeta) {
    tarjeta.setAttribute("data-recomendada", "");
    tarjeta.parentElement.prepend(tarjeta);
  }
  const mb = (b) => `${(b / 1048576).toFixed(b > 1e7 ? 0 : 1).replace(".", ",")} MB`;
  fetch("https://api.github.com/repos/Esyrium12/sellara-descargas/releases/latest", { headers: { Accept: "application/vnd.github+json" } })
    .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
    .then((rel) => {
      const fecha = new Date(rel.published_at).toLocaleDateString("es-AR", { day: "numeric", month: "long", year: "numeric" });
      for (const [clave, nombre] of [["apk", "SELLARA.apk"], ["exe", "SELLARA-Setup.exe"]]) {
        const activo = rel.assets.find((a) => a.name === nombre);
        const meta = document.querySelector(`[data-meta="${clave}"]`);
        if (activo && meta) meta.textContent = `${rel.tag_name} · ${mb(activo.size)} · ${fecha}`;
      }
    })
    .catch(() => {}); // sin datos: los botones igual funcionan con el enlace a la última versión
})();
