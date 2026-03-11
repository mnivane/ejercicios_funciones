function mostrarInicio() {
    console.log("Sistema de asistencia");
}

function contarAsistencias(a1, a2, a3, a4, a5) {
    return a1 + a2 + a3 + a4 + a5;
}   

function calcularPorcentaje(asistencias) {
    return (asistencias / 5) * 100;
}

function evaluarAsistencia(porcentaje) {
    if (porcentaje >= 80) {
        return "Buena asistencia";
    } else {
        return "Asistencia insuficiente";
    }
}

function mostrarResultado(procentaje, estado) {
    console.log("Porcentaje:", procentaje + "%");
    console.log(estado);
}

mostrarInicio();

let asistencias = contarAsistencias(1, 1, 0, 1, 1);
let porcentaje = calcularPorcentaje(asistencias);
let estado = evaluarAsistencia(porcentaje);
mostrarResultado(porcentaje, estado);