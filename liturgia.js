
// CALCULAR DOMINGO DE PASCUA

function calcularPascua(anio) {
    const a = anio % 19;
    const b = Math.floor(anio / 100);
    const c = anio % 100;
    const d = Math.floor(b / 4);
    const e = b % 4;
    const f = Math.floor((b + 8) / 25);
    const g = Math.floor((b - f + 1) / 3);

    const h = (19 * a + b - d - g + 15) % 30;
    const i = Math.floor(c / 4);
    const k = c % 4;

    const l = (32 + 2 * e + 2 * i - h - k) % 7;

    const m = Math.floor((a + 11 * h + 22 * l) / 451);

    const mes = Math.floor((h + l - 7 * m + 114) / 31);

    const dia = ((h + l - 7 * m + 114) % 31) + 1;

    return new Date(anio, mes - 1, dia);
}

// SUMAR O RESTAR DÍAS

function sumarDias(fecha, dias) {
    const nuevaFecha = new Date(fecha);

    nuevaFecha.setDate(nuevaFecha.getDate() + dias);

    return nuevaFecha;
}

// CALENDARIO LITÚRGICO BÁSICO

function obtenerLiturgia(fecha) {

    const hoy = new Date(
        fecha.getFullYear(),
        fecha.getMonth(),
        fecha.getDate()
    );

    const anio = hoy.getFullYear();

    const pascua = calcularPascua(anio);

    const ceniza = sumarDias(pascua, -46);
    const ramos = sumarDias(pascua, -7);
    const juevesSanto = sumarDias(pascua, -3);
    const viernesSanto = sumarDias(pascua, -2);
    const sabadoSanto = sumarDias(pascua, -1);
    const pentecostes = sumarDias(pascua, 49);

    // PRIMER DOMINGO DE ADVIENTO

    const adviento = new Date(anio, 10, 27);

    adviento.setDate(
        adviento.getDate() +
        (7 - adviento.getDay()) % 7
    );

    const navidad = new Date(anio, 11, 25);

    const mes = hoy.getMonth() + 1;
    const dia = hoy.getDate();

    if (hoy.getTime() === pascua.getTime()) {
        return ["Domingo de Resurrección", "#c5a85c"];
    }

    if (hoy.getTime() === ceniza.getTime()) {
        return ["Miércoles de Ceniza", "#79549b"];
    }

    if (hoy.getTime() === ramos.getTime()) {
        return ["Domingo de Ramos", "#ad3c3c"];
    }

    if (hoy.getTime() === juevesSanto.getTime()) {
        return ["Jueves Santo", "#c5a85c"];
    }

    if (hoy.getTime() === viernesSanto.getTime()) {
        return ["Viernes Santo", "#ad3c3c"];
    }

    if (hoy.getTime() === sabadoSanto.getTime()) {
        return ["Sábado Santo", "#888888"];
    }

    if (hoy.getTime() === pentecostes.getTime()) {
        return ["Pentecostés", "#ad3c3c"];
    }

    if (mes === 12 && dia === 25) {
        return ["Natividad del Señor", "#c5a85c"];
    }

    if (mes === 1 && dia === 1) {
        return ["Santa María, Madre de Dios", "#c5a85c"];
    }

    if (hoy >= adviento && hoy < navidad) {
        return ["Tiempo de Adviento", "#79549b"];
    }

    if (mes === 12 && dia >= 25) {
        return ["Tiempo de Navidad", "#c5a85c"];
    }

    if (mes === 1 && dia <= 6) {
        return ["Tiempo de Navidad", "#c5a85c"];
    }

    if (hoy >= ceniza && hoy < juevesSanto) {
        return ["Tiempo de Cuaresma", "#79549b"];
    }

    if (hoy >= pascua && hoy <= pentecostes) {
        return ["Tiempo de Pascua", "#c5a85c"];
    }

    if (mes === 1 && dia <= 14) {
        return ["Consultar calendario local", "#888888"];
    }

    return ["Tiempo ordinario", "#52825a"];
}

// MOSTRAR TIEMPO LITÚRGICO

function mostrarLiturgia() {

    const resultado = obtenerLiturgia(new Date());

    const elemento = document.getElementById("tiempoLiturgico");

    elemento.textContent = resultado[0];

    elemento.style.borderLeftColor = resultado[1];
}

mostrarLiturgia();
