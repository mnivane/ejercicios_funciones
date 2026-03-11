function mostrarTitulo(){
    console.log("Calculadora básica");
}

function sumar(a,b){
    return a + b;
}

function restar(a,b){
    return a - b;
}

function multiplicar(a,b){
    return a * b;
}

function dividir(a,b){
    if(b === 0){
        return "No se puede dividir por cero";
    }else{
        return a / b;
    }
}

function calcularOperacion(opcion, a, b){
    switch(opcion){
        case 1:
            return sumar(a,b);
        case 2:
            return restar(a,b);
        case 3:
            return multiplicar(a,b);
        case 4:
            return dividir(a,b);
        default:
            return "Opción no válida";
    }
}

function mostrarResultado(resultado){
    console.log("Resultado:", resultado);
}

mostrarTitulo();

let resultadoSuma = calcularOperacion(1, 5, 3);
mostrarResultado(resultadoSuma);