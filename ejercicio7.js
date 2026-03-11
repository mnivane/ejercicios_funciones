function mostrarTitulo(){
    console.log("Sistema de parqueadero");
}

function calcularHoras(entrada, salida){
    return salida - entrada;
}

function calcularCostoPorHora(horas){
    return horas * 2000;
}

function aplicarDescuento(total){
    if(total > 10000){
        return total * 0.9;
    }else{
        return total;
    }
}

function mostrarHoras(horas){
    console.log("Horas estacionado:", horas);
}

function mostrarTotal(total){
    console.log("Total a pagar:", total);
}
mostrarTitulo();

let horas = calcularHoras(2,7);
mostrarHoras(horas);

let costo = calcularCostoPorHora(horas);
let totalFinal = aplicarDescuento(costo);
mostrarTotal(totalFinal);
