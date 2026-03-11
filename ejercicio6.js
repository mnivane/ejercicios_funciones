function mostrarTitulo(){
    console.log("Control de ejercicio semanal");
}

function sumarMinutos(m1,m2,m3,m4,m5){
    return m1 + m2 + m3 + m4 + m5;
}

function calcularPromedio(total){
    return total / 5;
}

function evaluarActividad(promedio){
    return promedio >= 30 ? "Buen nivel de actividad física" : "Debes ejercitarte más";
}

function mostrarResultado(promedio,estado){
    console.log("Promedio diario de ejercicio:", promedio, "minutos");
    console.log(estado);
}

mostrarTitulo();

let total = sumarMinutos(20,30,40,25,35);
let promedio = calcularPromedio(total);
let estado = evaluarActividad(promedio);

mostrarResultado(promedio,estado);