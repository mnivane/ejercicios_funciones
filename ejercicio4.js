function mostrarMensaje(){
    console.log("Sistema de cálculo de salario");
}

function calcularHorasNormales(horas){
    if(horas <= 40){
        return horas;
    }else{
        return 40;
    }
}

function calcularHorasExtra(horas){
    if(horas > 40){
        return horas - 40;
    }else{
        return 0;
    }
}

function calcularSalario(horasNormales, horasExtra){
    let pagoNormal = horasNormales * 10000;
    let pagoExtra = horasExtra * 15000;
    return pagoNormal + pagoExtra;
}

function mostrarSalario(total){
    console.log("Salario total:", total);
}

mostrarMensaje();

let normales = calcularHorasNormales(45);
let extras = calcularHorasExtra(45);
let salario = calcularSalario(normales, extras);

mostrarSalario(salario);