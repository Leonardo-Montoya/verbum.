// VERBUM — lógica principal
const $ = (id) => document.getElementById(id);
const versiculo = $("versiculo");
const catequesis = $("catequesis");
const botonCatequesis = $("botonCatequesis");
const guardarFavorito = $("guardarFavorito");
const buscador = $("buscador");
let contenidoFiltrado = [...contenido];
let categoriaActual = "Todos";
let indice = 0;
let favoritos = cargarFavoritos();

function cargarFavoritos() {
  try { return JSON.parse(localStorage.getItem("verbum-favoritos") || "[]"); }
  catch { return []; }
}
function guardarFavoritosEnEquipo() {
  try { localStorage.setItem("verbum-favoritos", JSON.stringify(favoritos)); }
  catch { $("mensajeCopia").textContent = "No fue posible guardar en este navegador."; }
}
function normalizar(texto) {
  return String(texto).toLocaleLowerCase("es").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}
function mostrarFrase() {
  const entrada = contenidoFiltrado[indice];
  const sinResultados = !entrada;
  ["tipo","versiculo","fuente","botonCatequesis","otraFrase","guardarFavorito"].forEach(id => {
    const elemento = $(id); if (elemento) elemento.hidden = sinResultados;
  });
  if (sinResultados) {
    $("resultadosBusqueda").textContent = "No encontramos reflexiones con esa búsqueda. Prueba con otra palabra.";
    catequesis.hidden = true;
    return;
  }
  $("tipo").textContent = entrada.tipo;
  versiculo.textContent = entrada.frase;
  $("fuente").textContent = entrada.fuente;
  $("tituloCatequesis").textContent = entrada.titulo;
  $("textoCatequesis").textContent = entrada.catequesis;
  $("fundamento").textContent = entrada.fundamento;
  $("enlaceOficial").href = entrada.enlace || "https://www.vatican.va/archive/catechism_sp/index_sp.html";
  catequesis.hidden = true;
  botonCatequesis.textContent = "Leer reflexión";
  actualizarBotonFavorito();
  $("resultadosBusqueda").textContent = `${contenidoFiltrado.length} ${contenidoFiltrado.length === 1 ? "reflexión" : "reflexiones"}`;
}
function actualizarBotonFavorito() {
  const entrada = contenidoFiltrado[indice];
  const existe = entrada && favoritos.some(item => item.frase === entrada.frase && item.fuente === entrada.fuente);
  guardarFavorito.textContent = existe ? "♥ Guardado" : "♡ Guardar";
  guardarFavorito.setAttribute("aria-pressed", String(Boolean(existe)));
}
function filtrarContenido() {
  const consulta = normalizar(buscador.value.trim());
  contenidoFiltrado = contenido.filter(entrada => {
    const coincideCategoria = categoriaActual === "Todos" || entrada.tipo === categoriaActual;
    const coincideTexto = normalizar(Object.values(entrada).join(" ")).includes(consulta);
    return coincideCategoria && coincideTexto;
  });
  indice = 0;
  mostrarFrase();
}
function mostrarFavoritos() {
  const contenedor = $("favoritosContenido");
  contenedor.replaceChildren();
  if (!favoritos.length) {
    const p = document.createElement("p"); p.className = "vacio"; p.textContent = "Todavía no guardas reflexiones. Usa el botón «Guardar» para conservar una.";
    contenedor.appendChild(p); return;
  }
  favoritos.forEach((entrada, posicion) => {
    const tarjeta = document.createElement("article"); tarjeta.className = "favorito-item";
    const h = document.createElement("h4"); h.textContent = entrada.frase;
    const fuente = document.createElement("p"); fuente.textContent = entrada.fuente;
    const reflexion = document.createElement("p"); reflexion.textContent = entrada.catequesis;
    const quitar = document.createElement("button"); quitar.className = "boton-secundario"; quitar.type = "button"; quitar.textContent = "Quitar de favoritos";
    quitar.addEventListener("click", () => { favoritos.splice(posicion,1); guardarFavoritosEnEquipo(); mostrarFavoritos(); actualizarBotonFavorito(); });
    tarjeta.append(h,fuente,reflexion,quitar); contenedor.appendChild(tarjeta);
  });
}
function compartirReflexion() {
  const entrada = contenidoFiltrado[indice]; if (!entrada) return;
  const texto = `${entrada.frase}\n${entrada.fuente}\n\n${entrada.catequesis}\n\n— Verbum`;
  const url = `https://wa.me/?text=${encodeURIComponent(texto)}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
async function copiarReflexion() {
  const entrada = contenidoFiltrado[indice]; if (!entrada) return;
  const texto = `${entrada.frase}\n${entrada.fuente}\n\n${entrada.titulo}\n${entrada.catequesis}\n\nPara profundizar: ${entrada.fundamento}\n\nVerbum — reflexión formativa`;
  try { await navigator.clipboard.writeText(texto); $("mensajeCopia").textContent = "Reflexión copiada."; }
  catch { $("mensajeCopia").textContent = "Tu navegador no permitió copiar automáticamente. Puedes seleccionar el texto y copiarlo."; }
}

botonCatequesis.addEventListener("click", () => {
  catequesis.hidden = !catequesis.hidden;
  botonCatequesis.textContent = catequesis.hidden ? "Leer reflexión" : "Ocultar reflexión";
});
$("otraFrase").addEventListener("click", () => { if (!contenidoFiltrado.length) return; indice = (indice + 1) % contenidoFiltrado.length; mostrarFrase(); });
guardarFavorito.addEventListener("click", () => {
  const entrada = contenidoFiltrado[indice]; if (!entrada) return;
  const existe = favoritos.some(item => item.frase === entrada.frase && item.fuente === entrada.fuente);
  favoritos = existe ? favoritos.filter(item => !(item.frase === entrada.frase && item.fuente === entrada.fuente)) : [...favoritos,entrada];
  guardarFavoritosEnEquipo(); actualizarBotonFavorito();
});
$("verFavoritos").addEventListener("click", () => {
  const lista = $("listaFavoritos"); lista.hidden = !lista.hidden;
  $("verFavoritos").textContent = lista.hidden ? "Mostrar favoritos" : "Ocultar favoritos";
  if (!lista.hidden) mostrarFavoritos();
});
$("compartirWhatsApp").addEventListener("click", compartirReflexion);
$("copiarCatequesis").addEventListener("click", copiarReflexion);
buscador.addEventListener("input", filtrarContenido);
document.querySelectorAll("#categorias button").forEach(boton => boton.addEventListener("click", () => {
  categoriaActual = boton.dataset.tipo;
  document.querySelectorAll("#categorias button").forEach(b => b.classList.toggle("activo", b === boton));
  filtrarContenido();
}));

// Tema claro/oscuro, conservado en este dispositivo.
const botonModo = $("modoOscuro");
function aplicarTema(tema) {
  document.body.classList.toggle("oscuro", tema === "oscuro");
  botonModo.textContent = tema === "oscuro" ? "☀" : "☾";
  botonModo.setAttribute("aria-label", tema === "oscuro" ? "Activar tema claro" : "Activar tema oscuro");
  try { localStorage.setItem("verbum-tema", tema); } catch {}
}
let temaGuardado = "claro";
try { temaGuardado = localStorage.getItem("verbum-tema") || "claro"; } catch {}
aplicarTema(temaGuardado);

// Fecha local y orientación del tiempo litúrgico.
const ahora = new Date();
$("fecha").textContent = ahora.toLocaleDateString("es-MX", {weekday:"long",day:"numeric",month:"long",year:"numeric"});
$("tiempoLiturgico").textContent = obtenerTiempoLiturgico(ahora);

// Biblioteca filtrable.
const contenedorBiblioteca = $("documentosBiblioteca");
function mostrarDocumentos(consulta = "") {
  contenedorBiblioteca.replaceChildren();
  const filtrados = documentos.filter(doc => normalizar(`${doc.titulo} ${doc.categoria} ${doc.descripcion}`).includes(normalizar(consulta)));
  if (!filtrados.length) { const p=document.createElement("p"); p.className="vacio"; p.textContent="No encontramos documentos."; contenedorBiblioteca.appendChild(p); return; }
  filtrados.forEach(doc => {
    const a=document.createElement("a"); a.className="documento"; a.href=doc.url; a.target="_blank"; a.rel="noopener noreferrer";
    const icon=document.createElement("span"); icon.className="documento-icono"; icon.textContent=doc.icono;
    const datos=document.createElement("span"); const titulo=document.createElement("strong"); titulo.textContent=doc.titulo; const descripcion=document.createElement("small"); descripcion.textContent=`${doc.categoria} · ${doc.descripcion}`;
    datos.append(titulo,descripcion); const flecha=document.createElement("b"); flecha.textContent="↗"; a.append(icon,datos,flecha); contenedorBiblioteca.appendChild(a);
  });
}
$("buscarDocumento").addEventListener("input", e => mostrarDocumentos(e.target.value));
mostrarDocumentos();

// Oraciones desplegables.
const contenedorOraciones = $("listaOraciones");
oraciones.forEach(oracion => {
  const details=document.createElement("details"); details.className="oracion";
  const summary=document.createElement("summary"); summary.textContent=oracion.titulo;
  const p=document.createElement("p"); p.textContent=oracion.texto;
  details.append(summary,p); contenedorOraciones.appendChild(details);
});

// Guía de Rosario: misterios y contador de diez Ave Marías.
let grupoMisterio = 0, indiceMisterio = 0, cuentaAveMaria = 0;
function mostrarMisterio() {
  const grupo=misteriosRosario[grupoMisterio];
  $("tipoMisterio").textContent=grupo.tipo;
  $("nombreMisterio").textContent=grupo.nombres[indiceMisterio];
  $("contadorRosario").textContent=`Ave María ${cuentaAveMaria} de 10`;
  $("barraRosario").style.width=`${cuentaAveMaria*10}%`;
  $("guiaRosario").textContent=cuentaAveMaria===10 ? "Has completado las diez Ave Marías de este misterio. Puedes pasar al siguiente." : "Contempla este misterio y reza un Ave María por cada cuenta.";
}
$("rezarAveMaria").addEventListener("click", () => { cuentaAveMaria=Math.min(10,cuentaAveMaria+1); mostrarMisterio(); });
$("siguienteMisterio").addEventListener("click", () => {
  indiceMisterio++;
  if (indiceMisterio>=5) { indiceMisterio=0; grupoMisterio=(grupoMisterio+1)%misteriosRosario.length; }
  cuentaAveMaria=0; mostrarMisterio();
});
$("reiniciarRosario").addEventListener("click", () => { grupoMisterio=0; indiceMisterio=0; cuentaAveMaria=0; mostrarMisterio(); });
mostrarMisterio();

// Registrar el service worker para habilitar la instalación PWA cuando se aloje por HTTPS.
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(error => console.info("No se pudo registrar el service worker:", error)));
}
mostrarFrase();