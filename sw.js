
const CACHE_VERBUM = "verbum-v1";

const ARCHIVOS_VERBUM = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./contenido.js",
    "./liturgia.js",
    "./biblioteca.js",
    "./oraciones.js",
    "./manifest.json",
    "./icono.svg",
    "./icono-192.png",
    "./icono-512.png",
    "./icono-180.png"
];

// INSTALAR

self.addEventListener("install", evento => {

    evento.waitUntil(
        caches.open(CACHE_VERBUM)
            .then(cache => {
                return cache.addAll(ARCHIVOS_VERBUM);
            })
    );

});

// ELIMINAR VERSIONES ANTERIORES

self.addEventListener("activate", evento => {

    evento.waitUntil(

        caches.keys().then(nombres => {

            return Promise.all(

                nombres
                    .filter(nombre =>
                        nombre.startsWith("verbum-") &&
                        nombre !== CACHE_VERBUM
                    )
                    .map(nombre => caches.delete(nombre))

            );

        })

    );

});

// FUNCIONAMIENTO SIN INTERNET

self.addEventListener("fetch", evento => {

    if (evento.request.method !== "GET") return;

    const url = new URL(evento.request.url);

    if (url.origin !== self.location.origin) return;

    evento.respondWith(

        fetch(evento.request)

            .then(respuesta => {

                if (respuesta.ok) {

                    const copia = respuesta.clone();

                    evento.waitUntil(
                        caches.open(CACHE_VERBUM)
                            .then(cache => {
                                return cache.put(
                                    evento.request,
                                    copia
                                );
                            })
                    );
                }

                return respuesta;
            })

            .catch(async () => {

                const guardado = await caches.match(
                    evento.request
                );

                if (guardado) return guardado;

                if (evento.request.mode === "navigate") {
                    return caches.match("./index.html");
                }

                return new Response(
                    "Contenido no disponible sin conexión",
                    { status: 503 }
                );
            })

    );

});
