
const boton = document.getElementById("botonCatequesis");
const versiculo = document.getElementById("versiculo");
const catequesis = document.getElementById("catequesis");
const otraFrase = document.getElementById("otraFrase");
const buscador = document.getElementById("buscador");
const guardarFavorito = document.getElementById("guardarFavorito");
const verFavoritos = document.getElementById("verFavoritos");
const listaFavoritos = document.getElementById("listaFavoritos");
const botonModo = document.getElementById("modoOscuro");
const categorias = document.querySelectorAll("#categorias button");

let contenidoFiltrado = contenido;
let categoriaActual = "Todos";
let favoritos = JSON.parse(localStorage.getItem("favoritos") || "[]");

// FRASE DEL DÍA

function obtenerIndiceDelDia() {
    const hoy = new Date();

    const dias = Math.floor(
        Date.UTC(
            hoy.getFullYear(),
            hoy.getMonth(),
            hoy.getDate()
        ) / 86400000
    );

    return contenidoFiltrado.length
        ? dias % contenidoFiltrado.length
        : 0;
}

let indice = obtenerIndiceDelDia();

// MOSTRAR CONTENIDO

function mostrarFrase() {
    const entrada = contenidoFiltrado[indice];

    catequesis.hidden = true;
    boton.textContent = "Ver catequesis";

    if (!entrada) {
        versiculo.textContent = "No encontramos resultados.";
        document.getElementById("tipo").textContent = "";
        document.getElementById("fuente").textContent = "";

        boton.hidden = true;
        otraFrase.hidden = true;
        guardarFavorito.hidden = true;
        versiculo.disabled = true;

        return;
    }

    boton.hidden = false;
    otraFrase.hidden = false;
    guardarFavorito.hidden = false;
    versiculo.disabled = false;

    document.getElementById("tipo").textContent = entrada.tipo;
    versiculo.textContent = entrada.frase;
    document.getElementById("fuente").textContent = entrada.fuente;

    document.getElementById("tituloCatequesis").textContent = entrada.titulo;
    document.getElementById("textoCatequesis").textContent = entrada.catequesis;
    document.getElementById("fundamento").textContent = entrada.fundamento;

    actualizarFavorito();
}

// ABRIR Y CERRAR CATEQUESIS

function mostrarCatequesis() {
    catequesis.hidden = !catequesis.hidden;

    boton.textContent = catequesis.hidden
        ? "Ver catequesis"
        : "Cerrar catequesis";
}

// CAMBIAR FRASE

function cambiarFrase() {
    if (contenidoFiltrado.length === 0) return;

    indice = (indice + 1) % contenidoFiltrado.length;

    mostrarFrase();
}

// BUSCADOR

function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
}

function buscarContenido() {
    const consulta = normalizar(buscador.value.trim());

    contenidoFiltrado = contenido.filter(entrada => {
        const coincideCategoria =
            categoriaActual === "Todos" ||
            entrada.tipo === categoriaActual;

        const textoCompleto = normalizar(
            Object.values(entrada).join(" ")
        );

        return coincideCategoria &&
            textoCompleto.includes(consulta);
    });

    const cantidad = contenidoFiltrado.length;

    document.getElementById("resultadosBusqueda").textContent =
        consulta ? cantidad + " resultados" : "";

    indice = consulta ? 0 : obtenerIndiceDelDia();

    mostrarFrase();
}

// CATEGORÍAS

function filtrarContenido(tipo) {
    categoriaActual = tipo;
    buscarContenido();
}

categorias.forEach(categoria => {
    categoria.addEventListener("click", () => {
        filtrarContenido(categoria.dataset.tipo);

        categorias.forEach(elemento => {
            elemento.classList.remove("activo");
        });

        categoria.classList.add("activo");
    });
});

// FAVORITOS

function actualizarFavorito() {
    const entrada = contenidoFiltrado[indice];

    const existe = entrada && favoritos.some(
        item => item.frase === entrada.frase
    );

    guardarFavorito.textContent = existe
        ? "♥ Quitar favorito"
        : "♡ Guardar favorito";
}

function guardarFrase() {
    const entrada = contenidoFiltrado[indice];

    if (!entrada) return;

    const existe = favoritos.some(
        item => item.frase === entrada.frase
    );

    if (existe) {
        favoritos = favoritos.filter(
            item => item.frase !== entrada.frase
        );
    } else {
        favoritos.push(entrada);
    }

    localStorage.setItem(
        "favoritos",
        JSON.stringify(favoritos)
    );
const enlaceOficial = document.getElementById("enlaceOficial");

enlaceOficial.href = entrada.enlace || "#";
enlaceOficial.hidden = !entrada.enlace;
    actualizarFavorito();
    mostrarFavoritos();
}

function mostrarFavoritos() {
    const contenedor = document.getElementById("favoritosContenido");

    contenedor.replaceChildren();

    if (favoritos.length === 0) {
        contenedor.textContent =
            "Todavía no tienes frases guardadas.";

        return;
    }

    favoritos.forEach(entrada => {
        const tarjeta = document.createElement("article");
        tarjeta.className = "tarjetaFavorito";

        const frase = document.createElement("h3");
        frase.textContent = entrada.frase;

        const fuente = document.createElement("p");
        fuente.textContent = entrada.fuente;

        const texto = document.createElement("p");
        texto.textContent = entrada.catequesis;

        tarjeta.append(frase, fuente, texto);
        contenedor.appendChild(tarjeta);
    });
}

// MODO OSCURO

function aplicarTema(tema) {
    document.body.classList.toggle(
        "oscuro",
        tema === "oscuro"
    );

    botonModo.textContent =
        tema === "oscuro" ? "☀" : "☾";

    localStorage.setItem("tema", tema);
}

botonModo.addEventListener("click", () => {
    const oscuro = document.body.classList.contains("oscuro");

    aplicarTema(oscuro ? "claro" : "oscuro");
});

// FECHA

const hoy = new Date();

document.getElementById("fecha").textContent =
    hoy.toLocaleDateString("es-MX", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

// EVENTOS

boton.addEventListener("click", mostrarCatequesis);
versiculo.addEventListener("click", mostrarCatequesis);
otraFrase.addEventListener("click", cambiarFrase);
buscador.addEventListener("input", buscarContenido);
guardarFavorito.addEventListener("click", guardarFrase);

verFavoritos.addEventListener("click", () => {
    listaFavoritos.hidden = !listaFavoritos.hidden;
    mostrarFavoritos();
});

// INICIAR VERBUM

categorias[0].classList.add("activo");

const temaGuardado = localStorage.getItem("tema") || "claro";

aplicarTema(temaGuardado);
mostrarFrase();
// COMPARTIR CONTENIDO

function obtenerTextoCompartir() {
    const entrada = contenidoFiltrado[indice];

    if (!entrada) return "";

    return `VERBUM | Palabra para tu vida

"${entrada.frase}"

${entrada.fuente}

${entrada.titulo}

${entrada.catequesis}

Fundamento doctrinal:
${entrada.fundamento}

${entrada.enlace || ""}

Catequesis explicativa de Verbum.`;
}

// WHATSAPP

document.getElementById("compartirWhatsApp")
    .addEventListener("click", () => {

        const texto = obtenerTextoCompartir();

        if (!texto) return;

        const url = "https://wa.me/?text=" +
            encodeURIComponent(texto);

        window.open(url, "_blank", "noopener,noreferrer");
    });

// COPIAR CATEQUESIS

document.getElementById("copiarCatequesis")
    .addEventListener("click", async () => {

        const texto = obtenerTextoCompartir();

        if (!texto) return;

        const mensaje = document.getElementById("mensajeCopia");

        try {
            await navigator.clipboard.writeText(texto);

            mensaje.textContent = "¡Catequesis copiada!";

        } catch (error) {

            mensaje.textContent =
                "No se pudo copiar automáticamente.";
        }

        setTimeout(() => {
            mensaje.textContent = "";
        }, 3000);
    });
    // REGISTRAR APLICACIÓN PWA

if ("serviceWorker" in navigator) {

    window.addEventListener("load", () => {

        navigator.serviceWorker
            .register("./sw.js")

            .then(registro => {

                console.log(
                    "Verbum PWA registrada",
                    registro
                );

            })

            .catch(error => {

                console.error(
                    "Error al registrar Verbum",
                    error
                );

            });

    });

}