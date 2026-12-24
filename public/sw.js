/* MyoKine: guarda lo que ya abriste para poder leerlo sin internet. */
const VERSION = "myokine-v1";
const PAGINAS = `${VERSION}-paginas`;
const ARCHIVOS = `${VERSION}-archivos`;
const IMAGENES = `${VERSION}-imagenes`;

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(PAGINAS).then((c) => c.addAll(["/", "/manifest.webmanifest", "/icon-192.png"])).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((ks) => Promise.all(ks.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const recortar = async (nombre, max) => {
  const c = await caches.open(nombre);
  const ks = await c.keys();
  for (let i = 0; i < ks.length - max; i++) await c.delete(ks[i]);
};

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  // Videos para Instagram y descargas grandes: siempre directo.
  if (url.pathname.startsWith("/ig/") || /\.(mp4|mov|pdf)$/i.test(url.pathname)) return;

  // Páginas: primero internet (para tener lo último); sin conexión, la última guardada.
  if (req.mode === "navigate") {
    e.respondWith(
      fetch(req)
        .then((r) => {
          if (r.ok && (url.pathname === "/" || url.pathname === "/index.html")) {
            const copia = r.clone();
            caches.open(PAGINAS).then((c) => c.put("/", copia));
          }
          return r;
        })
        .catch(() => caches.match("/").then((r) => r || Response.error()))
    );
    return;
  }

  // Código y estilos con nombre único (/assets/…): se guardan una vez.
  if (url.pathname.startsWith("/assets/") && !/\.(jpe?g|png|webp|svg)$/i.test(url.pathname)) {
    e.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((r) => {
            if (r.ok) {
              const copia = r.clone();
              caches.open(ARCHIVOS).then((c) => c.put(req, copia));
            }
            return r;
          })
      )
    );
    return;
  }

  // Imágenes y fuentes: se muestra la guardada y se actualiza por detrás.
  if (/\.(jpe?g|png|webp|svg|woff2)$/i.test(url.pathname)) {
    e.respondWith(
      caches.open(IMAGENES).then(async (c) => {
        const hit = await c.match(req);
        const red = fetch(req)
          .then((r) => {
            if (r.ok) c.put(req, r.clone()).then(() => recortar(IMAGENES, 300));
            return r;
          })
          .catch(() => hit);
        return hit || red;
      })
    );
  }
});
