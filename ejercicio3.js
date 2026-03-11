function mostrarInicio(){
    console.log("Sistema de control de consumo de agua");
}

function calcularConsumo(dia1, dia2, dia3, dia4, dia5){
    return dia1 + dia2 + dia3 + dia4 + dia5;
}

function calcularPromedio(total){
    return total / 5;
}

function evaluarConsumo(promedio){
    if(promedio > 100){
        return "Consumo alto de agua";
    }else{
        return "Consumo normal de agua";
    }
}

function mostrarResultados(total, promedio, estado){
    console.log("Consumo total:", total);
    console.log("Promedio diario:", promedio);
    console.log(estado);
}

mostrarInicio();

let total = calcularConsumo(90,110,100,120,95);
let promedio = calcularPromedio(total);
let estado = evaluarConsumo(promedio);

mostrarResultados(total, promedio, estado);